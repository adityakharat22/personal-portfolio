export interface ExperienceItem {
  id: string;
  period: string; // "2026 — Now"
  title: string;
  organization: string;
  organizationUrl?: string;
  description: string;
  tags: string[];
}

export interface WorkItem {
  id: string;
  year: string; // "2024"
  code: string; // "C/01"
  title: string;
  description: string;
  metricLabel: string; // "Impact" | "Result" | "Status" | "Channels"
  metricValue: string;
  tags: string[];
}

export interface StackLayer {
  id: string;
  index: string; // "L1"
  name: string;
  verb: string; // "develop", "govern", "model"...
  tags: string[];
  isCrossCutting?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface AboutPart {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
}

export interface AboutParagraph {
  parts: AboutPart[];
}