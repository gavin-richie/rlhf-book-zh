# Page Topology — apps.twinkleai.tw/rlhf-book-zh-tw/

URL: https://apps.twinkleai.tw/rlhf-book-zh-tw/
Page title: "RLHF 中文版 — 從人類回饋中強化學習"
Language: `zh-Hant`

## Structure (top → bottom)

The page is a single-column landing page (no sidebar, no topbar on this URL).
It uses native HTML scrolling with `html { scroll-behavior: smooth }` — no Lenis/Locomotive.

```
<body> bg #faf9f6, font 16.5px / 1.9, sans (Noto Sans TC fallback chain)
├── <hero class="hero">          max-width 1120, padding 4rem 1.2rem 2.4rem
│   ├── .eyebrow                  "繁體中文全譯本 · 互動版" — sans 12.8px 600 accent, letter-spacing .18em
│   ├── h1                        serif, clamp(1.9rem, 4.5vw, 3rem), line-height 1.35
│   ├── .sub                      sans, color muted, max-width 42rem
│   ├── byline                    inline text + Twinkle AI Community link
│   └── .meta                     flex row, gap 1.6rem, 4 stat blocks + 1 GitHub link
│        ├── <div><b>17</b>章節
│        ├── <div><b>3</b>附錄
│        ├── <div><b>49</b>插圖
│        ├── <div><b>20</b>互動實驗
│        └── <a>— GitHub ★       (inline link, not the pill button)
├── <section class="grid-wrap">   max-width 1120, padding 0 1.2rem 4.5rem
│   ├── h2 "章節"                 serif 1.3rem
│   ├── .chapter-grid             grid repeat(auto-fill, minmax(250px, 1fr)), gap 1rem
│   │   └── 17 <a class="card">   17 chapter cards
│   ├── h2 "附錄與文獻"
│   └── .chapter-grid
│        └── 4 <a class="card">   Appendix A/B/C + Bibliography
└── <footer class="foot">         max-width 1120, sans .78rem muted, 6 inline links
```

## Computed dimensions (1440px viewport, default zoom)
- Page height: 1987px
- Hero height: 502.66px
- Grid-wrap height: 1350px
- Footer height: 95.44px
- Body bg: `rgb(250, 249, 246)` (#faf9f6)
- Fg color: `rgb(35, 39, 46)` (#23272e)

## Visual order
1. Hero (eyebrow → title → subtitle → byline → stats)
2. Chapters grid (h2 + 17 cards in a CSS grid)
3. Appendices grid (h2 + 4 cards in the same grid pattern)
4. Footer (small print + 6 inline links)

## Fixed / sticky overlays
**None on this URL.** No sticky topbar, no floating nav. The chapter pages have a sticky topbar / sidebar, but those are out of scope.

## Z-index layers
Single-layer content (z-index not actively used on the landing page).

## Dependencies between sections
- Hero and grid both use `max-width: 1120px` and `margin: 0 auto` for centering.
- Cards inside `.chapter-grid` repeat, but each card is structurally identical — they can be data-driven from a single ChapterCard component.

## Interaction model per section

| Section            | Model                | Notes |
|--------------------|----------------------|-------|
| Hero               | Static (no JS)       | Everything static. GitHub link is a plain `<a>`, no `.gh-star` pill. |
| Chapter grid cards | Hover transform      | `transition: transform .15s ease, border-color .15s ease`; hover lifts `translateY(-3px)` and accent border. |
| Appendix grid      | Same hover as chapters | Identical card structure. |
| Footer             | Static               | Text-only, no JS. |

**No tabbed, scroll-driven, or time-driven interactions on this page.** Pure scroll reading.

## Asset requirements
- **0 images, 0 videos, 0 SVGs** on this page. The site is fully typographic.
- Fonts: Noto Sans TC (body) + Noto Serif TC (headings) via Google Fonts. Already in the original font-link list. No external font files to download.
- Favicon: original returns 404 on `/favicon.ico`. No favicon to clone.
- One external script: `assets/gh-star.js` — used to fetch GitHub star counts. **Only relevant for chapter pages; not on the landing page.**

## Per-section dimensions for builder specs

### Hero
- max-width: 1120px
- padding: 4rem 1.2rem 2.4rem
- eyebrow: 12.8px sans 600 accent, letter-spacing .18em (≈ 2.3px @16.5px)
- h1: serif, font-size clamp(1.9rem, 4.5vw, 3rem) (= 48px at 1440), line-height 1.35
- sub: sans muted, max-width 42rem
- meta: flex row, gap 1.6rem, font-size .85rem muted, contains `<b>...</b>` + small label pairs

### Chapter cards
- Container: grid `repeat(auto-fill, minmax(250px, 1fr))`, gap 1rem
- Card: padding 1.1rem 1.2rem 1rem, border 1px solid border, border-radius 14px, box-shadow (custom)
- Card sub-elements (5):
  - `.badge` "互動實驗" — absolute top-right, sans 10.88px 600, accent fg / accent-soft bg, padding 2.4px 9.6px, radius 99px
  - `.no` "第 N 章" — serif 12.48px 700, accent
  - `.zh` "title" — serif 17.92px 700, fg
  - `.en` "English subtitle" — sans 12.48px, muted
  - `.desc` "description" — sans 13.12px, muted, line-height 1.7, margin-top .3rem
- Hover: `translateY(-3px)` + border-color accent

### Footer
- max-width: 1120px
- padding: 0 1.2rem 3rem
- font: sans 12.48px / 1.9 muted
- 6 inline links: Twinkle AI Community, rlhf-book#472, rlhfbook.com, CC BY-NC-SA 4.0, 實體書, GitHub 原始碼
