import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryLinks } from "@/components/category-links";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { PostList } from "@/components/post-list";
import { RequestBand } from "@/components/request-band";
import { categories, findCategory, postsInCategory } from "@/lib/blog-categories";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { getPublishedPosts } from "@/lib/posts";
import { absoluteUrl, categoryLinks, categoryPath, collectionGraph, entity } from "@/lib/structured-data";

type CategoryPageProps = { params: Promise<{ slug: string }> };

/** The eight categories are known in advance; any other address answers 404 (see proxy.ts). */
export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = findCategory((await params).slug);
  if (!category) return {};
  return pageMetadata({ title: `${category.name} | Blog`, description: category.description, path: categoryPath(category) });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = findCategory((await params).slug);
  if (!category) notFound();
  const [all, content] = await Promise.all([getPublishedPosts(), getContent()]);
  const posts = postsInCategory(category.slug, all);
  const path = categoryPath(category);

  return (
    <>
      <PageIntro crumb={category.name} parents={[{ name: "Blog", href: "/blog" }]} title={category.name} lead={category.description} />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell">
          <CategoryLinks posts={all} current={category.slug} />
          {posts.length === 0 ? <p className="text-ink-soft">Bu kategoride henüz yazı yok.</p> : <PostList posts={posts} />}
        </div>
      </section>

      <RequestBand />
      <JsonLd
        data={collectionGraph(content, {
          path,
          title: `${category.name} | Blog`,
          description: category.description,
          trail: [
            { name: "Blog", path: "/blog" },
            { name: category.name, path },
          ],
          posts,
          listName: `${category.name} yazıları`,
          about: [{ "@type": "Thing", name: category.name, url: absoluteUrl(path) }, entity.blog],
          related: [{ name: "Blog", path: "/blog" }, ...categoryLinks().filter((item) => item.path !== path)],
        })}
      />
    </>
  );
}
