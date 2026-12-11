import "server-only";

/**
 * Server-side configuration. Nothing here is required for the site to build
 * or run: each feature switches itself on when its variables are present.
 *
 *   SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY   blog, admin panel, request storage
 *   APPOINTMENT_GATE_SECRET                  lets only this server file requests
 *   RESEND_API_KEY, RESEND_FROM              e-mail notice for a new request
 *   APPOINTMENT_NOTIFY_TO                    who receives that notice
 *   APPOINTMENT_FORM                         "on" / "off" to override the default
 */
function read(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export const env = {
  supabaseUrl: read("SUPABASE_URL"),
  supabaseKey: read("SUPABASE_PUBLISHABLE_KEY"),
  gateSecret: read("APPOINTMENT_GATE_SECRET"),
  resendKey: read("RESEND_API_KEY"),
  resendFrom: read("RESEND_FROM"),
  notifyTo: read("APPOINTMENT_NOTIFY_TO"),
  formOverride: read("APPOINTMENT_FORM"),
};

export const hasSupabase = Boolean(env.supabaseUrl && env.supabaseKey);

export const hasNotification = Boolean(env.resendKey && env.resendFrom && env.notifyTo);

/**
 * The request form is shown only when a request can be stored and someone is
 * told about it. Without a notice a request would sit unseen, so until e-mail
 * is configured visitors are pointed to WhatsApp, phone and e-mail instead.
 * APPOINTMENT_FORM=on shows the form without e-mail (requests are then read in
 * the admin panel); APPOINTMENT_FORM=off hides it.
 */
export function isAppointmentFormEnabled() {
  const canStore = hasSupabase && Boolean(env.gateSecret);
  if (!canStore || env.formOverride === "off") return false;
  return hasNotification || env.formOverride === "on";
}
