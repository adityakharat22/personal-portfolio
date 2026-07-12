"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, CornerDownLeft, X } from "lucide-react";
import { sections } from "@/lib/sections";

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!mounted || !open) return null;

  const filtered = sections.filter((s) =>
    `${s.label} ${s.eyebrow}`.toLowerCase().includes(query.toLowerCase())
  );

  function jump(id: string) {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-28 px-4 bg-night/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-xl border border-night-border bg-night text-mist shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2.5 border-b border-night-border px-4 py-3">
          <span className="font-mono text-signal-light text-sm">/</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section..."
            className="flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-mist-muted"
          />
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-mist-muted hover:text-mist"
          >
            <X size={15} />
          </button>
        </div>

        <ul className="max-h-72 overflow-y-auto py-2">
          {filtered.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => jump(section.id)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-sm hover:bg-mist/[0.06] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-signal-light">
                    {section.index}
                  </span>
                  {section.label}
                </span>
                <ArrowRight size={13} className="text-mist-muted" />
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-mist-muted">
              No sections match “{query}”.
            </li>
          )}
        </ul>

        <div className="flex items-center gap-3 border-t border-night-border px-4 py-2.5 font-mono text-[11px] text-mist-muted">
          <span className="flex items-center gap-1">
            <CornerDownLeft size={11} />
            select
          </span>
          <span className="flex items-center gap-1">esc close</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
