# AI Engineer Portfolio — Frontend

A Next.js 14 (App Router) + TypeScript + Tailwind CSS portfolio, redesigned
around a fixed status bar, a sticky node-graph sidebar, and five content
sections: About, Experience, Selected Work, Stack, and an AI Assistant
chat preview.

## Stack

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS
- next-themes (light/dark mode)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run start
```

## Layout

```
app/
  layout.tsx        Fonts (Inter / Instrument Serif / JetBrains Mono),
                     ThemeProvider, PortfolioShell
  page.tsx           Renders About, Experience, Work, Stack, AIAssistant
  globals.css        Design tokens, tag-pill / eyebrow / link-underline
                     utilities, node-graph line styles
components/
  layout/
    TopStatusBar.tsx     Fixed dark status bar with live clock + ⌘K search
    CommandPalette.tsx   ⌘K modal that jumps to any section
    Sidebar.tsx          Name, tagline, bio, node-graph nav, socials,
                         EN + theme toggle (no avatar, by request)
    NodeGraphNav.tsx     SVG tree nav with scrollspy-driven active path
    PortfolioShell.tsx   Client shell wiring the above together
    ThemeProvider.tsx    next-themes wrapper
  sections/
    About.tsx        Rich-text bio (bold / italic inline emphasis)
    Experience.tsx    Role history with tags + external link
    Work.tsx           Accordion-style "selected work" entries with
                       impact/result/status metrics
    Stack.tsx          Layered infra boxes (L1 Frontend → L5 Cloud +
                       cross-cutting Observability)
    AIAssistant.tsx    Chat UI, preview-only (see below to wire a backend)
  ui/
    Badge.tsx          Tag pill
    SectionHeader.tsx  "01 — about" style eyebrow
context/
  ActiveSectionContext.tsx   IntersectionObserver-based scrollspy shared
                             by the node-graph nav and content sections
lib/
  sections.ts        Section metadata (id, index, label, eyebrow, parentId)
  data.ts            All placeholder content — edit this to make it yours
  types.ts            Shared TypeScript interfaces
```

## Customizing content

Everything text-based lives in `lib/data.ts`:

- `profile` — name, title, tagline, contact links, resume URL
- `about.paragraphs` — bio as an array of paragraphs, each an array of
  `{ text, bold?, italic? }` parts so you can bold/italicize inline
- `experience` — role history entries with tags and an external link
- `work` — selected-work entries with a metric label/value and tags
- `stack` — layered infrastructure boxes with tags
- `suggestedQuestions` / `assistantCannedReplies` — the AI Assistant's
  sample Q&A shown in preview mode

## The node-graph navigation

`components/layout/NodeGraphNav.tsx` renders a small tree: a root node
(your initials) branching into About / Experience / Work, with Stack
nested under Experience and Assistant nested under Work. The active
path highlights based on scroll position via `ActiveSectionContext`.
Edit `lib/sections.ts` and the `positions`/`edges` objects in
`NodeGraphNav.tsx` if you add or reorder sections.

## Connecting the AI Assistant to a backend

`components/sections/AIAssistant.tsx` simulates a response with a local
`findReply()` lookup and a `setTimeout`. To connect a real backend:

1. Replace the `setTimeout` block in `sendMessage()` with a
   `fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message: trimmed }) })` call.
2. Stand up a `POST /api/chat` endpoint (FastAPI works well) that accepts
   `{ message: string }` and returns `{ reply: string }`.
3. No other UI changes are required.

## Theming

Color tokens in `tailwind.config.ts` were pixel-sampled directly from the
reference screenshots so they match, not just approximate, the source:

| Token | Light mode | Dark mode |
|---|---|---|
| Page background (`paper` / `night`) | `#FAFAF7` | `#0A0E0A` |
| Primary text (`ink` / `mist`) | `#0A0A0A` | `#E8EAE5` |
| Accent green (`signal` / `signal-light`) | `#047857` | `#34D399` |
| Muted text (`ink-muted` / `mist-muted`) | `#6B6F6A` | `#8B8F89` |
| Faint/metadata text (`ink-faint` / `mist-faint`) | `#B8B7B0` | `#5C605B` |
| Top status bar background | `#0A0A0A` (fixed, same in both themes) | |

The accent green resolves almost exactly to Tailwind's own `emerald-700`
(light) and `emerald-400` (dark) — worth knowing if you ever want to swap
the whole palette to a different hue scale later.

Typography:

- **Sans (body, UI):** Inter Tight, via `next/font/google` — confirmed as
  the reference site's actual rendered font from DevTools computed-style
  inspection (`font-family: "Inter Tight", "Inter Tight Fallback"`,
  PostScript name `InterTight-Regular`). This replaced an earlier Geist
  guess once real computed-style evidence was available.
- **Mono (eyebrows, tags, status bar, node labels, dates):** Geist Mono,
  via `geist/font/mono` — self-hosted, unchanged (no evidence yet that
  the reference's mono face differs from this).
- **Accent (the italic last name):** Instrument Serif, italic, via
  `next/font/google`.

Other values pulled directly from the reference's computed styles:

- Body paragraph `line-height: 1.6` (25.6px at a 16px base) — applied
  globally to `<p>` in `globals.css` and via `leading-[1.6]` on
  paragraph-level Tailwind classes (replacing the earlier `leading-relaxed`
  guess, which was `1.625`).
- Body copy column `max-width: 555px` — applied via `max-w-[555px]` on
  the About/Experience/Work/Stack/AIAssistant description paragraphs
  (replacing the earlier `max-w-2xl` guess).
- `-webkit-font-smoothing: antialiased` / `-moz-osx-font-smoothing: grayscale`
  plus `text-rendering: optimizeLegibility` on `body` in `globals.css`.

If you ever want to swap the sans/accent fonts, they're both plain
`next/font/google` imports in `app/layout.tsx`; mono is the one font
still pulled from the self-hosted `geist` package
(`geist/font/mono` → `--font-geist-mono`, referenced directly in
`tailwind.config.ts`).

The top status bar stays dark in both themes, matching the reference.
Toggle themes with the sun/moon button in the sidebar (`next-themes`).

### Hover interactions

Hovering an Experience or Work row highlights the whole row with a
rounded background (`group-hover`/`group-hover/row` in
`components/sections/Experience.tsx` and `Work.tsx`), and every tag pill
inside that row flips from its default outlined/ghost style to a solid
filled style (`bg-signal` + white text) via the same hover group — this
matches the fill-on-hover behavior from the reference site. The
`@ Company` link also brightens from 80% to full opacity on row hover.

## Accessibility

- Semantic landmarks and heading hierarchy
- Visible focus states (`:focus-visible` in `globals.css`)
- `prefers-reduced-motion` respected globally
- Command palette closes on `Escape`; all icon-only buttons carry
  `aria-label`
