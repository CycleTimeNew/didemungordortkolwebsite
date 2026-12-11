"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type HeroArtProps = {
  image: StaticImageData;
  alt: string;
  /** "arch" for a picture with a centred subject, "leaf" for a portrait whose subject sits to one side. */
  shape?: "arch" | "leaf";
  /** How wide the picture is drawn at each screen width, so the browser fetches a fitting file. */
  sizes?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The picture frame beside the hero text. Two flat shapes sit behind it; while
 * the hero scrolls away they drift apart and the picture moves inside its frame.
 * Where the frame starts below the fold it also grows as it comes up.
 */
export function HeroArt({ image, alt, shape = "arch", sizes = "(min-width: 1024px) 38vw, (min-width: 640px) 26rem, 86vw" }: HeroArtProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 20%", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "13%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const discY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const discScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const ringY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 32]);
  // On a phone the frame sits below the first screen: it grows into place as it is scrolled up.
  const { scrollYProgress: arrival } = useScroll({ target: ref, offset: ["start end", "start 42%"] });
  const frameScale = useTransform(arrival, [0, 1], [0.8, 1]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
      <motion.div aria-hidden="true" data-scroll-fx="" className="absolute -left-[16%] bottom-[7%] aspect-square w-[62%]" style={{ y: discY, scale: discScale }}>
        <motion.div
          data-reveal=""
          className="size-full rounded-full bg-sand"
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease, delay: 0.25 }}
        />
      </motion.div>
      <motion.div aria-hidden="true" data-scroll-fx="" className="absolute -right-[9%] -top-[5%] aspect-[5/6] w-[44%]" style={{ y: ringY, rotate: ringRotate }}>
        <motion.div
          data-reveal=""
          className="pebble size-full border border-sage/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, ease, delay: 0.7 }}
        />
      </motion.div>
      <motion.div data-scroll-fx="" className="relative origin-bottom" style={{ y: frameY, scale: frameScale }}>
        <motion.div
          data-reveal=""
          className={cn("relative aspect-[4/5] overflow-hidden bg-sand-soft", shape === "leaf" ? "leaf" : "arch")}
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, ease, delay: 0.1 }}
        >
          <motion.div data-scroll-fx="" className="absolute inset-x-0 -top-[6%] h-[115%]" style={{ y: imageY, scale: imageScale }}>
            <Image
              src={image}
              alt={alt}
              fill
              preload
              fetchPriority="high"
              placeholder="blur"
              sizes={sizes}
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
