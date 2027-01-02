import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { WatchArticle } from "@/components/watch-article";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { watchPageGraph } from "@/lib/structured-data";
import { videos } from "@/lib/videos";

const path = "/video/soz-istanbulda-mevsimsel-depresyon";
const video = videos.find((item) => item.watchPath === path)!;
const post = { name: "Mevsimsel Depresyon", path: "/blog/mevsimsel-depresyon" };
const crumb = "Söz İstanbul’da programı";

const page = {
  title: "Mevsimsel Depresyon Videosu, Söz İstanbul’da",
  description:
    "Didem Üngör Dörtkol, Söz İstanbul’da programının 29 Eylül 2017 tarihli kaydında mevsimsel depresyonu, belirtilerini, tanı yöntemlerini ve tedavi sürecini anlatıyor.",
  path,
};

export const metadata: Metadata = pageMetadata(page);

export default async function WatchPage() {
  const content = await getContent();

  return (
    <>
      <WatchArticle
        video={video}
        heading={crumb}
        lead="Didem Üngör Dörtkol, Söz İstanbul’da programında mevsimsel depresyonu, depresyonun belirtilerini, tanı yöntemlerini ve tedavi sürecini anlatıyor."
        note="Bu kayıt 2017 yılına aittir ve genel bilgi verir; kişisel değerlendirmenin yerini tutmaz."
        trail={[{ name: "Videolar", path: "/video" }, post]}
        related={post}
      />
      <JsonLd
        data={watchPageGraph(content, {
          ...page,
          trail: [{ name: "Videolar", path: "/video" }, post, { name: crumb, path }],
          video,
        })}
      />
    </>
  );
}
