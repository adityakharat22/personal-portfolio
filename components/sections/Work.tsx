import { ChevronDown } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";
import { work } from "@/lib/data";
import { sections } from "@/lib/sections";

const eyebrow = sections.find((s) => s.id === "work")!.eyebrow;

export default function Work() {
  return (
    <section id="work" data-section-id="work" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeader eyebrow={eyebrow} />

      <p className="max-w-[555px] text-sm leading-[1.6] text-ink-muted dark:text-mist-muted mb-10">
        A selection of systems I designed, built, or optimized across my
        recent roles.
      </p>

      <ol className="divide-y divide-ink/[0.06] dark:divide-night-border">
        {work.map((item) => (
          <li key={item.id} className="group -mx-4 sm:-mx-5">
            <div className="rounded-xl px-4 py-6 sm:px-5 transition-colors duration-200 group-hover:bg-ink/[0.03] dark:group-hover:bg-mist/[0.05]">
              <div className="grid gap-2 sm:grid-cols-[90px_1fr_auto] sm:items-start sm:gap-6">
                <p className="font-mono text-xs text-ink-faint dark:text-mist-faint pt-1">
                  {item.year}
                  <br />
                  {item.code}
                </p>
                <h3 className="text-base sm:text-lg font-semibold text-ink dark:text-mist">
                  {item.title}
                </h3>
                <ChevronDown
                  size={16}
                  aria-hidden
                  className="mt-1 shrink-0 text-ink-faint dark:text-mist-faint"
                />
              </div>

              <div className="mt-3 sm:pl-[calc(90px+1.5rem)]">
                <p className="max-w-[555px] text-sm leading-[1.6] text-ink-muted dark:text-mist-muted">
                  {item.description}
                </p>

                <p className="mt-3 text-sm">
                  <span className="text-ink-muted dark:text-mist-muted">
                    {item.metricLabel}:{" "}
                  </span>
                  <span className="font-mono font-medium text-signal dark:text-signal-light">
                    {item.metricValue}
                  </span>
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="group-hover:border-signal group-hover:bg-signal group-hover:text-white dark:group-hover:border-signal-light dark:group-hover:bg-signal-light dark:group-hover:text-night"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
