"use client";

import { ReactNode, useEffect, useState } from "react";
import TopStatusBar from "./TopStatusBar";
import CommandPalette from "./CommandPalette";
import Sidebar from "./Sidebar";
import ActiveSectionProvider from "@/context/ActiveSectionContext";

export default function PortfolioShell({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <ActiveSectionProvider>
      <TopStatusBar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-10 pt-20 sm:pt-24">
        <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
          <Sidebar />
          <main className="min-w-0 pb-24">{children}</main>
        </div>
      </div>
    </ActiveSectionProvider>
  );
}
