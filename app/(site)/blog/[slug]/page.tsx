import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Markdown from "react-markdown";
import { JsonLd } from "@/components/json-ld";
import { RequestBand } from "@/components/request-band";
import { VideoEmbed } from "@/components/video-embed";
import { getContent } from "@/lib/content";
import { shareCard } from "@/lib/metadata";
import { coverPath, coverShapes } from "@/lib/post-cover";
import { getPublishedPost } from "@/lib/posts";
import { site } from "@/lib/site";
import { postGraph } from "@/lib/structured-data";
import { formatDate } from "@/lib/utils";
import { videoEmbed, videoForUrl, videoPage } from "@/lib/videos";

type PostPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Yazı bulunamadı", robots: { index: false, follow: false } };

  const title = `${post.title} | ${site.name}`;
  const description = post.excerpt || undefined;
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

async function PostBody({ params }: PostPageProps) {
  const { slug } = await params;
  const [post, content] = await Promise.all([getPublishedPost(slug), getContent()]);
  if (!post) notFound();

  return (
    <>
      <header className="shell pt-[calc(4.75rem+clamp(3rem,8vw,6rem))]">
        <Link href="/blog" className="link-quiet py-2 text-[0.95rem] text-ink-soft">
          Tüm yazılar
        </Link>
        <h1 className="display-xl mt-6 max-w-[22ch]">{post.title}</h1>
        <p className="mt-6 text-[0.95rem] text-ink-soft">
          <span translate="no">{site.name}</span>, <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
        </p>
      </header>
      <div className="shell pb-[clamp(4.5rem,10vw,9rem)] pt-[clamp(2.5rem,5vw,4rem)]">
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
      <JsonLd data={postGraph(content, post)} />
    </>
  );
}

function PostFallback() {
  return (
    <div className="shell pb-[clamp(4.5rem,10vw,9rem)] pt-[calc(4.75rem+clamp(3rem,8vw,6rem))]" aria-busy="true">
      <p className="text-ink-soft">Yazı yükleniyor…</p>
    </div>
  );
}

export default function PostPage({ params }: PostPageProps) {
  return (
    <>
      <Suspense fallback={<PostFallback />}>
        <PostBody params={params} />
      </Suspense>
      <RequestBand />
    </>
  );
}
