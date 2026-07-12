import SectionHeader from "@/components/ui/SectionHeader";
import { about } from "@/lib/data";
import { sections } from "@/lib/sections";

const eyebrow = sections.find((s) => s.id === "about")!.eyebrow;

export default function About() {
  return (
    <section id="about" data-section-id="about" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeader eyebrow={eyebrow} />

      <div className="max-w-[555px] space-y-5">
        {about.paragraphs.map((paragraph, i) => (
          <p
            key={i}
            className="text-[15px] sm:text-base leading-[1.6] text-ink dark:text-mist"
          >
            {paragraph.parts.map((part, j) => {
              if (part.bold) {
                return (
                  <strong key={j} className="font-semibold">
                    {part.text}
                  </strong>
                );
              }
              if (part.italic) {
                return (
                  <em
                    key={j}
                    className="font-accent italic text-signal dark:text-signal-light"
                  >
                    {part.text}
                  </em>
                );
              }
              return <span key={j}>{part.text}</span>;
            })}
          </p>
        ))}
      </div>
    </section>
  );
}
