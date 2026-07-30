# Behaviors — apps.twinkleai.tw/rlhf-book-zh-tw/

A complete inventory of observable behaviors on the landing page.

## Scroll behaviors
- **Native smooth scroll** — `html { scroll-behavior: smooth }` is set. No Lenis / Locomotive / custom scroll container. `<body>` and the scrolling element overflow `visible`, scroll behavior `smooth` (inherited). Click an in-page anchor (none on this URL) scrolls smoothly.
- **No scroll-driven animations** — elements do not fade in, slide, or animate as they enter the viewport. The whole page is static after first paint.
- **No scroll-snap** — page is free-flowing.

## Hover behaviors

### Body links (`a`)
- Default: `color: var(--link)` (#0e7490), `text-decoration: none`
- Hover: `text-decoration: underline` (global `a:hover { text-decoration: underline }`)

### Chapter / appendix cards (`a.card`)
- Transition (default state): `transform .15s ease, border-color .15s ease` — these are the only properties animated.
- **Before hover**: `transform: none`, `border-color: var(--border)` (#e4e1da)
- **After hover (`a.card:hover`)**:
  - `transform: translateY(-3px)` — card lifts 3px.
  - `border-color: var(--accent)` (#0f766e)
  - `text-decoration: none` (suppressed because it's inside an `<a>`)

### Hero GitHub link (`.hero .meta a`)
- Default: `color: var(--fg-muted)`
- Hover: `color: var(--accent)`, no underline.

### Footer links (`.foot a`)
- Inherits global `a:hover` (underline appears). No special styling.

### Hero `<b>` stats
- No hover state. Static text.

## Click behaviors
- **Chapter card click** — navigates to `/chapters/chNN.html` (out of scope for this clone since it's an external page).
- **Hero GitHub link** — opens `https://github.com/ai-twinkle/rlhf-book-zh-tw` in same tab.
- **Footer links** — open external URLs (Twinkle AI repo, rlhf-book#472 issue, rlhfbook.com, CC BY-NC-SA, GitHub source).
- **Twinkle AI Community inline link in hero** — opens `https://github.com/ai-twinkle`.

## Click / scroll / hover sweep results
- **Scroll sweep:** scrolled from top to bottom. No element changes appearance based on scroll position. The hero stays plain. No sticky elements activate.
- **Click sweep:** clicked nothing — there are no in-page interactive elements (no tabs, no accordions, no modals, no menus). The page is a flat document with hyperlinks.
- **Hover sweep:** hovered each section. The only animated state on hover is the card lift (see above). Links get an underline on hover (global).
- **Responsive sweep (already covered in screenshots):**
  - Desktop 1440 → 4-column chapter grid (each card 258px wide)
  - Tablet 768 → still 3-column (likely 2 cards fit, but 250px minmax means cards take available width)
  - Mobile 390 → 1-column (cards stack). Hero padding collapses. Footer text wraps naturally.

## Time-driven behaviors
- None. No animations, autoplay, or setTimeout-driven changes.

## Theme behavior
- The site has `@media (prefers-color-scheme: dark)` rules in `style.css` that swap tokens to a dark palette (`--bg: #14161a`, `--fg: #e6e4e0`, `--accent: #2dd4bf`, etc.). The actual `<html>` does not carry an explicit `data-theme` attribute, so theme = media query only. **The clone should respect `prefers-color-scheme: dark` the same way.**

## Smooth-scroll library detection
- No Lenis (`document.querySelector('.lenis')` returns null).
- No Locomotive Scroll.
- No `data-lenis` / `data-locomotive` attributes.
- Smooth scroll comes from CSS `html { scroll-behavior: smooth }` only.

## JavaScript on the landing page
- `assets/gh-star.js` — fetches `https://api.github.com/repos/<repo>` to populate a star count chip. **No element with `[data-gh-repo]` exists on the landing page**, so this script is loaded but does nothing on this URL. (It's only used on chapter pages, which we're not cloning.)
- Cloudflare Insights beacon (`static.cloudflareinsights.com/beacon.min.js`) — analytics. Not visually relevant.
- **No React, Vue, or hydration framework.** The page is a static HTML document.

## Summary
The page is a **static, single-pass-paint document** — no scroll-driven, click-driven, or time-driven interactivity beyond card-hover transforms. The clone's behavior budget is small: card hover, link underline, dark-mode tokens.
