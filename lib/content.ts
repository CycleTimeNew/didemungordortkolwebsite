import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { buildContent, contentDefaults, resolveSection, sectionKeys, type Content, type SectionValues } from "@/lib/content-schema";
import { getPublicSupabase } from "@/lib/supabase/public";

type Row = { section: string; value: unknown; updated_at: string };

function fromRows(rows: Row[]): Content {
  const stored = new Map(rows.map((row) => [row.section, row]));
  const values = Object.fromEntries(sectionKeys.map((key) => [key, resolveSection(key, stored.get(key)?.value)])) as SectionValues;
  const version = rows.reduce<string | null>((latest, row) => (latest && latest > row.updated_at ? latest : row.updated_at), null);
  return buildContent(values, version);
}

/**
 * The texts the admin can change, merged over the text in the code. Cached,
 * and refreshed the moment a section is saved in the panel (see the
 * `content` tag in app/yonetim/actions.ts).
 *
 * The site must never fail because of this read: without a database, or when
 * the database cannot be reached, the pages show the text in the code. A
 * failed read is kept only for a minute or so, so the stored text comes back
 * as soon as the database does.
 */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag("content");

  const supabase = getPublicSupabase();
  if (!supabase) {
    cacheLife("hours");
    return buildContent(contentDefaults, null);
  }

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const { data, error } = await supabase.from("site_content").select("section, value, updated_at");
    if (!error) {
      cacheLife("hours");
      return fromRows((data ?? []) as Row[]);
    }
    console.error(`content: read failed (attempt ${attempt})`, error.message);
  }

  cacheLife("minutes");
  return buildContent(contentDefaults, null);
}
