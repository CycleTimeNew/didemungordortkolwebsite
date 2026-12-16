import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { ExpandBand } from "@/components/motion/expand-band";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { PageIntro } from "@/components/page-intro";
import { ProcessSteps } from "@/components/process-steps";
import { RequestBand } from "@/components/request-band";
import { pageMetadata } from "@/lib/metadata";
import { approach, processSteps } from "@/lib/site";
import { getContent } from "@/lib/content";
import { entity, listNode, pageGraph } from "@/lib/structured-data";

const page = {
  title: "Terapi Yaklaşımım",
  description:
    "Bilişsel Davranışçı Terapi odaklı çalışma biçimi: iş birliği, yapılandırılmış görüşmeler, gizlilik ve ilk iletişimden düzenli görüşmelere uzanan süreç.",
  path: "/terapi-yaklasimim",
};

const processHeading = "Süreç nasıl ilerler?";

export const metadata: Metadata = pageMetadata(page);

const principles = [
  {
    title: "İş birliği",
    text: "Üzerinde çalışacağımız konuları ve hedefleri birlikte belirleriz. Sürecin nasıl ilerlediğini sizinle açıkça konuşurum.",
  },
  {
    title: "Yapı",
    text: "Her görüşmenin bir odağı vardır. Nereden başladığımızı ve nereye geldiğimizi belirli aralıklarla birlikte gözden geçiririz.",
  },
  {
    title: "Gizlilik",
    text: "Görüşmelerde paylaştıklarınız, mesleki gizlilik ilkeleri ve Kişisel Verilerin Korunması Kanunu çerçevesinde korunur.",
  },
];

export default async function ApproachPage() {
  const content = await getContent();

  return (
    <>
      <PageIntro crumb="Terapi Yaklaşımım"
        title="Terapi yaklaşımım"
        lead="Görüşmelerimde ağırlıklı olarak Bilişsel Davranışçı Terapi yaklaşımını kullanıyorum."
      />

      <section id="bdt" className="scroll-mt-28 pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <h2 className="display-lg lg:col-span-5">{approach.name}</h2>
          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            <p className="font-display text-[clamp(1.5rem,2.25vw,2rem)] leading-[1.32]">{approach.definition}</p>
            <p className="text-ink-soft">
              Görüşmeler belirli hedefler etrafında yapılandırılır ve danışanla iş birliği içinde yürütülür. Zorlayıcı durumlarda devreye
              giren düşünce ve davranış örüntülerini birlikte fark etmeye, bunların yerine işe yarayan yollar denemeye çalışırız.
            </p>
            <p className="text-ink-soft">
              Bu yaklaşımda uzmanlığımı, Okan Üniversitesi yetişkin odaklı klinik psikoloji yüksek lisans programının ve Dr. Emel
              Stroup’tan aldığım BDT süpervizyon eğitiminin ardından aldım. Çiftlerle çalışırken Kadir Has Üniversitesi Aile Danışmanlığı
              programında edindiğim birikimden de yararlanıyorum.
            </p>
          </div>
        </div>
      </section>

      <ExpandBand className="on-dark section-y bg-forest text-cream" labelledBy="ilkeler-baslik">
        <div className="shell">
          <Reveal>
            <h2 id="ilkeler-baslik" className="display-lg">
              Görüşmelerde gözettiklerim
            </h2>
          </Reveal>
          <Stagger as="ul" gap={0.18} className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {principles.map((item) => (
              <StaggerItem as="li" key={item.title} line="top" lineClassName="bg-cream/30">
                <div className="pt-6">
                  <h3 className="display-md">{item.title}</h3>
                  <p className="mt-3 text-cream/75">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </ExpandBand>

      <section className="section-y" aria-labelledby="surec-baslik">
        <div className="shell grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 id="surec-baslik" className="display-lg">
                  {processHeading}
                </h2>
                <p className="mt-6 max-w-[27rem] text-ink-soft">
                  Her danışanın ihtiyacı farklıdır; aşağıdaki adımlar genel çerçeveyi anlatır. Görüşmelerin sıklığını ve süreyi birlikte
                  planlarız.
                </p>
                <Link href="/calisma-alanlarim" className="link-quiet mt-7 inline-block py-2 font-medium">
                  Çalışma alanlarımı inceleyin
                </Link>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <RequestBand />
      <JsonLd
        data={pageGraph(content, {
          ...page,
          trail: [{ name: "Terapi Yaklaşımım", path: page.path }],
          about: entity.approach,
          mentions: listNode(processHeading, processSteps, { ordered: true }),
        })}
      />
    </>
  );
}
