import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { JsonLd } from "@/components/json-ld";
import { RequestBand } from "@/components/request-band";
import { VideoEmbed } from "@/components/video-embed";
import { getContent } from "@/lib/content";
import { shareCard } from "@/lib/metadata";
import { coverPath, coverShapes } from "@/lib/post-cover";
import { postDescription } from "@/lib/post-descriptions";
import { relatedPosts } from "@/lib/post-links";
import { postCategory } from "@/lib/blog-categories";
import { getPublishedPost, getPublishedPosts } from "@/lib/posts";
import { site } from "@/lib/site";
import { postGraph, categoryPath } from "@/lib/structured-data";
import { formatDate } from "@/lib/utils";
import { videoEmbed, videoForUrl, videoPage } from "@/lib/videos";

type PostPageProps = { params: Promise<{ slug: string }> };

/*
 * Every published post is rendered at build time, so its title, date and text
 * are in the first HTML response. A slug that is not listed is rendered on its
 * first request; nothing on the page streams, so an unknown slug answers 404.
 */
export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  // Cache Components refuses an empty list; a placeholder lets the build
  // validate the route, and the page answers 404 for an unknown slug.
  if (posts.length === 0) return [{ slug: "__placeholder__" }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "__placeholder__") return { title: "Yazı bulunamadı", robots: { index: false, follow: false } };
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Yazı bulunamadı", robots: { index: false, follow: false } };

  const title = `${post.title} | ${site.name}`;
  const description = postDescription(post);
  const cover = { url: coverPath(post.slug, "16x9"), ...coverShapes["16x9"], alt: post.title };

  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      ...shareCard,
      images: [cover],
      title,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.published_at,
      modifiedTime: post.updated_at,
      authors: [site.name],
    },
    twitter: { card: "summary_large_image", title, description, images: [cover.url] },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();
  const [post, posts, content] = await Promise.all([getPublishedPost(slug), getPublishedPosts(), getContent()]);
  if (!post) notFound();
  const related = relatedPosts(post.slug, posts);
  const category = postCategory(post);

  return (
    <>
      <header className="shell pt-[calc(4.75rem+clamp(3rem,8vw,6rem))]">
        <Link href="/blog" className="link-quiet py-2 text-[0.95rem] text-ink-soft">
          Tüm yazılar
        </Link>
        <h1 className="display-xl mt-6 max-w-[22ch]">{post.title}</h1>
        <p className="mt-6 text-[0.95rem] text-ink-soft">
          <span translate="no">{site.name}</span>, <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
          <span aria-hidden="true"> · </span>
          <Link href={categoryPath(category)} className="link-quiet">
            {category.name}
          </Link>
        </p>
      </header>
      <div className="shell pb-[clamp(3.5rem,8vw,6rem)] pt-[clamp(2.5rem,5vw,4rem)]">
        <div className="prose-site">
          {/* Raw HTML in the source is not rendered, and images are left out. */}
          <Markdown
            disallowedElements={["img"]}
            components={{
              h1: (props) => <h2 {...props} />,
              // A paragraph that is only a link to a listed video becomes its player.
              p: ({ node, children }) => {
                const only = node?.children.length === 1 ? node.children[0] : undefined;
                const href = only?.type === "element" && only.tagName === "a" ? String(only.properties.href ?? "") : undefined;
                const video = videoForUrl(href);
                if (video) return <VideoEmbed video={video} embedUrl={videoEmbed(video)} pageUrl={videoPage(video)} />;
                return <p>{children}</p>;
              },
              a: ({ href, children }) => {
                const external = typeof href === "string" && /^https?:\/\//.test(href);
                return (
                  <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {children}
                  </a>
                );
              },
            }}
          >
            {post.content}
          </Markdown>
        </div>
      </div>
      {related.length > 0 ? (
        <section className="border-t border-ink/10 pb-[clamp(4.5rem,10vw,9rem)] pt-[clamp(3rem,6vw,5rem)]" aria-labelledby="ilgili-baslik">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="ilgili-baslik" className="display-lg">
                İlgili yazılar
              </h2>
              <Link href="/blog" className="link-quiet py-2 font-medium">
                Tüm yazılar
              </Link>
            </div>
            <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug} className="border-t border-ink/15 pt-6">
                  <h3 className="display-sm">
                    <Link href={`/blog/${item.slug}`} className="transition-colors duration-300 hover:text-forest">
                      {item.title}
                    </Link>
                  </h3>
                  {postDescription(item) ? <p className="mt-3 text-ink-soft">{postDescription(item)}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <JsonLd data={postGraph(content, post, related)} />
      <RequestBand />
    </>
  );
}
