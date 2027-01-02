import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { RequestBand } from "@/components/request-band";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { videosGraph } from "@/lib/structured-data";
import { formatDate } from "@/lib/utils";
import { videoLength, videos } from "@/lib/videos";

const page = {
  title: "Videolar",
  description: "Didem Üngör Dörtkol’un televizyon programlarında yer aldığı kayıtlar.",
  path: "/video",
};

export const metadata: Metadata = pageMetadata(page);

export default async function VideosPage() {
  const content = await getContent();

  return (
    <>
      <PageIntro
        crumb="Videolar"
        title="Videolar"
        lead="Didem Üngör Dörtkol’un televizyon programlarında yer aldığı kayıtlar. Her kayıt genel bilgi verir; kişisel değerlendirmenin yerini tutmaz."
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell">
          <ul className="border-t border-ink/12">
            {videos.map((video) => (
              <li key={video.id} className="grid gap-x-12 gap-y-4 border-b border-ink/12 py-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
                <h2 className="display-md lg:col-span-6">
                  {video.watchPath ? (
                    <Link href={video.watchPath} className="transition-colors duration-300 hover:text-forest">
                      {video.name}
                    </Link>
                  ) : (
                    video.name
                  )}
                </h2>
                <div className="space-y-3 lg:col-span-5 lg:col-start-8">
                  <p className="text-ink-soft">{video.description}</p>
                  <p className="text-[0.95rem] text-ink-soft">
                    {video.channel}
                    <span aria-hidden="true"> · </span>
                    <time dateTime={video.uploadDate}>{formatDate(video.uploadDate)}</time>
                    <span aria-hidden="true"> · </span>
                    {videoLength(video)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RequestBand />
      <JsonLd data={videosGraph(content, videos)} />
    </>
  );
}
