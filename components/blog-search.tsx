"use client";

import { useCallback, useEffect, useId, useRef } from "react";
import { searchable } from "@/lib/search-text";

/*
 * The blog's search box. It searches the titles and summaries of the posts
 * the page already lists (rows marked `data-blog-item`, see
 * components/post-list.tsx) and hides the rows that do not match, so the full
 * list stays in the page's HTML for visitors without JavaScript and for
 * search engines. The words searched for are kept in the address as ?q=,
 * which is what the WebSite node's SearchAction points to; such addresses are
 * kept out of search results by proxy.ts.
 */
export function BlogSearch() {
  const inputId = useId();
  const input = useRef<HTMLInputElement>(null);
  const status = useRef<HTMLParagraphElement>(null);

  // Shows only the rows that contain every word, and keeps the words in the address.
  const apply = useCallback((query: string) => {
    const words = searchable(query).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const row of document.querySelectorAll<HTMLElement>("[data-blog-item]")) {
      const match = words.every((word) => (row.dataset.search ?? "").includes(word));
      row.hidden = !match;
      if (match) count += 1;
    }
    if (status.current) {
      status.current.textContent =
        words.length === 0 ? "" : count === 0 ? "Bu sözcüklerle eşleşen yazı bulunamadı. Başka bir sözcük deneyin." : `${count} yazı bulundu.`;
    }
    const url = new URL(window.location.href);
    if (words.length > 0) url.searchParams.set("q", query.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  // A search that arrives in the address (/blog?q=...) is run once the page is in the browser.
  useEffect(() => {
    const fromAddress = new URLSearchParams(window.location.search).get("q") ?? "";
    if (!fromAddress || !input.current) return;
    input.current.value = fromAddress;
    apply(fromAddress);
  }, [apply]);

  return (
    <div className="mb-8">
      <form action="/blog" method="get" role="search" onSubmit={(event) => event.preventDefault()} className="max-w-[34rem]">
        <label htmlFor={inputId} className="text-[0.92rem] font-medium">
          Yazılarda ara
        </label>
        <input
          ref={input}
          id={inputId}
          type="search"
          name="q"
          onChange={(event) => apply(event.target.value)}
          placeholder="Örneğin: kaygı, panik atak, ilişki"
          autoComplete="off"
          enterKeyHint="search"
          className="mt-2 w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/70"
        />
      </form>
      <p ref={status} aria-live="polite" className="mt-3 min-h-6 text-[0.92rem] text-ink-soft" />
    </div>
  );
}
