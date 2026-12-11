import stillLife from "@/public/images/zeytin-dali.jpg";

/**
 * Image shown in the arched frames.
 *
 * Until a real portrait is supplied the frames show a still life (an olive
 * branch in a ceramic vase). To use the portrait: add the photograph as
 * public/images/didem-portre.jpg, import it here instead, describe it in
 * `alt` and set `isPortrait` to true. No generated or stock portrait is ever
 * used in its place.
 */
export const heroImage = {
  src: stillLife,
  alt: "",
  isPortrait: false,
};
