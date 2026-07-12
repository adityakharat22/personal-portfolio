export interface SectionMeta {
  id: string;
  index: string; // "01"
  label: string;
  eyebrow: string; // "01 — about"
  parentId?: string; // for node-graph tree layout
}

export const sections: SectionMeta[] = [
  { id: "about", index: "01", label: "About", eyebrow: "01 — about" },
  {
    id: "experience",
    index: "02",
    label: "Experience",
    eyebrow: "02 — experience",
  },
  { id: "work", index: "03", label: "Work", eyebrow: "03 — selected work" },
  {
    id: "stack",
    index: "04",
    label: "Stack",
    eyebrow: "04 — stack",
    parentId: "experience",
  },
  {
    id: "assistant",
    index: "05",
    label: "Assistant",
    eyebrow: "05 — ai assistant",
    parentId: "work",
  },
];

export const topLevelSections = sections.filter((s) => !s.parentId);
export const childSections = sections.filter((s) => s.parentId);
