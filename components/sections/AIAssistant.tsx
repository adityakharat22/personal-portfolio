"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { assistantCannedReplies, suggestedQuestions } from "@/lib/data";
import { ChatMessage } from "@/lib/types";
import { sections } from "@/lib/sections";

const eyebrow = sections.find((s) => s.id === "assistant")!.eyebrow;

const INTRO_MESSAGE: ChatMessage = {
  id: "intro",
  role: "assistant",
  content:
    "Ask me anything about experience, projects, skills, or why I might be a fit for your team — or tap a suggestion below.",
};

function findReply(question: string): string {
  const key = question.trim().toLowerCase();
  if (assistantCannedReplies[key]) return assistantCannedReplies[key];
  if (key.includes("project") || key.includes("work"))
    return assistantCannedReplies["explain your projects"];
  if (key.includes("skill") || key.includes("stack"))
    return assistantCannedReplies["what are your technical skills"];
  if (key.includes("role") || key.includes("current"))
    return assistantCannedReplies["describe your current role"];
  if (key.includes("hire") || key.includes("why"))
    return assistantCannedReplies["why should we hire you"];
  if (key.includes("yourself") || key.includes("who are you"))
    return assistantCannedReplies["tell me about yourself"];
  return "This assistant runs on a fixed set of sample answers for the portfolio preview. Once connected to a backend at POST /api/chat, it would generate a grounded response instead.";
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([INTRO_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: trimmed },
    ]);
    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: findReply(trimmed) },
      ]);
      setIsTyping(false);
    }, 850);
  }

  return (
    <section
      id="assistant"
      data-section-id="assistant"
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <SectionHeader eyebrow={eyebrow} />

      <p className="max-w-[555px] text-sm leading-[1.6] text-ink-muted dark:text-mist-muted mb-8">
        Ask anything about my experience, projects, skills, or achievements —
        answered from this page's content.
      </p>

      {/* Always-dark card, regardless of site theme — matches the reference's
          contrasting "highlight" panel treatment. */}
      <div className="rounded-2xl bg-[#0A0E0A] border border-white/[0.06] overflow-hidden shadow-lg shadow-black/10">
        <div className="flex items-center gap-2.5 border-b border-white/[0.06] bg-white/[0.02] px-5 py-3.5">
          <Sparkles size={14} className="text-signal-light" />
          <p className="font-mono text-xs text-mist-muted">
            resume-assistant · preview mode
          </p>
        </div>

        <div
          ref={scrollRef}
          className="chat-scroll h-[380px] overflow-y-auto px-5 py-6 space-y-4"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={
                message.role === "user" ? "flex justify-end" : "flex justify-start"
              }
            >
              <div
                className={
                  message.role === "assistant"
                    ? "max-w-[80%] rounded-xl bg-white/[0.04] px-4 py-3 text-sm leading-[1.6] text-mist"
                    : "max-w-[80%] rounded-xl bg-signal-light/10 border border-signal-light/20 px-4 py-3 text-sm leading-[1.6] text-mist"
                }
              >
                {message.content}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="rounded-xl bg-white/[0.04] px-4 py-3">
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-mist-muted animate-blink" />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-mist-muted animate-blink"
                    style={{ animationDelay: "0.15s" }}
                  />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-mist-muted animate-blink"
                    style={{ animationDelay: "0.3s" }}
                  />
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-white/[0.06] px-5 py-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="inline-flex items-center rounded-md border border-signal-light/15 bg-signal-light/[0.08] px-2.5 py-1 font-mono text-[11px] tracking-wide text-signal-light hover:border-signal-light/40 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about experience, projects, skills..."
              aria-label="Message the resume assistant"
              className="flex-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-sm text-mist placeholder:text-mist-muted focus:border-signal-light outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-signal-light text-night hover:bg-signal-light/90 transition-colors"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
