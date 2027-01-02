import type { MetadataRoute } from "next";
import { clinicImages, clinicLeadImage, diplomaImage, portraitImage } from "@/lib/media";
import { categories, postsInCategory } from "@/lib/blog-categories";
import { getPublishedPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

const clinicPictures = [clinicLeadImage, ...clinicImages];

/** Every public page, with the photographs it shows so that they can be found in image search. */
const pages = [
  { path: "", priority: 1, pictures: [portraitImage, ...clinicPictures] },
  { path: "/hakkimda", priority: 0.9, pictures: [portraitImage, diplomaImage] },
  { path: "/uskudar-psikolog", priority: 0.9, pictures: [portraitImage, clinicLeadImage, ...clinicImages] },
  { path: "/calisma-alanlarim", priority: 0.9, pictures: [] },
  { path: "/terapi-yaklasimim", priority: 0.8, pictures: [] },
  { path: "/randevu", priority: 0.8, pictures: [] },
  { path: "/iletisim", priority: 0.7, pictures: [] },
  { path: "/blog", priority: 0.6, pictures: [] },
  { path: "/sozluk", priority: 0.6, pictures: [] },
  { path: "/video", priority: 0.5, pictures: [] },
  { path: "/video/soz-istanbulda-mevsimsel-depresyon", priority: 0.5, pictures: [] },
  { path: "/video/kanal-b-mevsimsel-depresyon", priority: 0.5, pictures: [] },
  { path: "/kvkk", priority: 0.2, pictures: [] },
  { path: "/gorsel-kullanim", priority: 0.1, pictures: [] },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  return [
    ...pages.map((page) => ({
      url: `${siteUrl}${page.path}`,
      changeFrequency: "monthly" as const,
      priority: page.priority,
      ...(page.pictures.length > 0 ? { images: page.pictures.map((picture) => `${siteUrl}${picture.path}`) } : {}),
    })),
    // A category page changes when its newest post does.
    ...categories.map((category) => {
      const newest = postsInCategory(category.slug, posts)[0];
      return {
        url: `${siteUrl}/blog/kategori/${category.slug}`,
        ...(newest ? { lastModified: newest.updated_at } : {}),
        changeFrequency: "weekly" as const,
        priority: 0.5,
      };
    }),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.updated_at,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
