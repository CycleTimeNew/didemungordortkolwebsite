import { plainText } from "@/lib/post-faq";
import { searchable } from "@/lib/search-text";
import { siteUrl } from "@/lib/site";

/*
 * Facts a blog post already shows, read from its Markdown so that JSON-LD can
 * repeat them. Nothing here invents a topic, a source or a service: a field
 * is filled only when the post's own title, headings, links or sentences
 * support it.
 */

export type MarkdownLink = { href: string; text: string };

const markdownLink = /\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const bareUrl = /(?<!\()https?:\/\/[^\s)>\]]+/g;

/** Markdown links and bare URLs, in the order they appear. */
export function linksInMarkdown(markdown: string): MarkdownLink[] {
  const found: { index: number; href: string; text: string }[] = [];
  for (const match of markdown.matchAll(markdownLink)) {
    found.push({ index: match.index ?? 0, href: match[2], text: plainText(match[1]) });
  }
  for (const match of markdown.matchAll(bareUrl)) {
    const href = match[0].replace(/[.,;:]+$/, "");
    if (found.some((link) => link.href === href)) continue;
    found.push({ index: match.index ?? 0, href, text: href });
  }
  return found.sort((a, b) => a.index - b.index).map(({ href, text }) => ({ href, text }));
}

function siteHost() {
  try {
    return new URL(siteUrl).host;
  } catch {
    return "klinikpsikologdidemungor.com";
  }
}

function resolveHref(href: string): string | undefined {
  if (href.startsWith("/") && !href.startsWith("//")) return `${siteUrl}${href}`;
  try {
    const url = new URL(href);
    if (url.protocol === "http:" || url.protocol === "https:") return url.href;
  } catch {
    return undefined;
  }
  return undefined;
}

function isInternal(href: string) {
  const resolved = resolveHref(href);
  if (!resolved) return href.startsWith("/");
  try {
    return new URL(resolved).host === siteHost();
  } catch {
    return false;
  }
}

/** External pages the post links to, unique by address. */
export function externalCitations(markdown: string): MarkdownLink[] {
  const seen = new Set<string>();
  const citations: MarkdownLink[] = [];
  for (const link of linksInMarkdown(markdown)) {
    const href = resolveHref(link.href);
    if (!href || isInternal(link.href) || seen.has(href)) continue;
    seen.add(href);
    citations.push({ href, text: link.text || href });
  }
  return citations;
}

/** Other pages on this site that the post links to. */
export function internalLinks(markdown: string, currentPath: string): MarkdownLink[] {
  const seen = new Set<string>();
  const links: MarkdownLink[] = [];
  for (const link of linksInMarkdown(markdown)) {
    const href = resolveHref(link.href);
    if (!href || !isInternal(link.href) || seen.has(href)) continue;
    const path = new URL(href).pathname.replace(/\/$/, "") || "/";
    if (path === currentPath) continue;
    seen.add(href);
    links.push({ href, text: link.text || href });
  }
  return links;
}

/** Internal links that point at another blog post. */
export function internalPostLinks(markdown: string, currentPath: string): MarkdownLink[] {
  return internalLinks(markdown, currentPath).filter((link) => {
    const path = new URL(link.href).pathname;
    return /^\/blog\/(?!kategori\/)[^/]+$/.test(path);
  });
}

/** The opening paragraph a reader sees, used as the article abstract. */
export function postAbstract(markdown: string): string | undefined {
  for (const block of markdown.split(/\n\s*\n/)) {
    const line = block.trim();
    if (!line || /^#{1,6}\s/.test(line) || /^[-*_]{3,}$/.test(line)) continue;
    const text = plainText(line);
    if (text.length >= 40) return text;
  }
  return undefined;
}

/** Whole minutes to read the post, at about 200 words a minute. */
export function readingMinutes(markdown: string): number {
  const words = plainText(markdown).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200) || 1);
}

