"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Wraps a block that already holds a WhatsApp button. While the block is on
 * screen the floating shortcut is hidden, so the same action is not offered
 * twice a few centimetres apart. Without JavaScript the shortcut simply stays.
 */
export function FabGate({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.setAttribute("data-fab-hidden", "");
        else root.removeAttribute("data-fab-hidden");
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      root.removeAttribute("data-fab-hidden");
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
