import { serializeJsonLd } from "@/lib/serialize-json-ld";

export { serializeJsonLd };

/** Renders structured data. "<" is escaped so the payload cannot close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
