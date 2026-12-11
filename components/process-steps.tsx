import { ScrollLine } from "@/components/motion/scroll-line";
import { processSteps } from "@/lib/site";

/** The four stages of working together. Numbered because the order is real. */
export function ProcessSteps() {
  return (
    <ScrollLine>
      <ol className="space-y-12">
        {processSteps.map((step, index) => (
          <li key={step.title} className="relative pl-14">
            <span
              aria-hidden="true"
              className="absolute left-0 top-[0.2rem] flex size-[1.4375rem] items-center justify-center rounded-full border border-forest bg-cream text-[0.72rem] font-semibold tabular-nums text-forest"
            >
              {index + 1}
            </span>
            <h3 className="display-sm">{step.title}</h3>
            <p className="mt-2.5 max-w-[34rem] text-ink-soft">{step.text}</p>
          </li>
        ))}
      </ol>
    </ScrollLine>
  );
}
