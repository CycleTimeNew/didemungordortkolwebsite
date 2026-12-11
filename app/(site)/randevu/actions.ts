"use server";

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { env, hasNotification, isAppointmentFormEnabled } from "@/lib/env";
import { siteUrl } from "@/lib/site";
import { getPublicSupabase } from "@/lib/supabase/public";
import { appointmentSchema } from "@/lib/validation";

export type AppointmentResult =
  | { ok: true }
  | { ok: false; code: "invalid"; fieldErrors: Record<string, string> }
  | { ok: false; code: "rate_limited" | "unavailable" | "retry" };

/** Fastest plausible time for a person to fill the form. */
const MIN_FILL_MS = 2500;

/**
 * Tells the practice that a request arrived. The e-mail deliberately carries
 * no personal data: details are read in the admin panel, behind a login.
 */
async function sendNotice() {
  if (!hasNotification) return;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.resendFrom,
        to: [env.notifyTo],
        subject: "Yeni randevu talebi",
        text: [
          "Web sitesinden yeni bir randevu talebi geldi.",
          "",
          `Talebi görmek için yönetim paneline girin: ${siteUrl}/yonetim`,
          "",
          "Gizlilik gereği bu e-posta talep sahibinin bilgilerini içermez.",
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error("appointment: notice failed with status", response.status);
  } catch (error) {
    console.error("appointment: notice failed", error instanceof Error ? error.name : "unknown");
  }
}

export async function submitAppointment(input: unknown): Promise<AppointmentResult> {
  const parsed = appointmentSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "");
      if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { ok: false, code: "invalid", fieldErrors };
  }

  const data = parsed.data;

  // A filled honeypot means a bot: answer as if it worked and store nothing.
  if (data.website !== "") return { ok: true };
  if (data.elapsedMs < MIN_FILL_MS) return { ok: false, code: "retry" };

  const supabase = getPublicSupabase();
  if (!isAppointmentFormEnabled() || !supabase || !env.gateSecret) {
    return { ok: false, code: "unavailable" };
  }

  // The address is never stored; only a keyed hash, used to limit repeats.
  const requestHeaders = await headers();
  const address = (requestHeaders.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "";
  const sourceHash = address ? createHmac("sha256", env.gateSecret).update(address).digest("hex") : null;

  const { error } = await supabase.rpc("submit_appointment_request", {
    p_gate: env.gateSecret,
    p_full_name: data.fullName,
    p_phone: data.phone,
    p_email: data.email,
    p_service: data.service,
    p_preferred_time: data.preferredTime,
    p_note: data.note,
    p_source_hash: sourceHash,
  });

  if (error) {
    if (error.message.includes("rate_limited")) return { ok: false, code: "rate_limited" };
    console.error("appointment: store failed", error.code);
    return { ok: false, code: "unavailable" };
  }

  await sendNotice();
  return { ok: true };
}
