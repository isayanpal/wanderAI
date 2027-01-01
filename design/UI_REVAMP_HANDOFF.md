# Handoff: WanderAI UI Revamp

## Overview
Editorial/magazine-style visual revamp of WanderAI's four core screens: Landing, Create Trip, My Adventures (trip list), and Trip Details. No business logic, routes, data shapes, or auth flows are changed — this is a visual and micro-interaction layer on top of the existing React + Tailwind + ShadCN + Framer Motion stack.

## About the Design Files
`WanderAI Revamp.dc.html` in this bundle is a **design reference built in HTML** — a clickable prototype showing intended look, layout, and interaction, not production code to paste in. Recreate it inside the existing Vite/React/Tailwind/ShadCN codebase using the app's real components, state, and data (React Router, Firebase data, Gemini responses, Google Maps, etc.) — this file only stands in for that data with static placeholders.

## Fidelity
**High-fidelity.** Colors, type, spacing, and interaction states below are final; implement them precisely rather than reinterpreting.

## Design Tokens

### Colors (oklch, with hex fallback for Tailwind config)
| Token | oklch | Approx hex | Use |
|---|---|---|---|
| `bg` | oklch(0.15 0.012 45) | #1a1614 | page background |
| `surface` | oklch(0.19 0.014 45) | #241f1c | raised panels (rare — layout is mostly borderless) |
| `border` | oklch(0.28 0.015 45) | #3a332e | hairline dividers only, never full card outlines |
| `ink` | oklch(0.95 0.01 70) | #f2ede4 | primary text |
| `muted` | oklch(0.62 0.015 60) | #9c9186 | secondary text |
| `muted-2` | oklch(0.55 0.015 60) | #857a70 | tertiary/meta text |
| `accent` (amber) | oklch(0.74 0.14 55) | #d99a4e | CTAs, links, selected state, italics accent |
| `accent-hover` | oklch(0.8 0.13 55) | #e3ac68 | hover state of accent |

Drop the old purple/pink/orange gradient system entirely — replace with this single warm-amber accent on a near-black warm ground. Add these as Tailwind theme colors (`bg`, `ink`, `muted`, `accent`, etc.) rather than inline hex scattered through components.

### Typography
- Display/serif: **Playfair Display** (500/600/700, italic 500) — headlines, section numerals, italic emphasis words.
- Body/UI: **Manrope** (400/500/600/700/800) — everything else (nav, body copy, buttons, labels).
- Load via `@font-face`/Google Fonts link in `index.html`, or `next/font`-equivalent for Vite (a `<link>` in `index.html` is simplest).
- Kill any remaining Inter/system-ui defaults in Tailwind's `fontFamily`.
- Overline labels: 11–12px, `letter-spacing: 0.1–0.18em`, uppercase, 700 weight, `muted-2` color.

### Spacing / Radius
- Radius is minimal everywhere: 3–4px on images/cards, 100px (pill) only on buttons/badges. No 12–16px "rounded card" boxes.
- Generous vertical rhythm: 56–100px between major sections; borders are single 1px hairlines, not boxed containers.

## Screens

### 1. Landing
- **Layout**: Two-column hero (`grid-cols: 1.1fr 0.9fr`) — left: kicker label + large serif headline (76px, last line italic accent) + body copy + CTA row; right: asymmetric photo collage (one tall large image, one smaller overlapping image, bottom-left, with a background-colored border acting as an offset).
- Nav: wordmark left, text links + one outlined pill "Sign in" button, right — no boxed logo background.
- Below hero: a full-width stat/feature strip between two hairlines, centered, small caps, separated by `·`.
- Feature grid: 3 columns, each with an italic serif numeral (01/02/03) instead of an icon-in-box.
- CTA copy: "Start planning a trip →".

