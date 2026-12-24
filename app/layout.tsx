import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
import { defaultTitle, shareCard } from "@/lib/metadata";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "health",
  openGraph: {
    type: "website",
    ...shareCard,
    title: defaultTitle,
    description: site.description,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: ["/og.png"],
  },
  // Every public page may be indexed, with full-length snippets and large image previews.
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  formatDetection: { telephone: false, address: false, email: false },
  // Search-engine ownership checks. The Google code is also a TXT record on the domain.
  verification: {
    google: "gc3n2h0vlD2Y12tUCt6mWq75wSS_G9apVJAN14cpYzI",
    yandex: "484bd2ca991496cc",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f5ef",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        {/* Animated blocks start transparent; without JavaScript they must simply be visible. */}
        <noscript>
          <style>{"[data-reveal],[data-scroll-fx]{opacity:1!important;transform:none!important;clip-path:none!important}[data-scroll-line]{transform:none!important}[data-scroll-progress]{display:none}[data-pin]{height:auto!important}[data-pin]>div{position:static!important;height:auto!important;padding-block:4.5rem}[data-needs-script]{display:none}"}</style>
        </noscript>
      </head>
      <body className="min-h-dvh overflow-x-clip antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
