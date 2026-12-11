import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { LatestPosts } from "@/components/latest-posts";
import { HeroArt } from "@/components/motion/hero-art";
import { HeroLine, HeroText } from "@/components/motion/hero-text";
import { Reveal } from "@/components/motion/reveal";
import { ProcessSteps } from "@/components/process-steps";
import { RequestBand } from "@/components/request-band";
import { buttonClasses } from "@/components/ui/button";
import { heroImage } from "@/lib/media";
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
            <HeroArt image={heroImage.src} alt={heroImage.alt} />
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="section-y border-t border-ink/10" aria-labelledby="hakkimda-baslik">
        <div className="shell grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 id="hakkimda-baslik" className="display-lg">
              Hakkımda
            </h2>
            <p className="mt-8 font-display text-[clamp(1.5rem,2.25vw,2rem)] leading-[1.32]">
              Klinik psikolog ve aile danışmanıyım. Hastanelerde ve özel kliniklerde edindiğim deneyimin ardından, bugün Üsküdar
              Bağlarbaşı’ndaki kendi kliniğimde danışanlarımla çalışıyorum.
            </p>
            <p className="mt-6 max-w-[36rem] text-ink-soft">
              Doğuş Üniversitesi’nde psikoloji lisansımı bölüm birincisi olarak, ardından Okan Üniversitesi’nde yetişkin odaklı klinik
              psikoloji yüksek lisansımı tamamladım. Görüşmelerimde ağırlıklı olarak Bilişsel Davranışçı Terapi yaklaşımını
              kullanıyorum.
            </p>
            <Link href="/hakkimda" className="link-quiet mt-8 inline-block py-2 font-medium">
              Özgeçmişimin tamamını okuyun
            </Link>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8 lg:pt-4" delay={0.12}>
            <dl className="border-t border-ink/12">
              {profile.map((row) => (
                <div key={row.label} className="grid gap-x-6 gap-y-2 border-b border-ink/12 py-6 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-[0.9rem] font-semibold text-forest">{row.label}</dt>
                  <dd className="space-y-1.5 text-[1rem] leading-snug">
                    {row.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Areas of work */}
      <section className="on-dark section-y relative overflow-hidden bg-forest text-cream" aria-labelledby="alanlar-baslik">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 aspect-square w-[34rem] rounded-full border border-cream/12" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-16 aspect-square w-[22rem] rounded-full border border-cream/12" />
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
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
              <ul className="border-t border-cream/20">
                {services.map((service) => (
                  <li key={service.slug} className="border-b border-cream/20 py-7">
                    <h3 className="display-md">{service.title}</h3>
                    <p className="mt-3 max-w-[32rem] text-cream/75">{service.summary}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-[clamp(3.5rem,7vw,6rem)]">
            <h3 className="font-sans text-[0.95rem] font-semibold text-cream/80">En sık çalıştığım konular</h3>
            <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {topics.map((topic) => (
                <li key={topic.title} className="border-t border-cream/20 pt-5 font-display text-[1.6rem] leading-[1.15]">
                  {topic.title}
                </li>
              ))}
            </ul>
            <Link href="/calisma-alanlarim" className={buttonClasses({ variant: "outlineLight", className: "mt-12" })}>
              Çalışma alanlarımı inceleyin
            </Link>
          </Reveal>
        </div>
      </section>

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
