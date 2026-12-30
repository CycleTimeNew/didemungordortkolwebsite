"use client";

import { Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { videoLength, type Video } from "@/lib/videos";

/**
 * A YouTube video inside a post. Like the map, the player is not requested
 * until the visitor asks for it, so the page makes no connection to Google
 * before that. Without script the player box is hidden (see the root layout)
 * and the link to YouTube below it stays.
 */
export function VideoEmbed({ video, embedUrl, pageUrl }: { video: Video; embedUrl: string; pageUrl: string }) {
  const [shown, setShown] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (shown) frame.current?.focus();
  }, [shown]);

  return (
    <figure className="my-10">
      <div data-needs-script="" className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-sand-soft">
        {shown ? (
          <iframe
            ref={frame}
            title={video.name}
            src={`${embedUrl}?autoplay=1&rel=0`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span aria-hidden="true" className="pebble pointer-events-none absolute -right-16 -top-20 aspect-[5/6] w-[15rem] bg-sand/70" />
            <p className="relative max-w-[30ch] font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-tight">{video.name}</p>
            <p className="relative mt-1.5 text-[0.9rem] text-ink-soft">
              {video.channel}, {videoLength(video)}
            </p>
            <button type="button" onClick={() => setShown(true)} className={buttonClasses({ size: "lg", className: "relative mt-6" })}>
              <Play aria-hidden="true" className="size-4" strokeWidth={1.75} />
              Videoyu oynat
            </button>
            <p className="relative mt-4 max-w-[26rem] text-[0.8rem] leading-relaxed text-ink-soft">
              Video YouTube tarafından sunulur. Oynattığınızda tarayıcınız YouTube’a bağlanır.
            </p>
          </div>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.9rem] text-ink-soft">
        {video.watchPath ? (
          <Link href={video.watchPath} className="link-quiet">
            Videonun sayfasını açın
          </Link>
        ) : null}
        <a href={pageUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
          YouTube’da izleyin
        </a>
      </figcaption>
    </figure>
  );
}
