"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Reveal } from "@/components/motion/reveal";
import { buttonClasses } from "@/components/ui/button";
import { whatsappGreeting } from "@/components/whatsapp-fab";
import { whatsappLink, workSteps } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = { hidden: { opacity: 0, y: 26 }, shown: { opacity: 1, y: 0 } };

/**
 * What happens from the first session on, as one card. The three stages are
 * numbered because the order is real; the line between them is drawn as the
 * card comes into view (across on a wide screen, downwards on a phone).
 */
export function HowWeWork() {
  return (
    <section className="pb-[clamp(3rem,6vw,5rem)] pt-[clamp(4.5rem,10vw,9rem)]" aria-labelledby="nasil-baslik">
      <div className="shell">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <h2 id="nasil-baslik" className="display-lg">
              Nasıl çalışıyoruz?
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <p className="max-w-[31rem] text-ink-soft">
              İlk seansta ne olacağını ve sonrasında nasıl ilerlediğimizi baştan bilmeniz için süreci üç adımda özetledim.
            </p>
          </Reveal>
        </div>

        <div className="on-dark relative mt-[clamp(2.25rem,4.5vw,3.5rem)] overflow-hidden rounded-[1.75rem] bg-forest px-6 py-9 text-cream sm:px-10 sm:py-12 lg:rounded-[2.25rem] lg:px-14 lg:py-14">
          <span aria-hidden="true" className="pebble pointer-events-none absolute -bottom-36 -right-24 aspect-[5/6] w-[22rem] border border-cream/12" />
          <motion.ol
            className="relative grid lg:grid-cols-3 lg:gap-x-12"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -18% 0px" }}
            variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.34 } } }}
          >
            {workSteps.map((step, index) => {
              const last = index === workSteps.length - 1;
              return (
                <motion.li
                  key={step.title}
                  className={last ? "relative pl-[4.25rem] lg:pl-0" : "relative pb-10 pl-[4.25rem] lg:pb-0 lg:pl-0"}
                  variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.14 } } }}
                >
                  {last ? null : (
                    <>
                      <motion.span
                        aria-hidden="true"
                        data-scroll-fx=""
                        className="absolute bottom-0 left-6 top-12 w-px origin-top bg-cream/30 lg:hidden"
                        variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }}
                        transition={{ duration: 0.9, ease }}
                      />
                      <motion.span
                        aria-hidden="true"
                        data-scroll-fx=""
                        className="absolute -right-12 left-12 top-6 hidden h-px origin-left bg-cream/30 lg:block"
                        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
                        transition={{ duration: 1.1, ease }}
                      />
                    </>
                  )}
                  <motion.span
                    aria-hidden="true"
                    data-reveal=""
                    className="absolute left-0 top-0 flex size-12 items-center justify-center rounded-full border border-cream/45 bg-forest font-display text-[1.6rem] leading-none lg:static"
                    variants={{ hidden: { opacity: 0, scale: 0.7 }, shown: { opacity: 1, scale: 1 } }}
                    transition={{ duration: 0.8, ease }}
                  >
                    <span className="-mt-0.5">{index + 1}</span>
                  </motion.span>
                  <motion.div data-reveal="" className="lg:mt-7" variants={rise} transition={{ duration: 1, ease }}>
                    <p className="text-[0.875rem] font-semibold text-sage-soft">
                      <span className="sr-only">{index + 1}. adım: </span>
                      {step.phase}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.45rem,1.75vw,1.6rem)] leading-[1.18]">{step.title}</h3>
                    <p className="mt-3.5 max-w-[30rem] text-[0.98rem] text-cream/80">{step.text}</p>
                  </motion.div>
                </motion.li>
              );
            })}
          </motion.ol>

          <Reveal className="relative mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-cream/20 pt-8 lg:mt-12">
            <a
              href={whatsappLink(whatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "light", size: "lg", className: "w-full sm:w-auto" })}
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp’tan yazın
            </a>
            <Link href="/terapi-yaklasimim" className="link-quiet py-2 text-[0.98rem] font-medium">
              Terapi yaklaşımımın tamamını okuyun
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
