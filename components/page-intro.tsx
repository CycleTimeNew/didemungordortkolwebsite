import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Opening block of an inner page: title on the left, a short lead beside it. */
export function PageIntro({ title, lead, children, className }: { title: string; lead?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={cn("relative overflow-hidden pt-[calc(4.75rem+clamp(3rem,8vw,6.5rem))] pb-[clamp(3rem,7vw,5.5rem)]", className)}>
      <div aria-hidden="true" className="pebble pointer-events-none absolute -right-24 -top-10 hidden aspect-[5/6] w-[26rem] bg-sand-soft md:block" />
      <div className="shell relative grid gap-x-10 gap-y-6 lg:grid-cols-12">
        <h1 className="display-xl lg:col-span-7">{title}</h1>
        {lead ? <p className="lead self-end lg:col-span-5 lg:pb-3">{lead}</p> : null}
        {children ? <div className="lg:col-span-12">{children}</div> : null}
      </div>
    </section>
  );
}
