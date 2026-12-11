"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const containers = { div: motion.div, ul: motion.ul, ol: motion.ol, dl: motion.dl } as const;
const items = { div: motion.div, li: motion.li } as const;

/** A list whose rows arrive one after another when it scrolls into view. */
export function Stagger({
  as = "div",
  children,
  className,
  gap = 0.14,
}: {
  as?: keyof typeof containers;
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  const Tag = containers[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </Tag>
  );
}

/**
 * One row. With `line`, a hairline is drawn across the top (and optionally
 * the bottom) before the content rises into place.
 */
export function StaggerItem({
  as = "div",
  children,
  className,
  line,
  lineClassName = "bg-ink/12",
}: {
  as?: keyof typeof items;
  children: ReactNode;
  className?: string;
  line?: "top" | "both";
  lineClassName?: string;
}) {
  const Tag = items[as];
  const rule = { hidden: { scaleX: 0 }, shown: { scaleX: 1 } };
  return (
    <Tag className={cn("relative", className)} variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.1 } } }}>
      {line ? (
        <motion.span
          aria-hidden="true"
          data-scroll-fx=""
          className={cn("absolute inset-x-0 top-0 h-px origin-left", lineClassName)}
          variants={rule}
          transition={{ duration: 1.3, ease }}
        />
      ) : null}
      <motion.div data-reveal="" variants={{ hidden: { opacity: 0, y: 30 }, shown: { opacity: 1, y: 0 } }} transition={{ duration: 1.05, ease }}>
        {children}
      </motion.div>
      {line === "both" ? (
        <motion.span
          aria-hidden="true"
          data-scroll-fx=""
          className={cn("absolute inset-x-0 bottom-0 h-px origin-left", lineClassName)}
          variants={rule}
          transition={{ duration: 1.3, ease }}
        />
      ) : null}
    </Tag>
  );
}
