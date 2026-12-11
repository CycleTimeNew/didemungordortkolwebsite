"use client";

import { BadgeCheck, BookOpenCheck, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { trustPoints } from "@/lib/site";

const icons = { egitim: GraduationCap, supervizyon: BookOpenCheck, testler: BadgeCheck } as const;
const spacing = ["md:pr-8", "md:px-8", "md:pl-8"] as const;

/**
 * The strip that closes the opening screen: three credentials, each backed by
 * the About page. It arrives with the rest of the opening sequence rather than
 * on scroll, because on a laptop it sits at the very bottom of the first screen.
 */
export function TrustBar() {
  return (
    <div className="border-t border-ink/10 bg-sand-soft">
      <ul aria-label="Eğitim ve yetkinlikler" className="shell grid divide-y divide-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
        {trustPoints.map((point, index) => {
          const Icon = icons[point.key];
          return (
            <li key={point.key} className={`py-5 md:py-6 ${spacing[index]}`}>
              <motion.div
                data-reveal=""
                className="flex items-start gap-3.5"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.6 + index * 0.12 }}
              >
                <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-forest" strokeWidth={1.5} />
                <p className="text-[0.95rem] leading-snug">
                  <span className="block font-semibold text-ink">{point.title}</span>
                  <span className="mt-1 block text-ink-soft">{point.detail}</span>
                </p>
              </motion.div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
