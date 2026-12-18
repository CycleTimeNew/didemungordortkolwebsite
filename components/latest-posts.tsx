import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { publishedAmong, subjects } from "@/lib/post-links";
import { getPublishedPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

/** The three newest posts, then posts by subject. Renders nothing while the blog is empty. */
export async function LatestPosts() {
  const all = await getPublishedPosts();
  const posts = all.slice(0, 3);
  if (posts.length === 0) return null;
  const groups = subjects
    .map((subject) => ({ ...subject, posts: publishedAmong(subject.slugs, all) }))
    .filter((subject) => subject.posts.length > 0);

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
        {groups.length > 0 ? (
          <div className="mt-16 border-t border-ink/10 pt-10">
            <h3 className="display-sm">Konulara göre yazılar</h3>
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {groups.map((group) => (
                <div key={group.title}>
                  <h4 className="text-[0.9rem] text-ink-soft">{group.title}</h4>
                  <ul className="mt-3 space-y-2.5">
                    {group.posts.map((post) => (
                      <li key={post.slug}>
                        <Link href={`/blog/${post.slug}`} className="link-quiet">
                          {post.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
