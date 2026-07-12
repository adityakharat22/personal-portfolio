"use client";

import clsx from "clsx";
import { sections } from "@/lib/sections";
import { useActiveSection } from "@/context/ActiveSectionContext";

interface Point {
  x: number;
  y: number;
}

const ROOT: Point = { x: 150, y: 26 };

const positions: Record<string, Point> = {
  about: { x: 55, y: 104 },
  experience: { x: 150, y: 104 },
  work: { x: 245, y: 104 },
  stack: { x: 150, y: 178 },
  assistant: { x: 245, y: 178 },
};

const edges: { from: string; to: string; fromPoint: Point; toPoint: Point }[] =
  [
    { from: "root", to: "about", fromPoint: ROOT, toPoint: positions.about },
    {
      from: "root",
      to: "experience",
      fromPoint: ROOT,
      toPoint: positions.experience,
    },
    { from: "root", to: "work", fromPoint: ROOT, toPoint: positions.work },
    {
      from: "experience",
      to: "stack",
      fromPoint: positions.experience,
      toPoint: positions.stack,
    },
    {
      from: "work",
      to: "assistant",
      fromPoint: positions.work,
      toPoint: positions.assistant,
    },
  ];

function activeChain(activeId: string): Set<string> {
  const section = sections.find((s) => s.id === activeId);
  if (!section) return new Set(["about"]);
  const chain = new Set<string>([section.id]);
  if (section.parentId) chain.add(section.parentId);
  return chain;
}

export default function NodeGraphNav() {
  const activeId = useActiveSection();
  const chain = activeChain(activeId);

  function isEdgeActive(from: string, to: string) {
    if (from === "root") return chain.has(to);
    return chain.has(from) && chain.has(to);
  }

  function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="relative mx-auto w-[260px] max-w-full select-none">
      <svg
        viewBox="0 0 300 210"
        className="w-full text-ink/30 dark:text-mist/20"
        aria-hidden
      >
        {edges.map((edge) => (
          <line
            key={`${edge.from}-${edge.to}`}
            x1={edge.fromPoint.x}
            y1={edge.fromPoint.y}
            x2={edge.toPoint.x}
            y2={edge.toPoint.y}
            className={clsx(
              "node-line",
              isEdgeActive(edge.from, edge.to) &&
                "active text-signal dark:text-signal-light"
            )}
            strokeWidth={1.5}
          />
        ))}
      </svg>

      {/* Root node */}
      <button
        onClick={() => jump("about")}
        aria-label="Jump to top"
        style={{ left: `${(ROOT.x / 300) * 100}%`, top: ROOT.y - 18 }}
        className="absolute -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-signal dark:border-signal-light bg-paper dark:bg-night font-mono text-[11px] font-semibold text-ink dark:text-mist shadow-sm"
      >
        AR
      </button>

      {sections.map((section) => {
        const pos = positions[section.id];
        const isActive = activeId === section.id;
        return (
          <div
            key={section.id}
            style={{ left: `${(pos.x / 300) * 100}%`, top: pos.y - 18 }}
            className="absolute -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <button
              onClick={() => jump(section.id)}
              aria-label={`Jump to ${section.label}`}
              aria-current={isActive}
              className={clsx(
                "h-3.5 w-3.5 rounded-full border transition-colors duration-300",
                isActive
                  ? "bg-signal border-signal dark:bg-signal-light dark:border-signal-light"
                  : "bg-paper dark:bg-night border-ink/25 dark:border-mist/25"
              )}
            />
            <button
              onClick={() => jump(section.id)}
              className={clsx(
                "font-mono text-[10.5px] tracking-tight whitespace-nowrap transition-colors duration-300",
                isActive
                  ? "text-signal dark:text-signal-light"
                  : "text-ink-muted dark:text-mist-muted hover:text-signal dark:hover:text-signal-light"
              )}
            >
              {section.index} · {section.label}
            </button>
          </div>
        );
      })}
    </div>
  );
}
