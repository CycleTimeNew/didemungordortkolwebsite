import Link from "next/link";
import { categories, postsInCategory } from "@/lib/blog-categories";
import type { PostSummary } from "@/lib/posts";
import { cn } from "@/lib/utils";

/** Links to the blog's categories, with how many posts each has. `current` marks the category being shown. */
export function CategoryLinks({ posts, current }: { posts: PostSummary[]; current?: string }) {
  return (
    <nav aria-label="Blog kategorileri" className="mb-10">
      <ul className="flex flex-wrap gap-2.5">
        <li>
          <Link href="/blog" aria-current={current ? undefined : "page"} className={pill(!current)}>
            Tüm yazılar <span className="text-ink-soft">({posts.length})</span>
          </Link>
        </li>
        {categories.map((category) => {
          const active = category.slug === current;
          return (
            <li key={category.slug}>
              <Link href={`/blog/kategori/${category.slug}`} aria-current={active ? "page" : undefined} className={pill(active)}>
                {category.name} <span className="text-ink-soft">({postsInCategory(category.slug, posts).length})</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function pill(active: boolean) {
  return cn(
    "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-[0.95rem] transition-colors duration-300",
    active ? "border-forest bg-forest/8 text-forest" : "border-ink/20 hover:border-forest hover:text-forest",
  );
}
