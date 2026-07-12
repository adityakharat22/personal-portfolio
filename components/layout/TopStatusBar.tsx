"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

function formatClock(date: Date) {
  return date.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function TopStatusBar({
  onOpenPalette,
}: {
  onOpenPalette: () => void;
}) {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    setTime(formatClock(new Date()));
    const id = setInterval(() => setTime(formatClock(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-9 bg-[#0A0A0A] text-mist border-b border-night-border">
      <div className="mx-auto flex h-full max-w-content items-center justify-between px-4 sm:px-6 font-mono text-[11px] sm:text-xs">
        <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
          <span className="flex items-center gap-1.5 shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-signal-light animate-pulseDot" />
            aditya.dev
          </span>
          <span className="text-mist-muted hidden sm:inline">·</span>
          <span className="hidden sm:flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-signal-light" />
            healthy
          </span>
          <span className="text-mist-muted hidden sm:inline">·</span>
          <span className="hidden md:inline text-mist-muted">
            latency <span className="text-mist">22ms</span>
          </span>
          <span className="text-mist-muted hidden md:inline">·</span>
          <span className="text-mist-muted truncate">
            GMT-5 <span className="text-mist">{time}</span>
          </span>
        </div>

        <button
          onClick={onOpenPalette}
          className="flex items-center gap-2 rounded-md border border-mist/15 px-2.5 py-1 text-mist-muted hover:text-mist hover:border-signal-light/50 transition-colors shrink-0"
        >
          <Search size={12} />
          <span className="hidden sm:inline">Search</span>
          <kbd className="rounded border border-mist/15 px-1 text-[10px]">
            &#8984;K
          </kbd>
        </button>
      </div>
    </header>
  );
}
