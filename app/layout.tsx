import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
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

const defaultTitle = `${site.name} | ${site.role}, Üsküdar`;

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
    locale: "tr_TR",
    siteName: `${site.name} | ${site.role}`,
    title: defaultTitle,
    description: site.description,
    url: siteUrl,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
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
