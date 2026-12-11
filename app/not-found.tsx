import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buttonClasses } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="shell flex min-h-[80dvh] flex-col justify-center pb-24 pt-[calc(4.75rem+4rem)]">
        <h1 className="display-xl max-w-[16ch]">Aradığınız sayfa bulunamadı.</h1>
        <p className="lead mt-6 max-w-[32rem]">Adres değişmiş ya da sayfa kaldırılmış olabilir. Ana sayfadan devam edebilirsiniz.</p>
        <div className="mt-9 flex flex-wrap gap-3.5">
          <Link href="/" className={buttonClasses({ size: "lg" })}>
            Ana sayfaya dönün
          </Link>
          <Link href="/iletisim" className={buttonClasses({ variant: "outline", size: "lg" })}>
            İletişim
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
