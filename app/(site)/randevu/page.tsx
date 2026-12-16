import type { Metadata } from "next";
import { AppointmentForm } from "@/components/appointment-form";
import { ContactList } from "@/components/contact-list";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { isAppointmentFormEnabled } from "@/lib/env";
import { getContent } from "@/lib/content";
import { emergencyNote } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { entity, pageGraph } from "@/lib/structured-data";

const page = {
  title: "Randevu Talebi",
  description:
    "Klinik Psikolog Didem Üngör Dörtkol ile görüşmek için randevu talebinizi WhatsApp’tan iletin. Görüşmeler Üsküdar Bağlarbaşı’nda, randevu ile yapılır.",
  path: "/randevu",
};

export const metadata: Metadata = pageMetadata(page);

const steps = [
  "Talebinizi WhatsApp’tan iletirsiniz.",
  "Çalışma saatleri içinde size dönüş yapar, uygun bir zamanı birlikte planlarız.",
  "Görüşme, Üsküdar Bağlarbaşı’ndaki klinikte yapılır.",
];

export default async function AppointmentPage() {
  const formEnabled = isAppointmentFormEnabled();
  const content = await getContent();

  return (
    <>
      <PageIntro crumb="Randevu Talebi"
        title="Randevu talebi"
        lead={
          formEnabled
            ? "Formu doldurun; size dönüş yapıp uygun bir görüşme zamanını birlikte planlayalım."
            : "Randevu talebinizi WhatsApp’tan iletin; size dönüş yapıp uygun bir görüşme zamanını birlikte planlayalım."
        }
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {formEnabled ? (
              <>
                <h2 className="sr-only">Randevu talebi formu</h2>
                <AppointmentForm whatsappChatHref={content.contact.whatsappChatHref} />
                <h2 className="display-sm mt-16">Doğrudan ulaşmak isterseniz</h2>
                <ContactList className="mt-6" />
              </>
            ) : (
              <>
                <h2 className="display-md">Talebinizi WhatsApp’tan iletin</h2>
                <p className="mt-5 max-w-[34rem] text-ink-soft">
                  Butona dokunduğunuzda WhatsApp, ilk mesajı yazılmış olarak açılır; dilerseniz mesajı değiştirip gönderebilirsiniz.
                </p>
                <WhatsAppButton className="mt-8 w-full sm:w-auto" />
              </>
            )}
          </div>

          <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
            <div>
              <h2 className="display-sm">Nasıl ilerler?</h2>
              <ol className="mt-5 space-y-4">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-forest text-[0.75rem] font-semibold tabular-nums text-forest"
                    >
                      {index + 1}
                    </span>
                    <span className="text-ink-soft">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="display-sm">Çalışma saatleri</h2>
              <dl className="mt-4 border-t border-ink/12 text-[0.98rem] tabular-nums">
                {content.hours.rows.map((entry) => (
                  <div key={entry.days} className="flex justify-between gap-6 border-b border-ink/12 py-3">
                    <dt>{entry.days}</dt>
                    <dd className="text-ink-soft">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="border-l-2 border-sage pl-5 text-[0.95rem] text-ink-soft">{emergencyNote}</p>
          </aside>
        </div>
      </section>

      <JsonLd data={pageGraph(content, { ...page, trail: [{ name: "Randevu Talebi", path: page.path }], about: entity.practice })} />
    </>
  );
}
