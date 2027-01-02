import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ClinicPhotos } from "@/components/clinic-photos";
import { ExampleApproaches } from "@/components/example-approaches";
import { FabGate } from "@/components/fab-gate";
import { Faq } from "@/components/faq";
import { HowWeWork } from "@/components/how-we-work";
import { JsonLd } from "@/components/json-ld";
import { LatestPosts } from "@/components/latest-posts";
import { Drift } from "@/components/motion/drift";
import { ExpandBand } from "@/components/motion/expand-band";
import { HeroArt } from "@/components/motion/hero-art";
import { HeroLine, HeroText } from "@/components/motion/hero-text";
import { Reveal } from "@/components/motion/reveal";
import { PinnedStatement } from "@/components/motion/pinned-statement";
import { ScrollStrip } from "@/components/motion/scroll-strip";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { RequestBand } from "@/components/request-band";
import { TrustBar } from "@/components/trust-bar";
import { buttonClasses } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getContent } from "@/lib/content";
import { portraitImage } from "@/lib/media";
import { site } from "@/lib/site";
import { entity, faqQuestions, pageGraph } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const profile = [
  {
    label: "Eğitim",
    lines: [
      "Psikoloji lisans, Doğuş Üniversitesi",
      "Klinik Psikoloji yüksek lisans, Okan Üniversitesi",
      "Aile Danışmanlığı, Kadir Has Üniversitesi",
    ],
  },
  {
    label: "Mesleki deneyim",
    lines: ["Şişli Memorial Hastanesi", "Başkent Üniversitesi İstanbul Hastanesi", "Fransız Lape Hastanesi"],
  },
  {
    label: "Sertifikalar",
    lines: ["Türk Psikologlar Derneği onaylı MMPI, WISC-R, nöropsikolojik test, Cogniplus ve Viyana Test Sistemi uygulayıcı sertifikaları"],
  },
];

/** A sentence in which the psychologist's name is marked so that browsers do not translate it. */
function Named({ text }: { text: string }) {
  return text.split(site.name).map((part, index) => (
    <Fragment key={index}>
      {index > 0 ? <span translate="no">{site.name}</span> : null}
      {part}
    </Fragment>
  ));
}

