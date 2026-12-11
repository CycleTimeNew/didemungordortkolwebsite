import Link from "next/link";
import { DirectionsLinks } from "@/components/directions-links";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Drift } from "@/components/motion/drift";
import { Reveal } from "@/components/motion/reveal";
import { whatsappGreeting } from "@/components/whatsapp-fab";
import { buttonClasses } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

/** Closing block on most pages: how to ask for an appointment, and where the practice is. */
export function RequestBand() {
  return (
    <section className="relative overflow-hidden bg-sand-soft" aria-labelledby="randevu-cagri-baslik">
      <Drift className="pebble pointer-events-none absolute -left-28 -top-24 aspect-[5/6] w-[24rem] bg-sand/60" y={80} rotate={-28} scale={1.18} />
      <div className="shell section-y relative grid gap-x-12 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 id="randevu-cagri-baslik" className="display-lg max-w-[18ch]">
            Görüşmek için randevu talebi oluşturun.
          </h2>
          <p className="lead mt-6 max-w-[33rem]">
            Görüşmeler randevu ile yapılır. Talebinizi iletin; size dönüş yapıp uygun bir zamanı birlikte planlayalım.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Link href="/randevu" className={buttonClasses({ size: "lg" })}>
              Randevu Talebi Oluştur
            </Link>
            <a
              href={whatsappLink(whatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "outline", size: "lg" })}
            >
              <WhatsAppIcon className="size-5 text-forest" />
              WhatsApp’tan yazın
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
          <dl className="space-y-6 text-[0.98rem]">
            <div>
              <dt className="text-[0.9rem] font-semibold text-forest">Adres</dt>
              <dd className="mt-1.5 leading-relaxed">
                {site.address.street}
                <br />
                {site.address.building}
                <br />
                {site.address.district} / {site.address.city}
                <DirectionsLinks className="mt-4" size="sm" />
              </dd>
            </div>
            <div>
              <dt className="text-[0.9rem] font-semibold text-forest">Çalışma saatleri</dt>
              <dd className="mt-1.5 space-y-1 tabular-nums">
                {site.hours.map((entry) => (
                  <p key={entry.days} className="flex justify-between gap-6">
                    <span>{entry.days}</span>
                    <span>{entry.time}</span>
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
