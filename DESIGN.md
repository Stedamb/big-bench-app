# Design

Big Bench is used outdoors, on a phone, by someone deciding whether to climb
the next hill. The map does the work; the interface stays out of its way.

## Principles

- **The benches bring the colour.** Markers, number badges and passport stamps
  use each bench's real colours. The interface itself is warm neutrals plus one
  terracotta accent, kept for primary actions and progress.
- **The passport is the signature.** The physical project has a paper passport
  stamped in nearby shops. The progress page borrows that object: round stamps,
  slightly rotated, one per visited bench.
- **Say what happens.** Labels are plain Italian verbs. Every list has an empty
  state with a next step, and every failed request says so.

## Type

- **DM Serif Display**: page titles, section headings, stamp numbers. It ships
  in one weight, so never apply bold: the browser would fake it.
- **DM Sans**: everything else, including labels, buttons and data.

Both are self-hosted through Fontsource.

## Colour

Tokens live in `src/styles/palette.css` and are exposed to Tailwind in
`src/index.css`. Use the tokens, not raw values. Text needs a contrast of at
least 4.5:1 in both themes. Bench colours are arbitrary, so `src/lib/color.ts`
picks a readable foreground for them.

## Layout and interaction

- Interactive controls are 44px tall. Links inside text are the exception.
- Map panels are opaque enough to read over any tile, and never cover the zoom
  control or an open popup.
- Marking a visit takes one tap. Removing one takes two, because it loses data.

## Motion

Motion confirms an action or softens a page change; it never decorates. Page
changes only fade, since a transform would trap fixed elements. With
`prefers-reduced-motion`, state still changes but nothing travels.
