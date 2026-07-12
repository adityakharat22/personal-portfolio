"use client";

import { useEffect, useState } from "react";
import { Mail, Github, Linkedin, FileText, Sun, Moon, MessageCircle } from "lucide-react";
import { useTheme } from "next-themes";
import NodeGraphNav from "./NodeGraphNav";
import { profile } from "@/lib/data";

const socialLinks = [
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
  { icon: Github, href: profile.github, label: "GitHub" },
  { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
  { icon: FileText, href: profile.resumeUrl, label: "Resume" },
];

export default function Sidebar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <aside className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:pr-8 pb-4">
      <div className="flex flex-col">
        
        <h1 className="leading-[0.92] tracking-[-0.03em]">
  <span className="block
      text-5xl
      md:text-6xl
      lg:text-[3.8rem]
      xl:text-[4rem]
      font-normal
      text-ink dark:text-mist">
    {profile.firstName}
  </span>

  <span
    className="block
      mt-[-4px]
      text-[2.2rem]
      md:text-[2.5rem]
      lg:text-[2.7rem]
      xl:text-[2.5rem]
      font-accent italic font-normal
      text-signal dark:text-signal-light">
    {profile.lastName}
  </span>
</h1>

        <p className="mt-3 font-mono text-[13px] leading-[1.6] text-ink dark:text-mist">
          {profile.title}
        </p>

        <p className="mt-4 max-w-xs text-sm leading-[1.6] text-signal dark:text-signal-light">
          {profile.tagline}
        </p>

        <div className="mt-9">
          <NodeGraphNav />
        </div>

        <div className="mt-9 border-t border-ink/10 dark:border-night-border pt-5">
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                className="text-ink-muted dark:text-mist-muted hover:text-signal dark:hover:text-signal-light transition-colors"
              >
                <link.icon size={17} strokeWidth={1.75} />
              </a>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2.5">
            <span className="flex items-center justify-center rounded-full border border-ink/15 dark:border-mist/15 px-3 py-1.5 font-mono text-[11px] text-ink-muted dark:text-mist-muted">
              EN
            </span>
            {mounted && (
              <button
                aria-label="Toggle theme"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 dark:border-mist/15 text-ink-muted dark:text-mist-muted hover:text-signal dark:hover:text-signal-light hover:border-signal dark:hover:border-signal-light transition-colors"
              >
                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
