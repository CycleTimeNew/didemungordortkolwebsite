import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { env, hasSupabase } from "@/lib/env";

/** Cookie-bound client for the admin panel. Reads the session at request time. */
export async function getSessionSupabase() {
  // Read cookies first so admin pages are always rendered per request.
  const cookieStore = await cookies();
  // A link's prefetch can read cookies too. The session code reads the clock,
  // which a prefetch must not do, so everything below waits for a real request.
  await io();
  if (!hasSupabase) return null;
  return createServerClient(env.supabaseUrl!, env.supabaseKey!, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called while rendering a Server Component, where cookies are
          // read-only. The proxy refreshes the session, so this is safe to skip.
        }
      },
    },
  });
}
