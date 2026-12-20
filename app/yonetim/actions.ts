"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
import { contentSchemas } from "@/lib/content-schema";
import { sections } from "@/lib/content-sections";
import { getSessionSupabase } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";
import { loginSchema, postSchema, requestStatusSchema } from "@/lib/validation";

/**
 * React resets a form after its action runs. On failure the typed values are
 * returned so the fields can be filled again instead of coming back empty.
 */
export type FormState = { message?: string; fieldErrors?: Record<string, string>; values?: Record<string, string> } | undefined;

const idSchema = z.uuid();

export async function signIn(_previous: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const values = { email };
  const parsed = loginSchema.safeParse({ email, password: String(formData.get("password") ?? "") });
  if (!parsed.success) return { message: "E-posta adresinizi ve şifrenizi yazın.", values };

  const supabase = await getSessionSupabase();
  if (!supabase) return { message: "Yönetim paneli henüz kurulmadı.", values };

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  // One message for every failure, so the form never reveals which part was wrong.
  if (error) return { message: "E-posta veya şifre hatalı. Kontrol edip yeniden deneyin.", values };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { message: "E-posta veya şifre hatalı. Kontrol edip yeniden deneyin.", values };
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
  const rawSlug = String(formData.get("slug") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "");
  const content = String(formData.get("content") ?? "");
  const published = formData.get("published") === "on";
  const category = String(formData.get("category") ?? "");
  const typed = { title, slug: rawSlug, excerpt, content, category, published: published ? "on" : "" };

  const parsed = postSchema.safeParse({
    id: rawId || undefined,
    title,
    slug: rawSlug || slugify(title),
    excerpt,
    content,
    category: category || null,
    published,
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "");
      if (field && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { message: "Yazı kaydedilmedi. İşaretli alanları düzeltin.", fieldErrors, values: typed };
  }

  const { id, ...values } = parsed.data;
  const { error } = id
    ? await supabase.from("posts").update(values).eq("id", id)
    : await supabase.from("posts").insert(values);

  if (error) {
    if (error.code === "23505") {
      return {
        message: "Yazı kaydedilmedi.",
        fieldErrors: { slug: "Bu adres başka bir yazıda kullanılıyor. Farklı bir adres yazın." },
        values: typed,
      };
    }
    console.error("admin: post save failed", error.code);
    return { message: "Yazı kaydedilmedi. Birkaç dakika sonra yeniden deneyin.", values: typed };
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

/**
 * Saves one section of the page texts and puts it on the site at once. The
 * form sends the whole section as one JSON value; it is checked against the
 * section's shape here, whatever the browser sent.
 */
export async function saveContent(_previous: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();

  const section = sections.find((entry) => entry.key === formData.get("section"));
  if (!section) return { message: "Bölüm bulunamadı. Sayfayı yenileyip yeniden deneyin." };

  const raw = String(formData.get("value") ?? "");
  let typed: unknown = null;
  try {
    if (raw.length <= 80_000) typed = JSON.parse(raw);
  } catch {
    // Handled below with the same message as any unreadable value.
  }
  if (typed === null) return { message: "Metin okunamadı. Sayfayı yenileyip yeniden deneyin." };

  const parsed = contentSchemas[section.key].safeParse(typed);
  if (!parsed.success) {
    // Keyed by where the field sits in the section, e.g. "items.2.answer".
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path.join(".");
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { message: "Kaydedilmedi. İşaretli alanları düzeltin.", fieldErrors };
  }

  const { error } = await supabase.from("site_content").upsert({ section: section.key, value: parsed.data }, { onConflict: "section" });
  if (error) {
    console.error("admin: content save failed", error.code);
    return { message: "Kaydedilmedi. Birkaç dakika sonra yeniden deneyin." };
  }

  updateTag("content");
  redirect(`/yonetim/icerik?durum=kaydedildi&bolum=${section.slug}`);
}

/** Drops the stored text of a section, so the site shows the text it was written with again. */
export async function resetContent(formData: FormData) {
  const { supabase } = await requireAdmin();
  const section = sections.find((entry) => entry.key === formData.get("section"));
  if (!section) return;

  const { error } = await supabase.from("site_content").delete().eq("section", section.key);
  if (error) {
    console.error("admin: content reset failed", error.code);
    redirect(`/yonetim/icerik?durum=hata&bolum=${section.slug}`);
  }

  updateTag("content");
  redirect(`/yonetim/icerik?durum=sifirlandi&bolum=${section.slug}`);
}
