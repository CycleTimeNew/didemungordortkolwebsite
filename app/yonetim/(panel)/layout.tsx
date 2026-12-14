import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "@/app/yonetim/actions";
import { BrandMark } from "@/components/brand-mark";

const links = [
  { href: "/yonetim", label: "Randevu talepleri" },
  { href: "/yonetim/yazilar", label: "Blog yazıları" },
  { href: "/yonetim/icerik", label: "Site metinleri" },
];

export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-ink/10 bg-white/70">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
          <p className="flex items-center gap-3 font-display text-[1.5rem] leading-none">
            <BrandMark className="size-9 text-forest" />
            Yönetim
          </p>
          <nav aria-label="Yönetim menüsü">
            <ul className="flex flex-wrap items-center gap-x-6 text-[0.95rem]">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-quiet inline-flex min-h-11 items-center">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/" className="link-quiet inline-flex min-h-11 items-center text-ink-soft">
                  Siteyi aç
                </Link>
              </li>
            </ul>
          </nav>
          <form action={signOut}>
            <button
              type="submit"
              className="h-11 rounded-full border border-ink/25 px-5 text-[0.9rem] font-medium transition-colors duration-300 hover:border-ink/55"
            >
              Çıkış yap
            </button>
          </form>
        </div>
      </header>
      <main className="shell py-10 md:py-14">{children}</main>
    </>
  );
}
