import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPublicSupabase } from "@/lib/supabase/public";

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  published_at: string;
  updated_at: string;
  /** The category chosen in the panel, if any; see lib/blog-categories.ts. */
  category: string | null;
};

export type Post = PostSummary & { content: string };

/*
 * The database returns at most this many rows per request (Supabase's
 * max-rows setting), so the list is read in pages of this size until a short
 * page shows that nothing is left.
 */
const pageSize = 1000;

/** Every published post, newest first. Cached and refreshed when a post changes. */
export async function getPublishedPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  const supabase = getPublicSupabase();
  if (!supabase) return [];

  const posts: PostSummary[] = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase
      .from("posts")
      .select("slug, title, excerpt, published_at, updated_at, category")
      .eq("published", true)
      .order("published_at", { ascending: false })
      // A second key keeps the order stable across pages when two posts share a date.
      .order("slug", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      console.error("posts: list failed", error.message);
      return [];
    }
    posts.push(...(data ?? []));
    if (!data || data.length < pageSize) return posts;
  }
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  const supabase = getPublicSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("posts")
    .select("slug, title, excerpt, content, published_at, updated_at, category")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("posts: read failed", error.message);
    return null;
  }
  return data;
}
