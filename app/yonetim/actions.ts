"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
import { getSessionSupabase } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";
import { loginSchema, postSchema, requestStatusSchema } from "@/lib/validation";

export type FormState = { message?: string; fieldErrors?: Record<string, string> } | undefined;

const idSchema = z.uuid();

export async function signIn(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  });
  if (!parsed.success) return { message: "E-posta adresinizi ve şifrenizi yazın." };

  const supabase = await getSessionSupabase();
  if (!supabase) return { message: "Yönetim paneli henüz kurulmadı." };

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  // One message for every failure, so the form never reveals which part was wrong.
  if (error) return { message: "E-posta veya şifre hatalı. Kontrol edip yeniden deneyin." };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { message: "E-posta veya şifre hatalı. Kontrol edip yeniden deneyin." };
  }

  redirect("/yonetim");
}

export async function signOut() {
  const supabase = await getSessionSupabase();
  await supabase?.auth.signOut();
  redirect("/yonetim/giris");
}

export async function setRequestStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = idSchema.safeParse(formData.get("id"));
  const status = requestStatusSchema.safeParse(formData.get("status"));
  if (!id.success || !status.success) return;

  const { error } = await supabase.from("appointment_requests").update({ status: status.data }).eq("id", id.data);
  if (error) console.error("admin: status update failed", error.code);
  refresh();
}

export async function deleteRequest(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = idSchema.safeParse(formData.get("id"));
  if (!id.success) return;

  const { error } = await supabase.from("appointment_requests").delete().eq("id", id.data);
  if (error) console.error("admin: request delete failed", error.code);
  refresh();
}

export async function savePost(_previous: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const rawId = String(formData.get("id") ?? "");
  const parsed = postSchema.safeParse({
    id: rawId || undefined,
    title,
    slug: String(formData.get("slug") ?? "").trim() || slugify(title),
    excerpt: String(formData.get("excerpt") ?? ""),
    content: String(formData.get("content") ?? ""),
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "");
      if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { message: "Yazı kaydedilmedi. İşaretli alanları düzeltin.", fieldErrors };
  }

  const { id, ...values } = parsed.data;
  const { error } = id
    ? await supabase.from("posts").update(values).eq("id", id)
    : await supabase.from("posts").insert(values);

  if (error) {
    if (error.code === "23505") {
      return { message: "Yazı kaydedilmedi.", fieldErrors: { slug: "Bu adres başka bir yazıda kullanılıyor. Farklı bir adres yazın." } };
    }
    console.error("admin: post save failed", error.code);
    return { message: "Yazı kaydedilmedi. Birkaç dakika sonra yeniden deneyin." };
  }

  updateTag("posts");
  redirect("/yonetim/yazilar");
}

export async function deletePost(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = idSchema.safeParse(formData.get("id"));
  if (!id.success) return;

  const { error } = await supabase.from("posts").delete().eq("id", id.data);
  if (error) console.error("admin: post delete failed", error.code);

  updateTag("posts");
  redirect("/yonetim/yazilar");
}
