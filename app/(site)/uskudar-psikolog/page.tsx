import type { Metadata } from "next";
import Link from "next/link";
import { ClinicPhotos } from "@/components/clinic-photos";
import { DirectionsLinks } from "@/components/directions-links";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { MapEmbed } from "@/components/map-embed";
import { Reveal } from "@/components/motion/reveal";
import { PageIntro } from "@/components/page-intro";
import { RequestBand } from "@/components/request-band";
import { getContent } from "@/lib/content";
import { clinicImages, clinicLeadImage, portraitImage } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { emergencyNote, site, workSteps } from "@/lib/site";
import { entity, pageGraph } from "@/lib/structured-data";

const page = {
  title: "Üsküdar Psikolog",
  description:
    "Klinik Psikolog Didem Üngör Dörtkol, Üsküdar Bağlarbaşı’ndaki kliniğinde 18 yaş ve üzeri yetişkinlerle ve çiftlerle çalışır. İlk görüşme, adres, ulaşım, saatler ve randevu.",
  path: "/uskudar-psikolog",
};

const documentTitle = "Üsküdar Psikolog | Klinik Psikolog Didem Üngör Dörtkol";

const baseMetadata = pageMetadata(page);

export const metadata: Metadata = {
  ...baseMetadata,
  title: { absolute: documentTitle },
  openGraph: { ...baseMetadata.openGraph, title: documentTitle },
  twitter: { ...baseMetadata.twitter, title: documentTitle },
};

const relatedPosts = [
  { href: "/blog/uskudar-psikolog-secerken-nelere-dikkat-edilmeli", label: "Üsküdar’da psikolog seçerken nelere dikkat edilmeli" },
  { href: "/blog/uskudarda-psikolog-tavsiyesi-ararken", label: "Üsküdar’da psikolog tavsiyesi ararken" },
  { href: "/blog/uskudarda-ruh-sagligi-destegi-hangi-kurum", label: "Üsküdar’da ruh sağlığı desteği: hangi kurum" },
] as const;

