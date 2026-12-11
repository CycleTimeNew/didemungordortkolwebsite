import type { ReactNode } from "react";
import { Drift } from "@/components/motion/drift";
import { HeroLine, HeroText } from "@/components/motion/hero-text";
import { cn } from "@/lib/utils";

/** Opening block of an inner page: title on the left, a short lead beside it. */
export function PageIntro({ title, lead, children, className }: { title: string; lead?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={cn("relative overflow-hidden pt-[calc(4.75rem+clamp(3rem,8vw,6.5rem))] pb-[clamp(3rem,7vw,5.5rem)]", className)}>
      <Drift className="pebble pointer-events-none absolute -right-24 -top-10 hidden aspect-[5/6] w-[26rem] bg-sand-soft md:block" y={90} rotate={24} />
      <HeroText className="shell relative grid gap-x-10 gap-y-6 lg:grid-cols-12">
        <HeroLine className="lg:col-span-7">
          <h1 className="display-xl">{title}</h1>
        </HeroLine>
        {lead ? (
          <HeroLine className="self-end lg:col-span-5 lg:pb-3">
            <p className="lead">{lead}</p>
          </HeroLine>
        ) : null}
        {children ? <HeroLine className="lg:col-span-12">{children}</HeroLine> : null}
      </HeroText>
    </section>
  );
}
