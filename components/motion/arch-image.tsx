"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/** Arched picture frame: rises into view once, then the picture drifts inside it while scrolling. */
export function ArchImage({ image, alt, sizes, className }: { image: StaticImageData; alt: string; sizes: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      className={cn("arch relative aspect-[4/5] overflow-hidden bg-sand-soft", className)}
      initial={{ opacity: 0, y: 56, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div data-scroll-fx="" className="absolute inset-x-0 -top-[10%] h-[120%]" style={{ y }}>
        <Image src={image} alt={alt} fill placeholder="blur" sizes={sizes} className="object-cover" />
      </motion.div>
    </motion.div>
  );
}
