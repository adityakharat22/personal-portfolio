import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";
import { experience } from "@/lib/data";
import { sections } from "@/lib/sections";

const eyebrow = sections.find((s) => s.id === "experience")!.eyebrow;

export default function Experience() {
  return (
    <section
      id="experience"
      data-section-id="experience"
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <SectionHeader eyebrow={eyebrow} />

      <ol className="space-y-3">
        {experience.map((item) => (
          <li key={item.id} className="group/row -mx-4 sm:-mx-5">
            <div className="grid gap-2 rounded-xl px-4 py-5 transition-colors duration-200 sm:grid-cols-[110px_1fr] sm:gap-8 sm:px-5 group-hover/row:bg-ink/[0.03] dark:group-hover/row:bg-mist/[0.05]">
              <p className="font-mono text-xs text-ink-faint dark:text-mist-faint pt-1">
                {item.period}
              </p>

              <div>
                <h3 className="text-base sm:text-lg font-semibold text-ink dark:text-mist">
                  {item.title}{" "}
                  {item.organizationUrl && (
                    <a
                      href={item.organizationUrl}
                      className="group/link inline-flex items-center gap-1 text-signal/80 dark:text-signal-light/80 font-medium transition-colors duration-200 group-hover/row:text-signal dark:group-hover/row:text-signal-light"
                    >
                      @ {item.organization}
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  )}
                </h3>

                <p className="mt-2 max-w-[555px] text-sm leading-[1.6] text-ink-muted dark:text-mist-muted">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="group-hover/row:border-signal group-hover/row:bg-signal group-hover/row:text-white dark:group-hover/row:border-signal-light dark:group-hover/row:bg-signal-light dark:group-hover/row:text-night"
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

      <a
         href="/resume_aditya.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="link-underline mt-10 inline-flex items-center gap-1.5 text-sm font-medium"
      >
        view full CV (PDF)
        <ArrowUpRight size={14} />
      </a>
    </section>
  );
}
