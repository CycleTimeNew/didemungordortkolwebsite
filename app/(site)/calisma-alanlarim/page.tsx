import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Drift } from "@/components/motion/drift";
import { ExpandBand } from "@/components/motion/expand-band";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { PageIntro } from "@/components/page-intro";
import { RequestBand } from "@/components/request-band";
import { getContent } from "@/lib/content";
import { postsForArea, publishedAmong } from "@/lib/post-links";
import { getPublishedPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";
import { entity, listNode, pageGraph } from "@/lib/structured-data";

const page = {
  title: "Çalışma Alanlarım",
  description:
    "Yetişkin ve çift terapisi. Kaygı ve stres yönetimi, depresif süreçler, özdeğer algısı ve ilişkilerde sınırlar üzerine Bilişsel Davranışçı Terapi odaklı çalışma.",
  path: "/calisma-alanlarim",
};

const topicsHeading = "En sık çalıştığım konular";

/** Posts that explain the way of working each service uses. */
const servicePosts: Record<string, string[]> = {
  yetiskin: ["bilissel-davranisci-terapi", "terapiye-ihtiyacim-var"],
  cift: ["iliskilerde-sinir-problemi", "kisilerarasi-terapi"],
};

export const metadata: Metadata = pageMetadata(page);

export default async function AreasPage() {
  const [content, posts] = await Promise.all([getContent(), getPublishedPosts()]);
  const { areas } = content;

  return (
    <>
      <PageIntro crumb="Çalışma Alanlarım" title="Çalışma alanlarım" lead={areas.lead} />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell">
          <ul className="border-t border-ink/12">
            {areas.services.map((service) => (
              <li key={service.slug} id={service.slug} className="grid scroll-mt-28 gap-x-12 gap-y-5 border-b border-ink/12 py-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-12">
                <h2 className="display-lg lg:col-span-5">{service.title}</h2>
                <div className="space-y-5 lg:col-span-6 lg:col-start-7">
                  <p className="font-display text-[clamp(1.4rem,2vw,1.75rem)] leading-[1.35]">{service.summary}</p>
                  <p className="max-w-[36rem] text-ink-soft">{service.detail}</p>
                  <PostLinks posts={publishedAmong(servicePosts[service.slug] ?? [], posts)} className="text-ink-soft" linkClassName="text-ink" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ExpandBand className="on-dark section-y relative overflow-hidden bg-forest text-cream" labelledBy="konular-baslik">
        <Drift className="pointer-events-none absolute -right-40 -top-40 aspect-square w-[32rem] rounded-full border border-cream/15" y={130} scale={1.2} />
        <div className="shell relative grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="konular-baslik" className="display-lg">
              {topicsHeading}
            </h2>
          </Reveal>
          <Stagger as="ul" className="border-b border-cream/20 lg:col-span-7 lg:col-start-6">
            {areas.topics.map((topic) => (
              <StaggerItem as="li" key={topic.title} line="top" lineClassName="bg-cream/25">
                <div className="py-7">
                  <h3 className="display-md">{topic.title}</h3>
                  <p className="mt-3 max-w-[34rem] text-cream/75">{topic.text}</p>
                  <PostLinks posts={postsForArea(topic.title, posts)} className="mt-4 text-cream/75" linkClassName="text-cream" />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </ExpandBand>

      <section className="section-y">
        <div className="shell grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-display text-[clamp(1.5rem,2.25vw,2rem)] leading-[1.32]">
              Görüşmek istediğiniz konu bu listede yer almıyor olabilir. Bana yazın; birlikte çalışmamızın uygun olup olmadığını ilk
              iletişimde değerlendirelim.
            </p>
            <Link href="/terapi-yaklasimim" className="link-quiet mt-7 inline-block py-2 font-medium">
              Terapi yaklaşımımı ve süreci okuyun
            </Link>
          </Reveal>
        </div>
      </section>

      <RequestBand />
      <JsonLd
        data={pageGraph(content, {
          ...page,
          trail: [{ name: "Çalışma Alanlarım", path: page.path }],
          about: entity.services,
          mentions: listNode(topicsHeading, areas.topics),
        })}
      />
    </>
  );
}

/** A short "İlgili yazılar" line linking a service or topic to the posts about it. */
function PostLinks({ posts, className, linkClassName }: { posts: { slug: string; title: string }[]; className: string; linkClassName: string }) {
  if (posts.length === 0) return null;
  return (
    <p className={`max-w-[36rem] text-[0.95rem] ${className}`}>
      İlgili yazılar:{" "}
      {posts.map((post, index) => (
        <span key={post.slug}>
          {index > 0 ? ", " : null}
          <Link href={`/blog/${post.slug}`} className={`link-quiet ${linkClassName}`}>
            {post.title}
          </Link>
        </span>
      ))}
    </p>
  );
}
