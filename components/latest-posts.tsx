import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { getPublishedPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

/** The three newest posts. Renders nothing while the blog is empty. */
export async function LatestPosts() {
  const posts = (await getPublishedPosts()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="section-y border-t border-ink/10" aria-labelledby="yazilar-baslik">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="yazilar-baslik" className="display-lg">
            Blogdan son yazılar
          </h2>
          <Link href="/blog" className="link-quiet py-2 font-medium">
            Tüm yazılar
          </Link>
        </Reveal>
        <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug} className="border-t border-ink/15 pt-6">
              <time dateTime={post.published_at} className="text-[0.9rem] text-ink-soft">
                {formatDate(post.published_at)}
              </time>
              <h3 className="display-sm mt-3">
                <Link href={`/blog/${post.slug}`} prefetch className="transition-colors duration-300 hover:text-forest">
                  {post.title}
                </Link>
              </h3>
              {post.excerpt ? <p className="mt-3 text-ink-soft">{post.excerpt}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
