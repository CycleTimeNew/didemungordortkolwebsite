import "server-only";
import { redirect } from "next/navigation";
import { getSessionSupabase } from "@/lib/supabase/server";

/**
 * Gate for every admin page and action. The database enforces the same rule
 * with row level security; this check only decides where to send the browser.
 */
export async function requireAdmin() {
  const supabase = await getSessionSupabase();
  if (!supabase) redirect("/yonetim/giris?durum=kurulum");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/yonetim/giris");

  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error || !isAdmin) redirect("/yonetim/giris?durum=yetkisiz");

  return { supabase, user };
}
