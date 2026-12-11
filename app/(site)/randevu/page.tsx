import type { Metadata } from "next";
import { AppointmentForm } from "@/components/appointment-form";
import { ContactList } from "@/components/contact-list";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { PageIntro } from "@/components/page-intro";
import { buttonClasses } from "@/components/ui/button";
import { whatsappGreeting } from "@/components/whatsapp-fab";
import { isAppointmentFormEnabled } from "@/lib/env";
import { emergencyNote, site, whatsappLink } from "@/lib/site";
import { breadcrumbGraph } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Randevu Talebi",
  description:
    "Klinik Psikolog Didem Üngör Dörtkol ile görüşmek için randevu talebinizi WhatsApp’tan iletin. Görüşmeler randevu ile, Üsküdar Bağlarbaşı’nda yüz yüze ya da online yapılır.",
  alternates: { canonical: "/randevu" },
};

const steps = [
  "Talebinizi WhatsApp’tan iletirsiniz.",
  "Çalışma saatleri içinde size dönüş yapar, uygun bir zamanı birlikte planlarız.",
  "Görüşme, Üsküdar Bağlarbaşı’ndaki klinikte yüz yüze ya da online yapılır.",
];

export default function AppointmentPage() {
  const formEnabled = isAppointmentFormEnabled();

  return (
    <>
      <PageIntro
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
                <AppointmentForm />
                <h2 className="display-sm mt-16">Doğrudan ulaşmak isterseniz</h2>
                <ContactList className="mt-6" />
              </>
            ) : (
              <>
                <h2 className="display-md">Talebinizi WhatsApp’tan iletin</h2>
                <p className="mt-5 max-w-[34rem] text-ink-soft">
                  Butona dokunduğunuzda WhatsApp, ilk mesajı yazılmış olarak açılır; dilerseniz mesajı değiştirip gönderebilirsiniz.
                </p>
                <a
                  href={whatsappLink(whatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ size: "lg", className: "mt-8 w-full sm:w-auto" })}
                >
                  <WhatsAppIcon className="size-5 text-[#25d366]" />
                  WhatsApp’tan yazın
                </a>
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
                {site.hours.map((entry) => (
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

      <JsonLd data={breadcrumbGraph([{ name: "Randevu Talebi", path: "/randevu" }])} />
    </>
  );
}
