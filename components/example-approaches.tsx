import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { exampleApproaches } from "@/lib/site";

/** Small flat figures in the site's own shapes: a ripple, two circles that overlap, a disc running low. */
function Figure({ name }: { name: (typeof exampleApproaches)[number]["key"] }) {
  const common = { width: 56, height: 56, viewBox: "0 0 56 56", "aria-hidden": true, focusable: false, fill: "none" } as const;
  if (name === "kaygi") {
    return (
      <svg {...common}>
        <circle cx="28" cy="28" r="25" stroke="#849481" strokeWidth="1.25" opacity="0.55" />
        <circle cx="28" cy="28" r="16" stroke="#35483e" strokeWidth="1.25" opacity="0.8" />
        <circle cx="28" cy="28" r="6.5" fill="#35483e" />
      </svg>
    );
  }
  if (name === "iliski") {
    return (
      <svg {...common}>
        <circle cx="20" cy="28" r="17" fill="#ded2c3" />
        <circle cx="36" cy="28" r="17" stroke="#35483e" strokeWidth="1.25" />
        <circle cx="20" cy="28" r="17" stroke="#35483e" strokeWidth="1.25" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <clipPath id="figure-low">
        <rect x="0" y="38" width="56" height="18" />
      </clipPath>
      <circle cx="28" cy="28" r="24" fill="#35483e" clipPath="url(#figure-low)" />
      <circle cx="28" cy="28" r="24" stroke="#35483e" strokeWidth="1.25" />
    </svg>
  );
}

/**
 * Three common difficulties and how each is approached, in two sentences.
 * These are general illustrations: the note under the cards says so, and the
 * wording never reads as a client's own story.
 */
export function ExampleApproaches() {
  return (
    <section className="pb-[clamp(4.5rem,10vw,9rem)] pt-[clamp(3rem,6vw,5rem)]" aria-labelledby="ornek-baslik">
      <div className="shell">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <h2 id="ornek-baslik" className="display-lg">
              Örnek çalışma yaklaşımları
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <p className="max-w-[31rem] text-ink-soft">
              Terapiye sık getirilen üç durum ve Bilişsel Davranışçı Terapi’de bunların nasıl ele alındığı.
            </p>
          </Reveal>
        </div>

        <Stagger as="ul" gap={0.16} className="mt-[clamp(2.25rem,4.5vw,3.5rem)] grid gap-5 lg:grid-cols-3 lg:gap-6">
          {exampleApproaches.map((item) => (
            <StaggerItem as="li" key={item.key} className="rounded-[1.5rem] bg-sand-soft p-7 sm:p-9">
              <Figure name={item.key} />
              <h3 className="display-md mt-6">{item.title}</h3>
              <dl className="mt-6 space-y-5 border-t border-ink/12 pt-6 text-[0.98rem] leading-relaxed">
                <div>
                  <dt className="text-[0.875rem] font-semibold text-forest">Tipik durum</dt>
                  <dd className="mt-1.5">{item.situation}</dd>
                </div>
                <div>
                  <dt className="text-[0.875rem] font-semibold text-forest">BDT ile nasıl ele alınır?</dt>
                  <dd className="mt-1.5">{item.approach}</dd>
                </div>
              </dl>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8 grid gap-x-12 gap-y-5 lg:grid-cols-12 lg:items-start">
          <p className="max-w-[44rem] text-[0.9rem] text-ink-soft lg:col-span-8">
            Bu örnekler genel bilgilendirme içindir; gerçek kişilere ya da danışan öykülerine dayanmaz, tanı ya da sonuç vaadi
            değildir. Her süreç, ilk görüşmedeki değerlendirmeye göre kişiye özel planlanır.
          </p>
          <p className="lg:col-span-4 lg:text-right">
            <Link href="/calisma-alanlarim" className="link-quiet inline-block py-2 font-medium">
              Çalışma alanlarımın tamamını inceleyin
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
