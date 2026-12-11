import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { ArchImage } from "@/components/motion/arch-image";
import { Drift } from "@/components/motion/drift";
import { Reveal } from "@/components/motion/reveal";
import { PageIntro } from "@/components/page-intro";
import { RequestBand } from "@/components/request-band";
import { diplomaImage, portraitImage } from "@/lib/media";
import { certificates, education, experience, trainings } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { entity, pageGraph } from "@/lib/structured-data";

const page = {
  title: "Hakkımda",
  description:
    "Klinik Psikolog ve Aile Danışmanı Didem Üngör Dörtkol’un eğitimi, klinik deneyimi ve Türk Psikologlar Derneği onaylı uygulayıcı sertifikaları.",
  path: "/hakkimda",
};

export const metadata: Metadata = pageMetadata(page);

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Hakkımda"
        lead="Klinik psikolog ve aile danışmanıyım. Üsküdar Bağlarbaşı’ndaki kliniğimde 18 yaş ve üzeri yetişkinlerle ve çiftlerle çalışıyorum."
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="relative mx-auto max-w-[22rem] lg:sticky lg:top-32 lg:mx-0">
              <Drift className="absolute -bottom-8 -left-8 aspect-square w-[55%] rounded-full bg-sand" y={46} scale={1.15} />
              <ArchImage image={portraitImage.src} alt={portraitImage.alt} shape="leaf" travel={3} sizes="(min-width: 1024px) 28vw, 22rem" />
            </div>
          </div>

          <div className="space-y-6 text-[1.0625rem] lg:col-span-7 lg:col-start-6">
            <p className="font-display text-[clamp(1.5rem,2.25vw,2rem)] leading-[1.32]">
              Psikoloji lisans eğitimime Doğuş Üniversitesi’nde üstün başarı bursuyla başladım ve bölümü birincilikle tamamladım.
            </p>
            <p>
              Ardından Okan Üniversitesi’nde yetişkin odaklı klinik psikoloji yüksek lisans programına devam ettim. Bu programın ve Dr. Emel
              Stroup’tan aldığım Bilişsel Davranışçı Terapi süpervizyon eğitiminin ardından uzmanlığımı aldım. Aynı yıl Kadir Has
              Üniversitesi Aile Danışmanlığı programını tamamlayarak Aile Danışmanı unvanını kazandım.
            </p>
            <p>
              Lisans eğitimim süresince İstanbul Bahçelievler Bakım, Rehabilitasyon ve Aile Danışma Merkezi’nde psikolog olarak görev aldım.
              Erenköy Ruh ve Sinir Hastalıkları Hastanesi’nde ve NPİstanbul Nöropsikiyatri Hastanesi’nde gönüllü olarak bulundum; psikiyatri
              servisinde vizitlere ve grup çalışmalarına gözlemci olarak katıldım.
            </p>
            <p>
              Johns Hopkins University’nin yürüttüğü, toplum sağlığına yönelik “Water Pipe Secondhand Smoke Exposure: Characterization of
              Environmental Toxicants and Tobacco Biomarkers” araştırmasının Türkiye örnekleminde araştırmacı olarak saha çalışmalarında yer
              aldım.
            </p>
            <p>
              Mesleki yaşamıma özel bir merkezde başladım. Danışan görüşmelerinin yanında kişilik (MMPI), zekâ (WISC-R), dikkat
              (Cogniplus), bellek (NPT) ve semptom tarama testlerini uyguladım; öğrenciler ve aileleri için eğitim danışmanlığı yaptım,
              sınav kaygısı ve dikkat eksikliği üzerine çalıştım. Fransız Lape Hastanesi’nde ve Türkiye Hastanesi’nde yatan hastalara
              terapi sürecinde psikolojik destek sağladım.
            </p>
            <p>
              Şişli Memorial Hastanesi’nde ve Başkent Üniversitesi İstanbul Hastanesi’nde uzun süre hizmet verdikten sonra, bugün
              Üsküdar Bağlarbaşı’ndaki kendi kliniğimde klinik psikolog olarak danışan görmeye devam ediyorum.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-ink/10" aria-labelledby="egitim-baslik">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="egitim-baslik" className="display-lg">
              Eğitim
            </h2>
            <Image
              src={diplomaImage.src}
              alt={diplomaImage.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 28vw, (min-width: 640px) 24rem, 90vw"
              className="mt-9 h-auto w-full max-w-[24rem] rounded-[1.25rem]"
            />
          </Reveal>
          <ol className="border-t border-ink/12 lg:col-span-7 lg:col-start-6">
            {education.map((item) => (
              <li key={item.place} className="grid gap-x-8 gap-y-1 border-b border-ink/12 py-6 sm:grid-cols-[14rem_1fr]">
                <h3 className="display-sm">{item.place}</h3>
                <p className="text-ink-soft sm:pt-1">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-dark section-y bg-forest text-cream" aria-labelledby="deneyim-baslik">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="deneyim-baslik" className="display-lg">
              Klinik deneyim
            </h2>
            <p className="mt-6 max-w-[22rem] text-cream/75">Üniversite hastanelerinden özel kliniklere uzanan bir yol.</p>
          </Reveal>
          <ol className="border-t border-cream/20 lg:col-span-7 lg:col-start-6">
            {experience.map((item) => (
              <li key={item.place} className="border-b border-cream/20 py-6">
                <h3 className="display-sm">{item.place}</h3>
                <p className="mt-1.5 text-cream/75">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y" aria-labelledby="sertifika-baslik">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="sertifika-baslik" className="display-lg">
              Sertifikalar ve eğitimler
            </h2>
          </Reveal>
          <div className="space-y-12 lg:col-span-7 lg:col-start-6">
            <div>
              <h3 className="font-sans text-[0.95rem] font-semibold text-forest">Türk Psikologlar Derneği onaylı uygulayıcı sertifikaları</h3>
              <ul className="mt-5 grid gap-x-10 border-t border-ink/12 sm:grid-cols-2">
                {certificates.map((item) => (
                  <li key={item} className="border-b border-ink/12 py-4">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-[38rem] text-ink-soft">
                Test uygulama eğitimimi İstanbul Üniversitesi Çapa Tıp Fakültesi Nöroloji Anabilim Dalı Nöropsikoloji Laboratuvarı’nda
                tamamladım.
              </p>
            </div>
            <div>
              <h3 className="font-sans text-[0.95rem] font-semibold text-forest">Katıldığım eğitimler</h3>
              <p className="mt-4 max-w-[38rem] text-ink-soft">
                Eğitim dönemim boyunca ulusal lisans ve lisansüstü psikoloji kongrelerine katıldım; alanında uzman isimlerden şu başlıklarda
                eğitimler aldım:
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2 font-display text-[1.45rem] leading-tight">
                {trainings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <RequestBand />
      <JsonLd
        data={pageGraph({
          ...page,
          type: "ProfilePage",
          trail: [{ name: "Hakkımda", path: page.path }],
          mainEntity: entity.person,
          picture: portraitImage,
          pictures: [diplomaImage],
          fullPerson: true,
        })}
      />
    </>
  );
}
