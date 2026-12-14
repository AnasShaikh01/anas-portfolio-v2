<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Portfolio Design & Engineering Standards

### 1. Design Token Discipline
- Always consume centralized CSS variables from `app/globals.css` (`bg-bg`, `text-ink`, `text-mut`, `border-line`, `text-acc`, `bg-acc`).
- Never hard-code hex values or component-scoped palettes.
- Both `bone` (light) and `graphite` (dark) themes must remain visually balanced and WCAG AA compliant.
- Use `--acc` selectively for interactive highlights, links, focus outlines, and status dots. Never apply gradient text, glowing borders, glassmorphism/backdrop blurs, or decorative card chrome.

### 2. Typography & Layout Rules
- **Editorial Headings (`font-serif` — Instrument Serif):** Weight `400` only (never `font-bold` or `font-semibold`). Use italic selectively for editorial contrast.
- **Body (`font-sans` — Instrument Sans):** `17px` (`--text-body`) with `1.65` line-height.
- **Metadata & Technical Labels (`font-mono` — IBM Plex Mono):** `13px` (`--text-mono`), weights `400`/`500`.
- Rely on typography, whitespace, alignment, and `1px` hairline borders (`border-line`) rather than boxed cards.
- All sections must use `.site-container` (`max-width: 1400px`, responsive `20px–56px` horizontal padding) and `.site-section` (`90px–170px` vertical padding).
- Keep horizontal overflow handled via `overflow-x: clip` on `body` so `position: sticky` works reliably in About and Experience sections.
- Apply `.hero-grid` strictly to a dedicated decorative background child layer (`<div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />`), never on the Hero section wrapper itself, so `mask-image` does not fade foreground Hero text or controls.

### 3. Architecture & Performance
- Default to React Server Components (`app/` and section components). Only add `"use client"` to leaf interactive elements (theme toggle, smooth scroll, Framer Motion reveals, hover previews).
- Use Framer Motion with the shared Expo-out curve `[0.16, 1, 0.3, 1]` and respect `prefers-reduced-motion`.
- Keep `components/constants/site.ts` as the single source of truth for personal metadata, role, email, and availability.