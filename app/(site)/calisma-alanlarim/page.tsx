import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Drift } from "@/components/motion/drift";
import { ExpandBand } from "@/components/motion/expand-band";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { PageIntro } from "@/components/page-intro";
import { RequestBand } from "@/components/request-band";
import { services, topics } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { entity, listNode, pageGraph } from "@/lib/structured-data";

const page = {
  title: "Çalışma Alanlarım",
  description:
    "Yetişkin ve çift terapisi. Kaygı ve stres yönetimi, depresif süreçler, özdeğer algısı ve ilişkilerde sınırlar üzerine Bilişsel Davranışçı Terapi odaklı çalışma.",
  path: "/calisma-alanlarim",
};

const topicsHeading = "En sık çalıştığım konular";

export const metadata: Metadata = pageMetadata(page);

export default function AreasPage() {
  return (
    <>
      <PageIntro
        title="Çalışma alanlarım"
        lead="18 yaş ve üzeri yetişkinlerle bireysel görüşmeler, çiftlerle de çift görüşmeleri yapıyorum. Görüşmelerimde ağırlıklı olarak Bilişsel Davranışçı Terapi yaklaşımını kullanıyorum."
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell">
          <ul className="border-t border-ink/12">
            {services.map((service) => (
              <li key={service.slug} id={service.slug} className="grid scroll-mt-28 gap-x-12 gap-y-5 border-b border-ink/12 py-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-12">
                <h2 className="display-lg lg:col-span-5">{service.title}</h2>
                <div className="space-y-5 lg:col-span-6 lg:col-start-7">
                  <p className="font-display text-[clamp(1.4rem,2vw,1.75rem)] leading-[1.35]">{service.summary}</p>
                  <p className="max-w-[36rem] text-ink-soft">{service.detail}</p>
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
            {topics.map((topic) => (
              <StaggerItem as="li" key={topic.title} line="top" lineClassName="bg-cream/25">
                <div className="py-7">
                  <h3 className="display-md">{topic.title}</h3>
                  <p className="mt-3 max-w-[34rem] text-cream/75">{topic.text}</p>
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
        data={pageGraph({
          ...page,
          trail: [{ name: "Çalışma Alanlarım", path: page.path }],
          about: entity.services,
          mentions: listNode(topicsHeading, topics),
        })}
      />
    </>
  );
}
