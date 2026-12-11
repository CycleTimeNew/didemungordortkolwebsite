"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { BrandMark } from "@/components/brand-mark";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { whatsappGreeting } from "@/components/whatsapp-fab";
import { buttonClasses } from "@/components/ui/button";
import { navigation, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function Wordmark({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      translate="no"
      aria-label={`${site.name}, ${site.role}. Ana sayfa`}
      className="flex items-center gap-3"
    >
      <BrandMark className="size-10 shrink-0 text-forest" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.4rem] font-medium tracking-[-0.01em] sm:text-[1.5rem]">{site.name}</span>
        <span className="mt-[0.3rem] text-[0.74rem] font-medium tracking-[0.06em] text-ink-soft">{site.role}</span>
      </span>
    </Link>
  );
}

function DesktopLinks({ pathname }: { pathname: string | null }) {
  return (
    <ul className="flex items-center gap-x-7">
      {navigation.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative py-2 text-[0.92rem] transition-colors duration-300",
                "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-forest after:transition-transform after:duration-500 after:ease-gentle",
                active ? "text-ink after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-ink hover:after:scale-x-100",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function MobileLinks({ pathname, onNavigate }: { pathname: string | null; onNavigate: () => void }) {
  return (
    <ul className="flex flex-col">
      {navigation.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href} className="border-b border-ink/10">
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn("flex items-baseline justify-between py-4 font-display text-[1.9rem] leading-tight", active ? "text-forest" : "text-ink")}
            >
              {item.label}
              {active ? <span aria-hidden="true" className="size-1.5 rounded-full bg-forest" /> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/* usePathname suspends on routes whose params are unknown at build time, so
   each list is rendered through a boundary with a neutral fallback. */
function ActiveDesktopLinks() {
  return <DesktopLinks pathname={usePathname()} />;
}

function ActiveMobileLinks({ onNavigate }: { onNavigate: () => void }) {
  return <MobileLinks pathname={usePathname()} onNavigate={onNavigate} />;
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 12);
  });

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-500",
        scrolled ? "border-ink/10 bg-cream/90 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-[4.75rem] items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label="Ana menü" className="hidden min-[1160px]:block">
          <Suspense fallback={<DesktopLinks pathname={null} />}>
            <ActiveDesktopLinks />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={whatsappLink(whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp’tan yazın"
            className="hidden size-11 items-center justify-center rounded-full border border-ink/20 text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-cream sm:inline-flex"
          >
            <WhatsAppIcon className="size-5" />
          </a>
          <Link href="/randevu" className={buttonClasses({ size: "sm", className: "hidden sm:inline-flex" })}>
            Randevu Talebi
          </Link>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Menüyü aç"
                className="inline-flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink/50 min-[1160px]:hidden"
              >
                <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay fixed inset-0 z-50 bg-ink/25" />
              <Dialog.Content
                aria-describedby={undefined}
                className="menu-panel fixed inset-y-0 right-0 z-50 flex w-full max-w-[30rem] flex-col overflow-y-auto overscroll-contain bg-cream"
              >
                <Dialog.Title className="sr-only">Menü</Dialog.Title>
                <div className="flex h-[4.75rem] shrink-0 items-center justify-between px-[1.375rem] md:px-10">
                  <Wordmark onNavigate={close} />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Menüyü kapat"
                      className="inline-flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink/50"
                    >
                      <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Mobil menü" className="px-[1.375rem] pt-4 md:px-10">
                  <Suspense fallback={<MobileLinks pathname={null} onNavigate={close} />}>
                    <ActiveMobileLinks onNavigate={close} />
                  </Suspense>
                </nav>

                <div className="mt-auto space-y-5 px-[1.375rem] pb-[max(2rem,env(safe-area-inset-bottom))] pt-10 md:px-10">
                  <Link href="/randevu" onClick={close} className={buttonClasses({ size: "lg", className: "w-full" })}>
                    Randevu Talebi Oluştur
                  </Link>
                  <a
                    href={whatsappLink(whatsappGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className={buttonClasses({ variant: "outline", size: "lg", className: "w-full" })}
                  >
                    <WhatsAppIcon className="size-5 text-forest" />
                    WhatsApp’tan yazın
                  </a>
                  <p className="text-[0.95rem] leading-relaxed text-ink-soft">
                    <a href={site.phoneHref} className="link-quiet text-ink">
                      {site.phoneDisplay}
                    </a>
                    <br />
                    {site.address.district}, {site.address.city}
                  </p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
