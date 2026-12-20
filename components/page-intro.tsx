import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Drift } from "@/components/motion/drift";
import { HeroLine, HeroText } from "@/components/motion/hero-text";
import { cn } from "@/lib/utils";

/**
 * Opening block of an inner page: title on the left, a short lead beside it.
 * `crumb` is the page's name in the line above the title that leads back to
 * the home page; it must match the trail the page gives search engines.
 */
export function PageIntro({
  title,
  lead,
  crumb,
  parents = [],
  children,
  className,
}: {
  title: string;
  lead?: ReactNode;
  crumb?: string;
  /** Pages between the home page and this one, such as the blog above a category. */
  parents?: { name: string; href: string }[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pb-[clamp(3rem,7vw,5.5rem)]",
        // The line above the title takes some of the space over it, so the title stays where it was.
        crumb ? "pt-[calc(4.75rem+clamp(3rem,8vw,6.5rem)-2.25rem)]" : "pt-[calc(4.75rem+clamp(3rem,8vw,6.5rem))]",
        className,
      )}
    >
      {crumb ? (
        <nav aria-label="Sayfa konumu" className="shell relative mb-4">
          <ol className="flex flex-wrap items-center gap-x-2 text-[0.85rem] leading-5 text-ink-soft">
            <li>
              <Link href="/" className="link-quiet">
                Ana Sayfa
              </Link>
            </li>
            {parents.map((parent) => (
              <Fragment key={parent.href}>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={parent.href} className="link-quiet">
                    {parent.name}
                  </Link>
                </li>
              </Fragment>
            ))}
            <li aria-hidden="true">/</li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
      ) : null}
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
