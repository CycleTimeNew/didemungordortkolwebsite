import type { Metadata } from "next";
import Link from "next/link";
import { ContactList, SocialList } from "@/components/contact-list";
import { DirectionsLinks } from "@/components/directions-links";
import { JsonLd } from "@/components/json-ld";
import { MapEmbed } from "@/components/map-embed";
import { Reveal } from "@/components/motion/reveal";
import { PageIntro } from "@/components/page-intro";
import { getContent } from "@/lib/content";
import { emergencyNote } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { entity, pageGraph } from "@/lib/structured-data";

const page = {
  title: "İletişim",
  description: "Klinik Psikolog Didem Üngör Dörtkol, Üsküdar Bağlarbaşı. Telefon, WhatsApp, e-posta, Instagram, adres ve çalışma saatleri.",
  path: "/iletisim",
};

export const metadata: Metadata = pageMetadata(page);

export default async function ContactPage() {
  const content = await getContent();
  const { address, map } = content.contact;

  return (
    <>
      <PageIntro crumb="İletişim" title="İletişim" lead="Görüşmeler randevu ile yapılır. Randevu için WhatsApp’tan yazmanız yeterli." />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display-md">Bana ulaşın</h2>
            <ContactList className="mt-7" />

            <h2 className="display-md mt-14">Sosyal medya</h2>
            <SocialList className="mt-7" />
          </div>

          <div className="space-y-12 lg:col-span-5 lg:col-start-8">
            <div>
              <h2 className="display-md">Adres</h2>
              <address className="mt-5 not-italic leading-relaxed">
                {address.street}
                <br />
                {address.building}
                <br />
                {address.district} / {address.city}
              </address>
              <DirectionsLinks className="mt-6" />
              <p className="mt-6 text-[0.95rem] text-ink-soft">
                Kliniğe geliş, ilk görüşme ve sık sorulanlar için{" "}
                <Link href="/uskudar-psikolog" className="link-quiet font-medium text-ink">
                  Üsküdar’da psikolog
                </Link>{" "}
                sayfasına bakabilirsiniz.
              </p>
            </div>

            <div>
              <h2 className="display-md">Çalışma saatleri</h2>
              <dl className="mt-5 border-t border-ink/12 tabular-nums">
                {content.hours.rows.map((entry) => (
                  <div key={entry.days} className="flex justify-between gap-6 border-b border-ink/12 py-3.5">
                    <dt>{entry.days}</dt>
                    <dd className="text-ink-soft">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="border-l-2 border-sage pl-5 text-[0.95rem] text-ink-soft">{emergencyNote}</p>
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

      <JsonLd data={pageGraph(content, { ...page, type: "ContactPage", trail: [{ name: "İletişim", path: page.path }], mainEntity: entity.practice })} />
    </>
  );
}
