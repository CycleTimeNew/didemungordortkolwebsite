import Link from "next/link";
import { searchable } from "@/lib/search-text";
import type { PostSummary } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

/**
 * The blog's list of posts, newest first. Each row carries the searchable
 * text of its title and summary, which the blog's search box filters on; see
 * components/blog-search.tsx.
 */
export function PostList({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="border-t border-ink/12">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-ink/12" data-blog-item data-search={searchable(`${post.title} ${post.excerpt}`)}>
          <Link
            href={`/blog/${post.slug}`}
            prefetch
            className="group grid gap-x-12 gap-y-3 py-[clamp(2rem,4vw,3.25rem)] lg:grid-cols-12"
          >
            <time dateTime={post.published_at} className="pt-2 text-[0.9rem] text-ink-soft lg:col-span-2">
              {formatDate(post.published_at)}
            </time>
            <h2 className="display-md transition-colors duration-300 group-hover:text-forest lg:col-span-5">{post.title}</h2>
            {post.excerpt ? <p className="text-ink-soft lg:col-span-4 lg:col-start-9">{post.excerpt}</p> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