export function timeRequired(markdown: string): string {
  return `PT${readingMinutes(markdown)}M`;
}

/*
 * The post says that she herself holds online sessions. A general article
 * about online therapy, or a sentence about other clinicians, is not enough:
 * the same sentence must name an online meeting and a first-person verb.
 */
const onlineSession =
  /online|çevrimiçi|çevrim içi/i;
const sessionWord = /görüşme|terapi|seans/i;
const firstPerson = /\b(yapıyorum|yürütüyorum|görüşüyorum|sunuyorum)\b/i;

export function onlineSessionSentence(markdown: string): string | undefined {
  const lines = markdown.split(/\r?\n/).map((line) => plainText(line)).filter(Boolean);
  for (const line of lines) {
    const sentences = line.split(/(?<=[.!?])\s+/);
    const match = sentences.find((sentence) => onlineSession.test(sentence) && sessionWord.test(sentence) && firstPerson.test(sentence));
    if (match) return match;
  }
  return undefined;
}

export function statesOnlineSessions(markdown: string): boolean {
  return Boolean(onlineSessionSentence(markdown));
}

/*
 * A medical condition is named only when the title is clearly about that
 * condition. A word that merely appears in a heading or the body is not
 * enough, and everyday topics such as özdeğer are left as ordinary subjects.
 */
const conditions: { name: string; test: (title: string) => boolean }[] = [
  { name: "Mevsimsel depresyon", test: (title) => title.includes("mevsimsel depresyon") || title.includes("sonbahar depresyon") },
  { name: "Depresyon", test: (title) => /\bdepresyon/.test(title) && !title.includes("mevsimsel") && !title.includes("sonbahar") },
  { name: "Bipolar bozukluk", test: (title) => title.includes("bipolar") },
  { name: "Obsesif kompulsif bozukluk", test: (title) => title.includes("obsesif kompulsif") || /\bokb\b/.test(title) },
  { name: "DEHB", test: (title) => /\bdehb\b/.test(title) || title.includes("dikkat eksikligi") },
  { name: "Panik atak", test: (title) => title.includes("panik atak") },
  { name: "Kaygı bozuklukları", test: (title) => title.includes("kaygi bozukluk") },
  { name: "Yaygın anksiyete bozukluğu", test: (title) => title.includes("yaygin anksiyete") },
  { name: "Sosyal anksiyete", test: (title) => title.includes("sosyal anksiyete") },
  { name: "Agorafobi", test: (title) => title.includes("agorafobi") },
  { name: "Klostrofobi", test: (title) => title.includes("klostrofobi") },
  { name: "Özgül fobi", test: (title) => title.includes("ozgul fobi") || title.includes("fobi cesit") },
  { name: "Travma sonrası stres bozukluğu", test: (title) => title.includes("travma sonrasi stres") || /\btssb\b/.test(title) },
  { name: "Borderline kişilik bozukluğu", test: (title) => title.includes("borderline") },
  { name: "Bağımlılık", test: (title) => title.includes("bagimlilik") && (title.includes("nedir") || title.includes("belirti") || /^bagimlilik\b/.test(title) || title.includes("madde bagimlil") || title.includes("alkol")) },
];

/** Conditions the title is clearly about; empty when the title is not about a diagnosis. */
export function conditionsInTitle(title: string): string[] {
  const words = searchable(title);
  return conditions.filter((condition) => condition.test(words)).map((condition) => condition.name);
}

/** Section headings the reader sees, without the FAQ label itself. */
export function postHeadings(markdown: string): string[] {
  return markdown
    .split(/\r?\n/)
    .map((line) => /^##\s+(.+)$/.exec(line.trim())?.[1])
    .filter((heading): heading is string => Boolean(heading))
    .map((heading) => plainText(heading))
    .filter((heading) => heading.length > 0 && !/^s[ıi]k(?:[çc]a)?\s+sorulan\s+sorular/i.test(heading));
}
