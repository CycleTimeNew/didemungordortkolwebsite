"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ScrollLine } from "@/components/motion/scroll-line";
import { processSteps } from "@/lib/site";

function Step({ index, title, text }: { index: number; title: string; text: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 82%", "start 56%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const badgeBackground = useTransform(scrollYProgress, [0.55, 1], ["#f8f5ef", "#35483e"]);
  const badgeColor = useTransform(scrollYProgress, [0.55, 1], ["#35483e", "#f8f5ef"]);

  return (
    <li ref={ref} className="relative pl-14">
      <motion.span
        aria-hidden="true"
        className="absolute left-0 top-[0.2rem] flex size-[1.4375rem] items-center justify-center rounded-full border border-forest text-[0.72rem] font-semibold tabular-nums"
        style={{ backgroundColor: badgeBackground, color: badgeColor }}
      >
        {index + 1}
      </motion.span>
      <motion.div data-scroll-fx="" style={{ opacity, x }}>
        <h3 className="display-sm">{title}</h3>
        <p className="mt-2.5 max-w-[34rem] text-ink-soft">{text}</p>
      </motion.div>
    </li>
  );
}

/**
 * The four stages of working together. Numbered because the order is real.
 * The line beside them is drawn by scrolling, and each stage lights up as
 * the line reaches it.
 */
export function ProcessSteps() {
  return (
    <ScrollLine>
      <ol className="space-y-12">
        {processSteps.map((step, index) => (
          <Step key={step.title} index={index} title={step.title} text={step.text} />
        ))}
      </ol>
    </ScrollLine>
  );
}
