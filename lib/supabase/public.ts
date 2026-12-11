import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, hasSupabase } from "@/lib/env";

let client: SupabaseClient | null = null;

/**
 * Anonymous server-side client: no cookies and no session, so it is safe to
 * use inside cached functions. It can read published posts and call the
 * request function; row level security blocks everything else.
 */
export function getPublicSupabase() {
  if (!hasSupabase) return null;
  client ??= createClient(env.supabaseUrl!, env.supabaseKey!, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}
