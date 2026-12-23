/** JSON-LD text with "<" escaped so the payload cannot close the script tag. */
export function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
