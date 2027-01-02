import { Plus } from "lucide-react";
import { getContent } from "@/lib/content";

/** Questions as native disclosure elements: keyboard and screen-reader friendly without script. */
export async function Faq({ items }: { items?: readonly { question: string; answer: string }[] }) {
  const faqs = items ?? (await getContent()).faqs;
  return (
    <div className="border-t border-ink/12">
      {faqs.map((item) => (
        <details key={item.question} className="group border-b border-ink/12">
          <summary className="flex min-h-[4.25rem] cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-[1.45rem] leading-snug transition-colors duration-300 hover:text-forest">
            {item.question}
            <Plus aria-hidden="true" className="size-5 shrink-0 text-sage transition-transform duration-500 ease-gentle group-open:rotate-45" strokeWidth={1.5} />
          </summary>
          <p className="max-w-[40rem] pb-7 text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
