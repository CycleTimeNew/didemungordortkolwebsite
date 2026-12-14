"use client";

import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Address = { street: string; building: string; district: string; city: string };

/**
 * The map on the contact page. Google serves it, so it is not requested until
 * the visitor asks for it: before that, the page makes no connection to
 * Google. Without script the block is hidden (see the root layout) and the
 * direction links beside the address do the job.
 */
export function MapEmbed({ src, address, className }: { src: string; address: Address; className?: string }) {
  const [shown, setShown] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // The button that was pressed is gone once the map is in; hand focus to the map.
  useEffect(() => {
    if (shown) frame.current?.focus();
  }, [shown]);

  return (
    <section
      aria-label="Harita"
      data-needs-script=""
      className={cn("relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand-soft sm:aspect-[16/9] lg:aspect-[21/9]", className)}
    >
      {shown ? (
        <iframe
          ref={frame}
          title="Kliniğin haritadaki konumu (Google Maps)"
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <>
          <span aria-hidden="true" className="pebble pointer-events-none absolute -right-16 -top-20 aspect-[5/6] w-[19rem] bg-sand/70" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 hidden aspect-square w-[21rem] rounded-full border border-sage/50 sm:block" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <MapPin aria-hidden="true" className="size-7 text-forest" strokeWidth={1.5} />
            <p className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">{address.street}</p>
            <p className="mt-1.5 text-ink-soft">
              {address.building}
              <span className="hidden sm:inline">, </span>
              <br className="sm:hidden" />
              {address.district} / {address.city}
            </p>
            <button type="button" onClick={() => setShown(true)} className={buttonClasses({ size: "lg", className: "mt-7" })}>
              Haritayı göster
            </button>
            <p className="mt-5 max-w-[24rem] text-[0.85rem] leading-relaxed text-ink-soft">
              Harita Google tarafından sunulur. Gösterdiğinizde tarayıcınız Google’a bağlanır.
            </p>
          </div>
        </>
      )}
    </section>
  );
}