### 2. Create Trip
- Single centered column (max-width ~720px), not a boxed card.
- Destination: underline text input, serif 24px type instead of a bordered input box.
- Duration: inline stepper — circular outline +/− buttons flanking a serif numeral, all sitting on one underlined row.
- Budget / Traveling Crew: replace the 3-tile icon-card grid with a vertical list of rows; each row = italic serif ordinal + title + description + a small selection dot (filled amber when selected, outline when not). Click anywhere on the row to select (single-select per group).
- Generate CTA: fixed bottom-right pill button, amber fill, lifts 2px + glows on hover.

### 3. My Adventures
- Header: serif "My Adventures" + subcopy left, "N trips found" meta right, under a single hairline (replaces the current boxed page-title area).
- Card grid: 3 columns. Each card = image (3px radius, no border) that scales 1.02x on hover, then overline "N Days · Budget" in amber caps, serif title, muted crew line below — no text-over-image overlay, no colored pill badges on the photo itself.
- Pagination: text-based "01 — 02" with "← Prev" / "Next →" text links, replacing numbered circle buttons.

### 4. Trip Details
- Full-width hero photo (no dark gradient/overlay needed since caption sits below, not on top of the image).
- Meta line below title: plain uppercase caps text separated by `·` (days · budget · travelers), replacing pill badges over the image. "View map →" as a text link with an accent underline, top-right.
- Hotel Recommendations: 3-column grid, image + rating chip (top-right, small, on the image) + name + price in accent color below.
- Places to Visit: day-by-day, each day is a big italic serif ordinal in a left rail, with place rows (thumbnail + title + description + arrow link) stacked to the right — replaces the boxed "DAY1/DAY2" card containers.

## Interactions & Behavior (Framer Motion specs)

Use these as `variants` + `transition` values; the HTML prototype approximates them with CSS `@keyframes`/`animation-delay`, but implement natively with `framer-motion` in React.

```js
// Fade-up entrance (headline, sections, list rows)
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// Stagger container for feature grid / trip card grid / itinerary rows
const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};
// wrap grid in <motion.div variants={stagger} initial="hidden" animate="visible">
// each child: <motion.div variants={fadeUp}>

// Card image hover (My Adventures, hotel cards)
<motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.4, ease: 'easeOut' }} />

// CTA button hover/press
<motion.button
  whileHover={{ y: -2, backgroundColor: '#e3ac68' }}
  whileTap={{ scale: 0.97 }}
  transition={{ duration: 0.2 }}
/>

// Screen/route transition (wrap page root, e.g. in a layout or AnimatePresence at router level)
const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};
```

- Use `useInView` (Framer Motion) or `whileInView="visible"` on section-level `motion.div`s so the fade-up plays on scroll into view on longer pages (Trip Details), not just on mount.
- Selection state (budget/crew rows, duration stepper) is plain React state — no new animation needed beyond an instant color transition (`transition-colors duration-200` in Tailwind) on the dot/title.
- Keep all motion durations in the 0.2–0.7s range — nothing slower; this is "moderate," not showy.

## State Management
No new state shapes required. Existing state to preserve as-is:
- Create Trip form: destination, duration, budget enum, crew enum — same values/keys as today, only the input UI changes.
- My Adventures: existing trip list/pagination data — only the card markup changes.
- Trip Details: existing itinerary/day/place/hotel data — only markup/styling changes.

## Assets
All imagery in the prototype is a striped placeholder with a monospace caption (e.g. "golden-hour skyline photo") marking where a real photo goes — swap for actual destination/hotel/place photography already used in the app (Google Maps/Places imagery, user-uploaded, or stock) at the same aspect ratios called out per section. (Photos come from Google Places through `api/photo.js`, used by `src/hooks/usePlacePhoto.js`. Destination search moved from Google to Photon, in `src/service/placeSearch.js`.)

## Files
- `WanderAI Revamp.dc.html` — the four-screen clickable prototype (use the top "Preview" bar to switch between Landing / Create Trip / My Adventures / Trip Details).
