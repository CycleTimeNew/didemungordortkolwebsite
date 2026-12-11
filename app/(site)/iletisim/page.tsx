import type { Metadata } from "next";
import Link from "next/link";
import { ContactList } from "@/components/contact-list";
import { DirectionsLinks } from "@/components/directions-links";
import { JsonLd } from "@/components/json-ld";
import { MapEmbed } from "@/components/map-embed";
import { Reveal } from "@/components/motion/reveal";
import { PageIntro } from "@/components/page-intro";
import { buttonClasses } from "@/components/ui/button";
import { emergencyNote, site } from "@/lib/site";
import { breadcrumbGraph } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Klinik Psikolog Didem Üngör Dörtkol, Üsküdar Bağlarbaşı. Telefon, WhatsApp, e-posta, adres ve çalışma saatleri.",
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro title="İletişim" lead="Görüşmeler randevu ile yapılır. Randevu için önceden iletişime geçmeniz gerekir." />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display-md">Bana ulaşın</h2>
            <ContactList className="mt-7" />
            <Link href="/randevu" className={buttonClasses({ size: "lg", className: "mt-10" })}>
              Randevu Talebi Oluştur
            </Link>
          </div>

          <div className="space-y-12 lg:col-span-5 lg:col-start-8">
            <div>
              <h2 className="display-md">Adres</h2>
              <address className="mt-5 not-italic leading-relaxed">
                {site.address.street}
                <br />
                {site.address.building}
                <br />
                {site.address.district} / {site.address.city}
              </address>
              <DirectionsLinks className="mt-6" />
            </div>

            <div>
              <h2 className="display-md">Çalışma saatleri</h2>
              <dl className="mt-5 border-t border-ink/12 tabular-nums">
                {site.hours.map((entry) => (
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
            <MapEmbed />
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbGraph([{ name: "İletişim", path: "/iletisim" }])} />
    </>
  );
}
