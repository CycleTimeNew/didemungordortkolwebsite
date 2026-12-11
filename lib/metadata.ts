import type { Metadata } from "next";
import { site } from "@/lib/site";

/** The title of the home page, and of any page that does not set its own. */
export const defaultTitle = `${site.name} | ${site.role}, Üsküdar`;

const shareImage = { url: "/og.png", width: 1200, height: 630, alt: `${site.name}, ${site.role}` };

/**
 * What every share card has in common. A page that sets `openGraph` replaces
 * the whole object it inherits, so each page starts again from this.
 */
export const shareCard = { locale: "tr_TR", siteName: site.name, images: [shareImage] };

/**
 * Title, description, canonical address and share card of one page. Without
 * it a page would inherit the home page's share card, address included.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", ...shareCard, title: fullTitle, description, url: path },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage.url] },
  };
}
