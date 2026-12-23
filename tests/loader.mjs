import { readFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

async function existing(candidates) {
  for (const candidate of candidates) {
    try {
      await readFile(candidate);
      return { url: pathToFileURL(candidate).href, shortCircuit: true };
    } catch {
      // Try the next extension.
    }
  }
  return undefined;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const mapped = join(root, specifier.slice(2));
    const found = await existing(extname(mapped) ? [mapped] : [`${mapped}.ts`, `${mapped}.tsx`, `${mapped}.js`, join(mapped, "index.ts")]);
    if (found) return found;
  }
  if ((specifier.startsWith("./") || specifier.startsWith("../")) && !extname(specifier) && context.parentURL) {
    const mapped = join(dirname(fileURLToPath(context.parentURL)), specifier);
    const found = await existing([`${mapped}.ts`, `${mapped}.tsx`, `${mapped}.js`, join(mapped, "index.ts")]);
    if (found) return found;
  }
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (url.endsWith(".jpg") || url.endsWith(".png") || url.endsWith(".jpeg") || url.endsWith(".webp")) {
    return {
      format: "module",
      shortCircuit: true,
      source: "const image = { src: '', width: 1200, height: 800 }; export default image;",
    };
  }
  if (url.includes("/node_modules/server-only/")) {
    return { format: "module", shortCircuit: true, source: "export default {};" };
  }
  return nextLoad(url, context);
}
