/**
 * Videos of Didem Hanım that may be shown on the site. A post shows one when a
 * paragraph holds nothing but a link to its YouTube page; the player and the
 * VideoObject markup both come from the facts here, so only listed videos are
 * embedded. Facts are copied from each video's YouTube page.
 */
export type Video = {
  id: string;
  name: string;
  description: string;
  channel: string;
  uploadDate: string;
  /** ISO 8601 duration. */
  duration: string;
  /** The page on this site that is about this video alone, if it has one. */
  watchPath?: string;
};

export const videos: Video[] = [
  {
    id: "K-b7l_TfZEc",
    name: "Mevsimsel Depresyon, Kanal B",
    description: "Kanal B haberinde Klinik Psikolog Didem Üngör Dörtkol, mevsim geçişlerinde artan depresyonu anlatıyor.",
    channel: "Fatih Selim Dörtkol",
    uploadDate: "2017-10-16T19:07:17Z",
    duration: "PT1M59S",
    watchPath: "/video/kanal-b-mevsimsel-depresyon",
  },
  {
    id: "A_SX1ROaz8U",
    name: "Söz İstanbul'da: Didem Üngör Dörtkol ile mevsimsel depresyon",
    description:
      "Söz İstanbul'da programında Klinik Psikolog Didem Üngör Dörtkol; mevsimsel depresyonu, depresyonun belirtilerini, tanı yöntemlerini ve tedavi sürecini anlatıyor.",
    channel: "Söz İstanbulda Sağlık",
    uploadDate: "2017-09-29T14:00:41Z",
    duration: "PT26M5S",
    watchPath: "/video/soz-istanbulda-mevsimsel-depresyon",
  },
];

const watchUrl = /^https:\/\/(?:www\.)?youtube\.com\/watch\?v=([\w-]{11})$|^https:\/\/youtu\.be\/([\w-]{11})$/;

/** The listed video a link points to, if any. */
export function videoForUrl(href: string | undefined): Video | undefined {
  const match = href ? watchUrl.exec(href) : null;
  const id = match?.[1] ?? match?.[2];
  return id ? videos.find((video) => video.id === id) : undefined;
}

/** Listed videos linked from a post's markdown, in order, each once. */
export function videosIn(markdown: string): Video[] {
  const found: Video[] = [];
  for (const [, href] of markdown.matchAll(/\]\((https:[^)\s]+)\)/g)) {
    const video = videoForUrl(href);
    if (video && !found.includes(video)) found.push(video);
  }
  return found;
}

/** "PT26M5S" -> "26:05". */
export function videoLength(video: Video): string {
  const minutes = video.duration.match(/(\d+)M/)?.[1] ?? "0";
  const seconds = (video.duration.match(/(\d+)S/)?.[1] ?? "0").padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export const videoPage = (video: Video) => `https://www.youtube.com/watch?v=${video.id}`;
export const videoEmbed = (video: Video) => `https://www.youtube-nocookie.com/embed/${video.id}`;
export const videoThumbnail = (video: Video) => `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
