import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { RequestBand } from "@/components/request-band";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { watchPageGraph } from "@/lib/structured-data";
import { formatDate } from "@/lib/utils";
import { videoEmbed, videoLength, videoPage, videos } from "@/lib/videos";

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

/*
 * The page of one video, so that search engines can index it as a video page:
 * the player is the main content, directly under the title and in the first
 * HTML. Unlike the players in posts, it therefore connects to YouTube as soon
 * as the page opens; the privacy page (/kvkk) says so.
 */
export default async function WatchPage() {
  const content = await getContent();

  return (
    <>
      <article className="shell pb-[clamp(4rem,9vw,7rem)] pt-[calc(4.75rem+clamp(1.5rem,4vw,3rem))]">
        <nav aria-label="Sayfa konumu" className="mb-4">
          <ol className="flex flex-wrap items-center gap-x-2 text-[0.85rem] leading-5 text-ink-soft">
            {[{ name: "Ana Sayfa", path: "/" }, { name: "Blog", path: "/blog" }, post].map((item) => (
              <li key={item.path} className="flex gap-x-2">
                <Link href={item.path} className="link-quiet">
                  {item.name}
                </Link>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <h1 className="display-lg max-w-[26ch]">{video.name}</h1>
        <div className="relative mt-6 aspect-video w-full max-w-[64rem] overflow-hidden rounded-[1rem] bg-sand-soft sm:rounded-[1.5rem]">
          <iframe
            title={video.name}
            src={`${videoEmbed(video)}?playsinline=1&rel=0`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        </div>
        <p className="mt-3 max-w-[64rem] text-[0.85rem] leading-relaxed text-ink-soft">
          Video YouTube tarafından sunulur; bu sayfa açıldığında tarayıcınız YouTube’a bağlanır.{" "}
          <Link href="/kvkk" className="link-quiet">
            Gizlilik ve KVKK metni
          </Link>
        </p>

        <div className="prose-site mt-10">
          <p>
            Didem Üngör Dörtkol, Söz İstanbul’da programında mevsimsel depresyonu, depresyonun belirtilerini, tanı yöntemlerini ve tedavi
            sürecini anlatıyor.
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt className="text-ink-soft">Yayın tarihi</dt>
            <dd>
              <time dateTime={video.uploadDate}>{formatDate(video.uploadDate)}</time>
            </dd>
            <dt className="text-ink-soft">Kanal</dt>
            <dd>
              {video.channel} (
              <a href={videoPage(video)} target="_blank" rel="noopener noreferrer">
                YouTube’da izleyin
              </a>
              )
            </dd>
            <dt className="text-ink-soft">Süre</dt>
            <dd>{videoLength(video)}</dd>
          </dl>
          <p>
            Bu kayıt 2017 yılına aittir ve genel bilgi verir; kişisel değerlendirmenin yerini tutmaz.
          </p>
          <p>
            Konuyla ilgili yazı: <Link href={post.path}>{post.name}</Link>
          </p>
        </div>
      </article>
      <JsonLd data={watchPageGraph(content, { ...page, trail: [{ name: "Blog", path: "/blog" }, post, { name: crumb, path }], video })} />
      <RequestBand />
    </>
  );
}
