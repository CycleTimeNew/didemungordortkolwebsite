import type { Metadata } from "next";
import Link from "next/link";
import { BlogSearch } from "@/components/blog-search";
import { CategoryLinks } from "@/components/category-links";
import { JsonLd } from "@/components/json-ld";
import { PostList } from "@/components/post-list";
import { PageIntro } from "@/components/page-intro";
import { RequestBand } from "@/components/request-band";
import { getContent } from "@/lib/content";
import { getPublishedPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";
import { categoryLinks, collectionGraph, entity } from "@/lib/structured-data";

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
      <PageIntro crumb="Blog" title="Blog" lead="Psikoloji ve terapi süreci üzerine yazılar.">
        <p className="text-[0.95rem] text-ink-soft">
          Kavramların kısa tanımları için{" "}
          <Link href="/sozluk" className="link-quiet text-ink">
            psikoloji sözlüğüne
          </Link>{" "}
          bakabilirsiniz.
        </p>
      </PageIntro>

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
            <>
              <BlogSearch />
              <CategoryLinks posts={posts} />
              <PostList posts={posts} />
            </>
          )}
        </div>
      </section>

      <RequestBand />
      <JsonLd
        data={collectionGraph(content, {
          ...page,
          trail: [{ name: "Blog", path: page.path }],
          posts,
          listName: "Blog yazıları",
          about: entity.blog,
          related: posts.length > 0 ? categoryLinks() : [],
        })}
      />
    </>
  );
}
