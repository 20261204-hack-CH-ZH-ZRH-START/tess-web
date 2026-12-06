# AnimatedIcon

Core SVG shell for Tess organic `24x24` (`1.5px` rounded-stroke) two-layer micro-animated icons.

## Props & Imperative Handle

- `size`: `"xs" | "sm" | "md" | "lg" | "xl"` (`rem`-scaled CSS Module tokens, default `"md"` = `1.125rem`)
- `strokeWidth`: number (default `1.5`)
- `isAnimated`: boolean (default `true`)
- `active`: boolean (triggers active micro-animation state)
- `motion`: compositor-only (`transform` / `opacity`) motion preset gated by `@media (prefers-reduced-motion: no-preference)`
- `title`: optional accessible name; when omitted, renders `aria-hidden="true"` and `focusable="false"` for use inside labeled buttons, tabs, and badges
- `ref`: exposes `startAnimation()` and `stopAnimation()`
