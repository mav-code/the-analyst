# ADR-0007: Follow the Oranjgrade house style for type, text colour and focus

- **Status:** Accepted
- **Decided:** 2026-12-11
- **Recorded:** 2026-12-11
- **Applies to:** `frontend/tailwind.config.ts`, `frontend/app/layout.tsx`, `frontend/app/globals.css`, `frontend/components/ChatInterface.tsx`

## Context

The Analyst and the city salaries site (city.mavi.party) grew the same warm
ramp independently, then drifted on everything around it. Oranjgrade is the
house style written from both, and it settles each gap with one answer. Three
of those gaps were The Analyst's:

- **Type.** Inter loaded as a webfont here; the salaries site used the system
  stack. The house keeps the system stack: it loads instantly and looks native.
- **Text colour.** Tailwind's cool grays (gray-900/800/700) sat on a warm ramp,
  and gray-500 small print was only 4.28:1 on cream. Header small print was
  gray-900 at 60% opacity, about 3.6:1 on amber.
- **Focus.** The textarea's focus ring was the mauve accent, 1.42:1 on cream,
  so keyboard focus was close to invisible. Other controls fell back to the
  browser default.

## Decision

- **Type is the system UI stack** (`font-sans`, defined in
  `tailwind.config.ts`). No `next/font`, no webfont. Serif stays for the case
  notes only.
- **Text uses two warm tokens: `ink` (#1A1208) for body copy and `muted`
  (#4A3520) for small print.** No Tailwind grays for text, and no opacity to
  fake a lighter shade where it drops below 4.5:1. The deliberately faint
  case-notes link keeps its opacity on purpose; it is a hidden extra, not copy.
- **Focus is one rule: a 2px solid ink outline at a 2px offset**, on
  `:focus-visible`, set once in `globals.css`. **The mauve accent is never a
  focus ring.** It stays decorative: the case-notes border and the typing dots.

The chat itself is Oranjgrade's one named "contained system": it keeps its
rounded bubbles, composer and denser chat type, inside the same ramp, ±1 rule
(ADR-0001), black outlines, ink text and focus ring.

## Consequences

- ADR-0001's palette and adjacency rule stand; only the accent's focus-ring
  role is superseded here.
- New text colours come from `ink` or `muted`. A Tailwind `gray-*` text class
  in a diff is a regression. Status-dot fills (`bg-gray-400` etc.) are not
  text and are untouched.
- Rendering differs slightly by platform (San Francisco, Segoe UI, Roboto).
  That is the accepted cost of having no webfont.
- To verify: `grep -n "text-gray-\|placeholder-gray-\|focus:ring" frontend/components`
  should return nothing, and tabbing through the page should show the ink ring
  on every control.
