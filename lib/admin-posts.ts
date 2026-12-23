import "server-only";

export type AdminPostRow = {
  id: string;
  slug: string;
  title: string;
  published: boolean;
  published_at: string | null;
  updated_at: string;
};

/*
 * The database returns at most this many rows per request (Supabase's
 * max-rows setting), so the list is read in pages of this size until a short
 * page shows that nothing is left.
 */
export const adminPostsPageSize = 1000;

const columns = "id, slug, title, published, published_at, updated_at";

type AdminPostsQueryResult = {
  data: AdminPostRow[] | null;
  error: { message: string } | null;
};

type AdminPostsClient = {
  from: (relation: "posts") => {
    select: (columns: string) => {
      order: (
        column: string,
        options: { ascending: boolean },
      ) => {
        order: (
          column: string,
          options: { ascending: boolean },
        ) => {
          range: (from: number, to: number) => PromiseLike<AdminPostsQueryResult>;
        };
      };
    };
  };
};

/** Every post, published or draft, most recently updated first. */
export async function listAdminPosts(supabase: AdminPostsClient): Promise<AdminPostsQueryResult> {
  const posts: AdminPostRow[] = [];

  for (let from = 0; ; from += adminPostsPageSize) {
    const { data, error } = await supabase
      .from("posts")
      .select(columns)
      .order("updated_at", { ascending: false })
      // A second key keeps the order stable across pages when two posts share a timestamp.
      .order("id", { ascending: true })
      .range(from, from + adminPostsPageSize - 1);

    if (error) return { data: null, error };
    const page = data ?? [];
    posts.push(...page);
    if (page.length < adminPostsPageSize) return { data: posts, error: null };
  }
}