export default async function HomePage() {
  const content = await getContent();
  const { home, areas } = content;

  return (
    <>
      {/* Opening screen: what is offered, by whom, the one way to get in touch (WhatsApp), and why to trust it */}
      <section className="relative overflow-hidden pt-[4.75rem]">
        <div className="shell grid items-center gap-x-12 gap-y-12 pb-[clamp(2.25rem,min(3.6vw,5.5svh),3.25rem)] pt-[clamp(1.5rem,min(3.6vw,5.5svh),3.25rem)] lg:grid-cols-12">
          <HeroText className="lg:col-span-7">
            <HeroLine>
              <h1 className="display-hero">Üsküdar’da Klinik Psikolog Didem Üngör Dörtkol</h1>
            </HeroLine>
            <HeroLine className="mt-5 lg:mt-7">
              <p className="max-w-[38rem] font-display text-[clamp(1.45rem,2.5vw,2.05rem)] leading-[1.28]">{home.headline}</p>
            </HeroLine>
            <HeroLine className="mt-5 flex items-center gap-4 sm:gap-6 lg:mt-6 lg:block">
              {/* On a phone the portrait sits beside the sentence that names her, so both fit on the first screen. */}
              <div className="leaf relative aspect-[4/5] w-[36%] max-w-[11rem] shrink-0 overflow-hidden bg-sand-soft lg:hidden">
                <Image
                  src={portraitImage.src}
                  alt={portraitImage.alt}
                  fill
                  preload
                  fetchPriority="high"
                  placeholder="blur"
                  sizes="(min-width: 1024px) 1px, (min-width: 640px) 11rem, 36vw"
                  className="object-cover object-[50%_22%]"
                />
              </div>
              <p className="max-w-[35rem] text-[1rem] leading-[1.6] text-ink-soft sm:text-[1.15rem] lg:text-[clamp(1.1rem,1.35vw,1.3rem)] lg:leading-[1.65]">
                <Named text={home.subheading} />
              </p>
            </HeroLine>
            <HeroLine className="mt-6 lg:mt-9">
              <FabGate className="flex">
                <WhatsAppButton className="w-full sm:w-auto" />
              </FabGate>
            </HeroLine>
          </HeroText>

          {/* The frame never grows taller than the screen allows, so the strip below stays on the first screen of a laptop. */}
          <div className="hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="mx-auto w-full max-w-[clamp(17rem,calc((100svh-19.5rem)*0.8),100%)]">
              <HeroArt image={portraitImage.src} alt={portraitImage.alt} shape="leaf" sizes="(min-width: 1024px) 34vw, 1px" />
            </div>
          </div>
        </div>
        <TrustBar />
      </section>

      <HowWeWork whatsappChatHref={content.contact.whatsappChatHref} />

      <ExampleApproaches />

      <ScrollStrip words={["Anlamak", "Keşfetmek", "Alan açmak"]} />

      {/* About preview */}
      <section className="pb-[clamp(4.5rem,10vw,9rem)]" aria-labelledby="hakkimda-baslik">
        <PinnedStatement
          heading="Hakkımda"
          headingId="hakkimda-baslik"
          text="Klinik psikolog ve aile danışmanıyım. Hastanelerde ve özel kliniklerde edindiğim deneyimin ardından, bugün Üsküdar Bağlarbaşı’ndaki kendi kliniğimde danışanlarımla çalışıyorum."
        />
        <div className="shell grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="max-w-[36rem] text-ink-soft">
              Doğuş Üniversitesi’nde psikoloji lisansımı bölüm birincisi olarak, ardından Okan Üniversitesi’nde yetişkin odaklı klinik
              psikoloji yüksek lisansımı tamamladım. Görüşmelerimde ağırlıklı olarak Bilişsel Davranışçı Terapi yaklaşımını
              kullanıyorum.
            </p>
            <Link href="/hakkimda" className="link-quiet mt-8 inline-block py-2 font-medium">
              Özgeçmişimin tamamını okuyun
            </Link>
            <Link href="/uskudar-psikolog" className="link-quiet mt-2 block py-2 font-medium">
              Üsküdar’daki klinik ve görüşmeler
            </Link>
          </Reveal>

          {/* One <dl> per row: the animated wrappers (a hairline span and a motion div) may not sit
              between a <dl> and its <dt>/<dd>, so each row is its own valid term/description group. */}
          <Stagger className="border-b border-ink/12 lg:col-span-5 lg:col-start-8">
            {profile.map((row) => (
              <StaggerItem key={row.label} line="top">
                <dl className="grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-[0.9rem] font-semibold text-forest">{row.label}</dt>
                  <dd className="space-y-1.5 text-[1rem] leading-snug">
                    {row.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </dd>
                </dl>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Areas of work */}
      <ExpandBand className="on-dark section-y relative overflow-hidden bg-forest text-cream" labelledBy="alanlar-baslik">
        <Drift className="pointer-events-none absolute -bottom-40 -right-32 aspect-square w-[34rem] rounded-full border border-cream/15" y={110} scale={1.25} />
        <Drift className="pointer-events-none absolute -bottom-24 -right-16 aspect-square w-[22rem] rounded-full border border-cream/15" y={190} scale={0.85} />
        <div className="shell relative">
          <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 id="alanlar-baslik" className="display-lg">
                Çalışma alanlarım
              </h2>
              <p className="mt-6 max-w-[27rem] text-cream/75">
                18 yaş ve üzeri yetişkinlerle bireysel görüşmeler, çiftlerle de çift görüşmeleri yapıyorum.
              </p>
            </Reveal>
            <Stagger as="ul" className="border-b border-cream/20 lg:col-span-6 lg:col-start-7">
              {areas.services.map((service) => (
                <StaggerItem as="li" key={service.slug} line="top" lineClassName="bg-cream/25">
                  <div className="py-7">
                    <h3 className="display-md">{service.title}</h3>
                    <p className="mt-3 max-w-[32rem] text-cream/75">{service.summary}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <div className="mt-[clamp(3.5rem,7vw,6rem)]">
            <Reveal>
              <h3 className="font-sans text-[0.95rem] font-semibold text-cream/80">En sık çalıştığım konular</h3>
            </Reveal>
            <Stagger as="ul" gap={0.16} className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {areas.topics.map((topic) => (
                <StaggerItem as="li" key={topic.title} line="top" lineClassName="bg-cream/25">
                  <p className="pt-5 font-display text-[1.6rem] leading-[1.15]">{topic.title}</p>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal>
              <Link href="/calisma-alanlarim" className={buttonClasses({ variant: "outlineLight", className: "mt-12" })}>
                Çalışma alanlarımı inceleyin
              </Link>
            </Reveal>
          </div>
        </div>
      </ExpandBand>

      <ClinicPhotos />

      <LatestPosts />

      {/* Questions */}
      <section className="section-y border-t border-ink/10" aria-labelledby="sss-baslik">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="sss-baslik" className="display-lg">
              Sık sorulan sorular
            </h2>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq />
          </div>
        </div>
      </section>

      <RequestBand />
      <JsonLd
        data={pageGraph(content, {
          path: "/",
          description: site.description,
          type: ["WebPage", "FAQPage"],
          about: entity.practice,
          mainEntity: faqQuestions(content),
          picture: portraitImage,
          fullPerson: true,
        })}
      />
    </>
  );
}