export default async function UskudarPsychologistPage() {
  const content = await getContent();
  const { address, map } = content.contact;
  const firstSession = workSteps[0];

  const faqs = [
    {
      question: "Üsküdar’da görüşmeler nerede yapılıyor?",
      answer: `Görüşmeler ${address.district} Bağlarbaşı’ndaki kliniğimde yapılır: ${address.street}, ${address.building}, ${address.district} / ${address.city}.`,
    },
    {
      question: "Kliniğe toplu taşımayla nasıl gelebilirim?",
      answer:
        "Bağlarbaşı’na M5 metro hattındaki Bağlarbaşı istasyonuyla ulaşabilirsiniz. Metrobüsle gelenler Altunizade’de M5’e aktarma yapabilir.",
    },
    {
      question: "İlk görüşmede neler konuşulur?",
      answer: firstSession.text,
    },
    {
      question: "Kimlerle çalışıyorsunuz?",
      answer: "18 yaş ve üzeri yetişkinlerle bireysel görüşmeler, çiftlerle de çift görüşmeleri yapıyorum.",
    },
    {
      question: "Randevu nasıl alınır?",
      answer:
        "Görüşmeler randevu ile yapılır. Talebinizi WhatsApp’tan veya randevu sayfasından iletebilirsiniz; size dönüş yapıp uygun bir zamanı birlikte planlarız.",
    },
  ];

  return (
    <>
      <PageIntro
        crumb="Üsküdar Psikolog"
        title="Üsküdar’da klinik psikolog"
        lead="Üsküdar Bağlarbaşı’ndaki kliniğimde 18 yaş ve üzeri yetişkinlerle ve çiftlerle çalışıyorum. Kimlerle görüştüğümü, ilk seansın nasıl geçtiğini ve kliniğe nasıl ulaşacağınızı burada topladım."
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="space-y-6 text-[1.0625rem] lg:col-span-8">
            <p className="font-display text-[clamp(1.5rem,2.25vw,2rem)] leading-[1.32]">
              Ben {site.name}. Klinik psikolog ve aile danışmanıyım. Görüşmelerimi ağırlıklı olarak Bilişsel Davranışçı Terapi ile
              yürütüyorum.
            </p>
            <p className="text-ink-soft">
              Üsküdar’da psikolog ararken çoğu kişi önce unvanı, çalışılan yaş grubunu ve kliniğe düzenli gidip gelemeyeceğini merak
              eder. Aşağıda bunları kendi çalışmam üzerinden yazdım. Eğitimimi ve mesleki geçmişimi{" "}
              <Link href="/hakkimda" className="link-quiet font-medium text-ink">
                Hakkımda
              </Link>{" "}
              sayfasında okuyabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-ink/10" aria-labelledby="kimlerle-baslik">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="kimlerle-baslik" className="display-lg">
              Kimlerle çalışıyorum
            </h2>
          </Reveal>
          <div className="space-y-5 text-[1.0625rem] text-ink-soft lg:col-span-7 lg:col-start-6">
            <p>
              18 yaş ve üzeri yetişkinlerle bireysel görüşmeler, çiftlerle de çift görüşmeleri yapıyorum. Çocuk ve ergenlerle
              çalışmıyorum. Sık çalıştığım konular kaygı ve stres, depresif süreçler, özdeğer algısı ve ilişkilerde sınırlar.
            </p>
            <p>
              Yetişkin ve çift görüşmelerinin nasıl ilerlediğini, üzerinde durduğum başlıklarla birlikte{" "}
              <Link href="/calisma-alanlarim" className="link-quiet font-medium text-ink">
                Çalışma Alanlarım
              </Link>{" "}
              sayfasında anlattım. Yaklaşımın kendisini ise{" "}
              <Link href="/terapi-yaklasimim" className="link-quiet font-medium text-ink">
                Terapi Yaklaşımım
              </Link>{" "}
              sayfasında bulabilirsiniz.
            </p>
            <p>
              Kliniğe gelemeyen yetişkinler ve çiftlerle, izin belgem kapsamında online görüşme de yapıyorum. Yüz yüze gelmek
              istediğinizde adres ve saatler aşağıda.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-ink/10" aria-labelledby="ilk-gorusme-baslik">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="ilk-gorusme-baslik" className="display-lg">
              İlk görüşme nasıl geçer
            </h2>
          </Reveal>
          <div className="space-y-5 text-[1.0625rem] text-ink-soft lg:col-span-7 lg:col-start-6">
            <p>{firstSession.text}</p>
            <p>
              Bu ilk buluşma birbirimizi tanımak içindir. Sizi getiren konuyu, beklentilerinizi ve sorularınızı konuşuruz. Birlikte
              çalışmanın uygun olup olmadığını da bu görüşmede açıkça değerlendiririz. Sonrasında hedefleri ve görüşme sıklığını
              ihtiyaca göre planlarız.
            </p>
            <p>
              Özel bir hazırlık gerekmez. Aklınızdaki soruları yazıp gelmeniz yeterlidir. Sonraki adımları{" "}
              <Link href="/terapi-yaklasimim" className="link-quiet font-medium text-ink">
                Terapi Yaklaşımım
              </Link>{" "}
              sayfasında okuyabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      <ClinicPhotos />

      <section className="section-y" aria-labelledby="ulasim-baslik">
        <div className="shell grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="ulasim-baslik" className="display-lg">
              Klinik nerede, nasıl gelinir
            </h2>
            <address className="mt-6 not-italic leading-relaxed">
              {address.street}
              <br />
              {address.building}
              <br />
              {address.district} / {address.city}
            </address>
            <p className="mt-6 max-w-[34rem] text-ink-soft">
              Klinik Üsküdar’ın Bağlarbaşı semtinde. M5 metro hattındaki Bağlarbaşı istasyonuyla gelebilirsiniz. Metrobüs
              kullanıyorsanız Altunizade’de inip M5’e aktarma yapmanız yeterli. Kapı numarası ve yol tarifi için{" "}
              <Link href="/iletisim" className="link-quiet font-medium text-ink">
                İletişim
              </Link>{" "}
              sayfasındaki haritayı da kullanabilirsiniz.
            </p>
            <DirectionsLinks className="mt-6" />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="display-md">Çalışma saatleri</h2>
            <dl className="mt-5 border-t border-ink/12 tabular-nums">
              {content.hours.rows.map((entry) => (
                <div key={entry.days} className="flex justify-between gap-6 border-b border-ink/12 py-3.5">
                  <dt>{entry.days}</dt>
                  <dd className="text-ink-soft">{entry.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 border-l-2 border-sage pl-5 text-[0.95rem] text-ink-soft">{emergencyNote}</p>
          </div>
        </div>

        <div className="shell mt-[clamp(3.5rem,7vw,6rem)]">
          <Reveal>
            <MapEmbed
              src={map.embedSrc}
              address={{ street: address.street, building: address.building, district: address.district, city: address.city }}
            />
          </Reveal>
        </div>
      </section>

      <section className="section-y border-t border-ink/10" aria-labelledby="randevu-baslik">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="randevu-baslik" className="display-lg">
              Randevu nasıl alınır
            </h2>
          </Reveal>
          <div className="space-y-5 text-[1.0625rem] text-ink-soft lg:col-span-7 lg:col-start-6">
            <p>
              Görüşmeler randevu ile yapılır. Randevu talebinizi WhatsApp’tan iletebilirsiniz. Çalışma saatleri içinde dönüş yapar,
              uygun bir zamanı birlikte planlarız. Aynı talebi{" "}
              <Link href="/randevu" className="link-quiet font-medium text-ink">
                randevu
              </Link>{" "}
              sayfasından da bırakabilirsiniz.
            </p>
            <p>
              Yazmadan önce aklınıza takılan bir konu varsa sorabilirsiniz. Çalışma alanıma uyup uymadığını ilk iletişimde açıkça
              söylerim.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-ink/10" aria-labelledby="sorular-baslik">
        <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="sorular-baslik" className="display-lg">
              Sık sorulan sorular
            </h2>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <section className="pb-[clamp(4.5rem,10vw,9rem)]" aria-labelledby="yazilar-baslik">
        <div className="shell grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="yazilar-baslik" className="display-lg">
              Karar vermeden önce
            </h2>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="max-w-[36rem] text-ink-soft">
              Psikolog seçerken bakılabilecek noktaları, tavsiyenin neyi anlatıp neyi bırakmadığını ve Üsküdar’daki kurumların hangi
              desteği sunduğunu ayrı yazılarda topladım.
            </p>
            <ul className="mt-6 space-y-3">
              {relatedPosts.map((post) => (
                <li key={post.href}>
                  <Link href={post.href} className="link-quiet font-medium">
                    {post.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <RequestBand />
      <JsonLd
        data={pageGraph(content, {
          ...page,
          trail: [{ name: "Üsküdar Psikolog", path: page.path }],
          about: entity.practice,
          type: ["WebPage", "FAQPage"],
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
          picture: portraitImage,
          pictures: [clinicLeadImage, ...clinicImages],
          pageFields: { name: documentTitle },
        })}
      />
    </>
  );
}
