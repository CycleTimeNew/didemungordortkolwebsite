import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { RequestBand } from "@/components/request-band";
import { getContent } from "@/lib/content";
import { getPublishedPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";
import { blogNode, entity, pageGraph, postListNode } from "@/lib/structured-data";
import { formatDate } from "@/lib/utils";

const page = {
  title: "Blog",
  description: "Klinik Psikolog Didem Üngör Dörtkol’un psikoloji ve terapi süreci üzerine yazıları.",
  path: "/blog",
};

export const metadata: Metadata = pageMetadata(page);

export default async function BlogPage() {
  const [posts, content] = await Promise.all([getPublishedPosts(), getContent()]);

  return (
    <>
      <PageIntro crumb="Blog" title="Blog" lead="Psikoloji ve terapi süreci üzerine yazılar." />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell">
          {posts.length === 0 ? (
            <div className="grid gap-x-12 gap-y-6 border-t border-ink/12 pt-12 lg:grid-cols-12">
              <p className="font-display text-[clamp(1.5rem,2.25vw,2rem)] leading-[1.32] lg:col-span-7">
                Yazılar yakında burada yer alacak.
              </p>
              <p className="text-ink-soft lg:col-span-4 lg:col-start-9">
                Bu arada çalışma alanlarımı ve terapi yaklaşımımı okuyabilirsiniz:{" "}
                <Link href="/calisma-alanlarim" className="link-quiet text-ink">
                  Çalışma alanlarım
                </Link>
                ,{" "}
                <Link href="/terapi-yaklasimim" className="link-quiet text-ink">
                  Terapi yaklaşımım
                </Link>
                .
              </p>
            </div>
          ) : (
            <ul className="border-t border-ink/12">
              {posts.map((post) => (
                <li key={post.slug} className="border-b border-ink/12">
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
          )}
        </div>
      </section>

      <RequestBand />
      <JsonLd
        data={pageGraph(content, {
          ...page,
          type: "CollectionPage",
          trail: [{ name: "Blog", path: page.path }],
          about: entity.blog,
          mainEntity: postListNode(posts),
          slim: true,
          // The list above names every post; each post page describes its own article.
          nodes: [blogNode()],
        })}
      />
    </>
  );
}
