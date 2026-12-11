"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type ArchImageProps = {
  image: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  /** "arch" for a picture with a centred subject, "leaf" for a portrait whose subject sits to one side. */
  shape?: "arch" | "leaf";
  /** How far the picture drifts inside its frame, as a percentage. Keep it small for a face. */
  travel?: number;
};

/** Picture frame: rises into view once, then the picture drifts inside it while scrolling. */
export function ArchImage({ image, alt, sizes, className, shape = "arch", travel = 8 }: ArchImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${travel}%`, `${travel}%`]);
  // The picture is taller than its frame by a little more than it travels, so no edge ever shows.
  const overflow = travel + 2;

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      className={cn("relative aspect-[4/5] overflow-hidden bg-sand-soft", shape === "leaf" ? "leaf" : "arch", className)}
      initial={{ opacity: 0, y: 56, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div data-scroll-fx="" className="absolute inset-x-0" style={{ y, top: `-${overflow}%`, height: `${100 + overflow * 2}%` }}>
        <Image src={image} alt={alt} fill placeholder="blur" sizes={sizes} className="object-cover" />
      </motion.div>
    </motion.div>
  );
}
