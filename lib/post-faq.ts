/*
 * The questions a blog post answers under its "## Sık Sorulan Sorular"
 * heading, read from the post's Markdown so that search engines can be told
 * about them. Each "### " heading in that section is a question and the
 * paragraphs under it, up to the next question, are its answer. The section
 * ends at the next "#" or "##" heading or at a horizontal rule ("---"), which
 * is where the posts put their closing note.
 */

export type FaqItem = { question: string; answer: string };

const sectionHeading = /^##\s+S[ıi]k(?:[çc]a)?\s+Sorulan\s+Sorular\s*:?\s*$/i;
const questionHeading = /^###\s+(.+)$/;
const sectionEnd = /^(?:#{1,2}\s|(?:-\s*){3,}$|(?:\*\s*){3,}$|(?:_\s*){3,}$)/;

/** Markdown reduced to the plain text a reader sees. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/<[^>]+>/g, " ") // HTML tags
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1") // images: keep the alt text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // links: keep the link text
    .replace(/^\s{0,3}(?:>\s?)+/gm, "") // block quotes
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/gm, "") // list markers
    .replace(/^#{1,6}\s+/gm, "") // headings
    .replace(/`+([^`]*)`+/g, "$1") // inline code
    .replace(/(\*\*|__)(.+?)\1/g, "$2") // bold
    .replace(/(^|[^\w*])\*(?!\s)(.+?)\*(?!\w)/g, "$1$2") // italic with *
    .replace(/(^|[^\w])_(?!\s)(.+?)_(?!\w)/g, "$1$2") // italic with _
    .replace(/\\([\\`*_{}[\]()#+\-.!>])/g, "$1") // escaped characters
    .replace(/\s+/g, " ")
    .trim();
}

/** The questions and answers of a post's "Sık Sorulan Sorular" section; empty when it has none. */
export function faqFromMarkdown(markdown: string): FaqItem[] {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => sectionHeading.test(line.trim()));
  if (start === -1) return [];

  const items: { question: string; lines: string[] }[] = [];
  for (const raw of lines.slice(start + 1)) {
    const line = raw.trim();
    if (sectionEnd.test(line)) break;
    const question = questionHeading.exec(line);
    if (question) {
      items.push({ question: question[1], lines: [] });
    } else if (items.length > 0) {
      items[items.length - 1].lines.push(raw);
    }
  }

  return items
    .map((item) => ({ question: plainText(item.question), answer: plainText(item.lines.join("\n")) }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0);
}
