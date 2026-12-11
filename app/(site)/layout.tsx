import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { siteGraph } from "@/lib/structured-data";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#icerik"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[60] focus-visible:rounded-full focus-visible:bg-forest focus-visible:px-5 focus-visible:py-3 focus-visible:text-cream"
      >
        Ana içeriğe geç
      </a>
      <ScrollProgress />
      <SiteHeader />
      <main id="icerik" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <WhatsAppFab />
      <JsonLd data={siteGraph()} />
    </>
  );
}
