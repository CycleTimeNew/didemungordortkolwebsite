"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

function Word({ word, progress, from, to }: { word: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [0.14, 1]);
  return (
    <motion.span data-scroll-fx="" style={{ opacity }}>
      {word}{" "}
    </motion.span>
  );
}

/**
 * A statement that holds its place on screen while the visitor scrolls, and
 * fills in word by word as they do. The page moves on once it is fully lit.
 * The words are ordinary inline text, so it reads normally to assistive
 * technology; without script the block is not pinned (see the root layout).
 */
export function PinnedStatement({ heading, headingId, text }: { heading: string; headingId: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 15%", "end end"] });
  // The last stretch of the pin is left fully lit, so there is time to read it.
  const progress = useTransform(scrollYProgress, [0, 0.84], [0, 1]);
  const words = text.split(" ");
  const span = words.length + 4;

  return (
    <div ref={ref} data-pin="" className="relative h-[200svh]">
      <div className="sticky top-0 flex h-svh items-center">
        <div className="shell pb-[4.5rem] pt-[4.75rem] sm:pb-0">
          <h2 id={headingId} className="kicker flex items-center gap-3.5 font-sans">
            <span aria-hidden="true" className="h-px w-9 bg-forest/50" />
            {heading}
          </h2>
          <p className="mt-7 max-w-[27ch] font-display lg:max-w-[31ch] text-[clamp(1.75rem,1.1rem+3vw,3.75rem)] leading-[1.18]">
            {words.map((word, index) => (
              <Word key={`${word}-${index}`} word={word} progress={progress} from={index / span} to={(index + 4) / span} />
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
