import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Search engines and AI assistants may read every public page; the admin panel is off limits. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/yonetim"] },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended"],
        allow: "/",
        disallow: ["/yonetim"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
