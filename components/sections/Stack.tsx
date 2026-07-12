import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";
import { stack } from "@/lib/data";
import { sections } from "@/lib/sections";
import clsx from "clsx";

const eyebrow = sections.find((s) => s.id === "stack")!.eyebrow;

export default function Stack() {
  return (
    <section id="stack" data-section-id="stack" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeader eyebrow={eyebrow} />

      <p className="max-w-[555px] text-sm leading-[1.6] text-ink-muted dark:text-mist-muted mb-4">
        What I operate in production, seen as layers — from the user request
        down to the metal.
      </p>

      <p className="mb-6 font-mono text-xs text-ink-muted dark:text-mist-muted">
        request ↓
      </p>

      <div className="space-y-3">
        {stack.map((layer) => (
          <div
            key={layer.id}
            className={clsx(
              "rounded-lg border-l-2 bg-ink/[0.02] dark:bg-mist/[0.03] p-5 sm:p-6 transition-colors duration-300 hover:bg-ink/[0.04] dark:hover:bg-mist/[0.06]",
              layer.isCrossCutting
                ? "border-dashed border-signal/50 dark:border-signal-light/50"
                : "border-signal/30 dark:border-signal-light/30 hover:border-signal dark:hover:border-signal-light"
            )}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-signal dark:text-signal-light">
                    {layer.index}
                  </span>
                  <span className="font-semibold text-ink dark:text-mist">
                    {layer.name}
                  </span>
                </p>
                <p className="mt-1 font-mono text-xs italic text-ink-muted dark:text-mist-muted">
                  {layer.verb}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {layer.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
