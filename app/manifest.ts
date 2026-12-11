import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | ${site.role}`,
    short_name: "Didem Dörtkol",
    description: site.description,
    lang: "tr",
    start_url: "/",
    display: "browser",
    background_color: "#f8f5ef",
    theme_color: "#35483e",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
