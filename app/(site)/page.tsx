import type { Metadata } from "next";
import Link from "next/link";
import { ClinicPhotos } from "@/components/clinic-photos";
import { Faq } from "@/components/faq";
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
import { ProcessSteps } from "@/components/process-steps";
import { RequestBand } from "@/components/request-band";
import { buttonClasses } from "@/components/ui/button";
import { portraitImage } from "@/lib/media";
import { services, site, topics } from "@/lib/site";
import { faqGraph } from "@/lib/structured-data";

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

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-[4.75rem]">
        <div className="shell grid items-center gap-x-12 gap-y-16 pb-[clamp(4.5rem,9vw,8rem)] pt-[clamp(2.75rem,6vw,5.5rem)] lg:grid-cols-12">
          <HeroText className="lg:col-span-7">
            <HeroLine>
              <p className="kicker flex items-center gap-3.5">
                <span aria-hidden="true" className="h-px w-9 bg-forest/50" />
                <span>
                  Klinik Psikolog <span translate="no">{site.name}</span>
                </span>
              </p>
            </HeroLine>
            <HeroLine>
              <h1 className="display-xl mt-6 max-w-[19ch]">Kendinizi anlamaya, keşfetmeye ve kendinize alan açmaya doğru.</h1>
            </HeroLine>
            <HeroLine>
              <p className="lead mt-7 max-w-[35rem]">
                Yaşamın farklı dönemlerinde karşılaştığınız duygusal ve psikolojik zorlukları anlamlandırabileceğiniz, kendinizi ifade
                edebileceğiniz güvenli bir alan.
              </p>
            </HeroLine>
            <HeroLine className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/randevu" className={buttonClasses({ size: "lg" })}>
                Randevu Talebi Oluştur
              </Link>
              <Link href="/hakkimda" className="link-quiet py-2 text-[0.98rem] font-medium">
                Beni Daha Yakından Tanıyın
              </Link>
            </HeroLine>
            <HeroLine>
              <p className="mt-11 max-w-[31rem] border-t border-ink/12 pt-5 text-[0.95rem] text-ink-soft">
                Üsküdar Bağlarbaşı’ndaki kliniğimde, 18 yaş ve üzeri yetişkinlerle ve çiftlerle çalışıyorum.
              </p>
            </HeroLine>
          </HeroText>

          <div className="px-7 sm:px-0 lg:col-span-5 lg:col-start-8">
            <HeroArt image={portraitImage.src} alt={portraitImage.alt} shape="leaf" />
          </div>
        </div>
      </section>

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
          </Reveal>

          <Stagger as="dl" className="border-b border-ink/12 lg:col-span-5 lg:col-start-8">
            {profile.map((row) => (
              <StaggerItem key={row.label} line="top">
                <div className="grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-[0.9rem] font-semibold text-forest">{row.label}</dt>
                  <dd className="space-y-1.5 text-[1rem] leading-snug">
                    {row.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </dd>
                </div>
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
              {services.map((service) => (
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
              {topics.map((topic) => (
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

      {/* Approach and process */}
      <section className="section-y" aria-labelledby="yaklasim-baslik">
        <div className="shell grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 id="yaklasim-baslik" className="display-lg">
                  Terapi yaklaşımım
                </h2>
                <p className="mt-6 max-w-[28rem] text-ink-soft">
                  Bilişsel Davranışçı Terapi; düşünceler, duygular ve davranışlar arasındaki ilişkiye odaklanan, belirli hedefler etrafında
                  yapılandırılan ve danışanla iş birliği içinde yürütülen bir psikoterapi yaklaşımıdır.
                </p>
                <Link href="/terapi-yaklasimim" className="link-quiet mt-7 inline-block py-2 font-medium">
                  Yaklaşımımı ve süreci okuyun
                </Link>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessSteps />
          </div>
        </div>
      </section>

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
      <JsonLd data={faqGraph()} />
    </>
  );
}
