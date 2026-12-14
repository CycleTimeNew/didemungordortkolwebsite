import { DirectionsLinks } from "@/components/directions-links";
import { Drift } from "@/components/motion/drift";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getContent } from "@/lib/content";

/** Closing block on most pages: the WhatsApp button for asking for an appointment, and where the practice is. */
export async function RequestBand() {
  const { contact, hours } = await getContent();
  return (
    <section className="relative overflow-hidden bg-sand-soft" aria-labelledby="randevu-cagri-baslik">
      <Drift className="pebble pointer-events-none absolute -left-28 -top-24 aspect-[5/6] w-[24rem] bg-sand/60" y={80} rotate={-28} scale={1.18} />
      <div className="shell section-y relative grid gap-x-12 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 id="randevu-cagri-baslik" className="display-lg max-w-[18ch]">
            Randevu ve bilgi için WhatsApp’tan yazın.
          </h2>
          <p className="lead mt-6 max-w-[33rem]">
            Görüşmeler randevu ile yapılır. Randevu talebinizi ya da sorunuzu WhatsApp’tan iletin; size dönüş yapayım.
          </p>
          <WhatsAppButton className="mt-9 w-full sm:w-auto" />
        </Reveal>

        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
          <dl className="space-y-6 text-[0.98rem]">
            <div>
              <dt className="text-[0.9rem] font-semibold text-forest">Adres</dt>
              <dd className="mt-1.5 leading-relaxed">
                {contact.address.street}
                <br />
                {contact.address.building}
                <br />
                {contact.address.district} / {contact.address.city}
                <DirectionsLinks className="mt-4" size="sm" />
              </dd>
            </div>
            <div>
              <dt className="text-[0.9rem] font-semibold text-forest">Çalışma saatleri</dt>
              <dd className="mt-1.5 space-y-1 tabular-nums">
                {hours.rows.map((entry) => (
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
