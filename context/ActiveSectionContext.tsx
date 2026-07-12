"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import { sections } from "@/lib/sections";

interface ActiveSectionContextValue {
  activeId: string;
}

const ActiveSectionContext = createContext<ActiveSectionContextValue>({
  activeId: sections[0]?.id ?? "",
});

export function useActiveSection() {
  return useContext(ActiveSectionContext).activeId;
}

export default function ActiveSectionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const ratios = useRef<Record<string, number>>({});

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.current[entry.target.id] = entry.isIntersecting
            ? entry.intersectionRatio
            : 0;
        });

        const [topId] =
          Object.entries(ratios.current).sort((a, b) => b[1] - a[1])[0] ?? [];

        if (topId) setActiveId(topId);
      },
      {
        threshold: [0.1, 0.25, 0.5, 0.75],
        rootMargin: "-15% 0px -35% 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <ActiveSectionContext.Provider value={{ activeId }}>
      {children}
    </ActiveSectionContext.Provider>
  );
}
