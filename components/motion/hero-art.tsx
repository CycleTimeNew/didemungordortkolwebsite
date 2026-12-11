"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

type HeroArtProps = {
  image: StaticImageData;
  alt: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The arched frame beside the hero text. Two flat shapes sit behind it and
 * drift at different speeds while the hero scrolls away.
 */
export function HeroArt({ image, alt }: HeroArtProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);
  const discY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const ringY = useTransform(scrollYProgress, [0, 1], [0, 46]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
      <motion.div
        aria-hidden="true"
        className="absolute -left-[16%] bottom-[7%] aspect-square w-[62%] rounded-full bg-sand"
        style={{ y: discY }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease, delay: 0.25 }}
      />
      <motion.div
        aria-hidden="true"
        className="pebble absolute -right-[9%] -top-[5%] aspect-[5/6] w-[44%] border border-sage/70"
        style={{ y: ringY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, ease, delay: 0.7 }}
      />
      <motion.div
        className="arch relative aspect-[4/5] overflow-hidden bg-sand-soft"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease, delay: 0.1 }}
      >
        <motion.div className="absolute inset-x-0 -top-[6%] h-[115%]" style={{ y: imageY }}>
          <Image
            src={image}
            alt={alt}
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 38vw, (min-width: 640px) 26rem, 86vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
