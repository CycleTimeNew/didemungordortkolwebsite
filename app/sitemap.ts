import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

const pages = [
  { path: "", priority: 1 },
  { path: "/hakkimda", priority: 0.9 },
  { path: "/calisma-alanlarim", priority: 0.9 },
  { path: "/terapi-yaklasimim", priority: 0.8 },
  { path: "/randevu", priority: 0.8 },
  { path: "/iletisim", priority: 0.7 },
  { path: "/blog", priority: 0.6 },
  { path: "/kvkk", priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  return [
    ...pages.map((page) => ({ url: `${siteUrl}${page.path}`, changeFrequency: "monthly" as const, priority: page.priority })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.updated_at,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
