import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPublicSupabase } from "@/lib/supabase/public";

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  published_at: string;
  updated_at: string;
};

export type Post = PostSummary & { content: string };

/** Published posts, newest first. Cached and refreshed when a post changes. */
export async function getPublishedPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  const supabase = getPublicSupabase();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("posts")
    .select("slug, title, excerpt, published_at, updated_at")
    .eq("published", true)
    .order("published_at", { ascending: false })
    .limit(100);

  if (error) {
    console.error("posts: list failed", error.message);
    return [];
  }
  return data ?? [];
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  const supabase = getPublicSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("posts")
    .select("slug, title, excerpt, content, published_at, updated_at")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("posts: read failed", error.message);
    return null;
  }
  return data;
}
