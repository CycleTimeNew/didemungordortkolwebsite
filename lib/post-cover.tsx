import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { psiPath } from "@/components/brand-mark";
import { site } from "@/lib/site";

/*
 * The cover picture of a blog post: its title on the site's cream paper,
 * with the psi mark and Didem Üngör Dörtkol's name. Search engines are given
 * it in three shapes (Google asks for 16:9, 4:3 and 1:1), and the 16:9 one is
 * the post's share card.
 */

export const coverShapes = {
  "16x9": { width: 1200, height: 675 },
  "4x3": { width: 1200, height: 900 },
  "1x1": { width: 1200, height: 1200 },
} as const;

export type CoverShape = keyof typeof coverShapes;

export const isCoverShape = (value: string): value is CoverShape => value in coverShapes;

/** The address of a post's cover, relative to the site. */
export const coverPath = (slug: string, shape: CoverShape) => `/blog/${slug}/kapak/${shape}`;

const fontFile = (name: string) => readFile(join(process.cwd(), "assets/fonts", name));

// Complete faces (Latin Extended included), so ğ, ş, ı and İ are drawn in the same face.
const fonts = Promise.all([fontFile("CormorantGaramond-SemiBold.ttf"), fontFile("Manrope-Medium.ttf")]).then(([display, sans]) => [
  { name: "Cormorant", data: display, weight: 600 as const, style: "normal" as const },
  { name: "Manrope", data: sans, weight: 500 as const, style: "normal" as const },
]);

const colors = { cream: "#f8f5ef", forest: "#35483e", ink: "#292b29", inkSoft: "#555b54", sand: "#ded2c3" };

/** Shorter titles are set larger; the 1:1 and 4:3 shapes have room for more lines. */
function titleSize(title: string, shape: CoverShape) {
  const base = shape === "16x9" ? 84 : 96;
  if (title.length > 70) return base - 28;
  if (title.length > 45) return base - 14;
  return base;
}

export async function renderCover(title: string, shape: CoverShape) {
  const { width, height } = coverShapes[shape];
  const pad = shape === "16x9" ? 80 : 96;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: pad,
          background: colors.cream,
          color: colors.ink,
          fontFamily: "Manrope",
        }}
      >
        <svg width="88" height="88" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48.5" fill="none" stroke={colors.forest} strokeOpacity="0.45" strokeWidth="1.5" />
          <path d={psiPath} fill={colors.forest} transform="translate(50 50.5) scale(0.0835) translate(-392.5 325)" />
        </svg>
        <div
          style={{
            display: "flex",
            fontFamily: "Cormorant",
            fontSize: titleSize(title, shape),
            lineHeight: 1.08,
            color: colors.forest,
            maxWidth: shape === "16x9" ? 980 : 1000,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", borderTop: `2px solid ${colors.sand}`, paddingTop: 28 }}>
          <div style={{ display: "flex", fontSize: 30, color: colors.ink }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 24, color: colors.inkSoft, marginTop: 6 }}>{site.role}</div>
        </div>
      </div>
    ),
    {
      width,
      height,
      fonts: await fonts,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    },
  );
}
