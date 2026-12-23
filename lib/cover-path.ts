/*
 * Cover picture addresses and shapes. Kept apart from lib/post-cover.tsx so
 * that structured data can name the pictures without loading the image
 * renderer.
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
