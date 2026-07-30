# Design Tokens — apps.twinkleai.tw/rlhf-book-zh-tw/

Source: `https://apps.twinkleai.tw/rlhf-book-zh-tw/assets/style.css` (verbatim extraction).

## Color tokens (light mode, `:root`)
```
--bg:           #faf9f6   /* warm paper */
--panel:        #ffffff   /* card bg */
--panel-2:      #f3f1ec   /* code block / muted panel */
--fg:           #23272e   /* primary text */
--fg-muted:     #6b7280   /* secondary text */
--border:       #e4e1da   /* subtle separator */
--accent:       #0f766e   /* teal — used for badges, numbers, headings accents */
--accent-soft:  rgba(15, 118, 110, .10)   /* used for card badge bg, blockquote bg */
--accent-2:     #b45309   /* amber — only used for the star icon glyph */
--link:         #0e7490   /* cyan — primary link color */
--code-bg:      #f0eee9
```

## Color tokens (dark mode, `prefers-color-scheme: dark`)
```
--bg:           #14161a
--panel:        #1c1f24
--panel-2:      #22262c
--fg:           #e6e4e0
--fg-muted:     #9aa1ab
--border:       #31353c
--accent:       #2dd4bf
--accent-soft:  rgba(45, 212, 191, .12)
--accent-2:     #fbbf24
--link:         #67c3d8
--code-bg:      #23272e
```

## Typography

Three font families (declared in CSS variables):
```
--serif: "Noto Serif TC", "Songti TC", "PMingLiU", Georgia, serif;
--sans:  "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, -apple-system, sans-serif;
--mono:  "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace;
```

### Sizes & usage (light mode at 1440 viewport)
| Role                     | Family | Size                                  | Weight | Color         | Notes |
|--------------------------|--------|---------------------------------------|--------|---------------|-------|
| body                     | sans   | 16.5px / 31.35 (1.9)                  | 400    | fg            | base |
| h1 (hero)                | serif  | clamp(1.9rem, 4.5vw, 3rem) → 48px     | 700    | fg            | line-height 1.35 |
| h2 (section heading)     | serif  | 1.3rem (≈ 20.8px)                     | 700    | fg            | margin 2.4rem 0 1rem |
| hero eyebrow             | sans   | .8rem (≈ 12.8px)                      | 600    | accent        | letter-spacing .18em |
| hero sub                 | sans   | 16.5px                                | 400    | fg-muted      | max-width 42rem |
| hero meta stat `<b>`     | serif  | 1.15rem (≈ 18.4px)                    | 700    | fg            | display: block |
| hero meta stat label     | sans   | .85rem (≈ 13.6px)                     | 400    | fg-muted      | right after `<b>` |
| card `.no`               | serif  | .78rem (≈ 12.48px)                    | 700    | accent        | letter-spacing .08em |
| card `.zh`               | serif  | 1.12rem (≈ 17.92px)                   | 700    | fg            | line-height 1.5 |
| card `.en`               | sans   | .78rem (≈ 12.48px)                    | 400    | fg-muted      |       |
| card `.desc`             | sans   | .82rem (≈ 13.12px)                    | 400    | fg-muted      | line-height 1.7, margin-top .3rem |
| card `.badge`            | sans   | .68rem (≈ 10.88px)                    | 600    | accent on accent-soft | radius 99px, padding 2.4px 9.6px |
| footer                   | sans   | .78rem (≈ 12.48px)                    | 400    | fg-muted      | line-height 1.9 |

## Spacing scale (relevant values)

| Use                          | Value           |
|------------------------------|-----------------|
| Hero padding                 | 4rem 1.2rem 2.4rem |
| Grid-wrap padding            | 0 1.2rem 4.5rem |
| Card padding                 | 1.1rem 1.2rem 1rem |
| Card gap (interior)          | .3rem (4.8px) |
| Card border-radius           | 14px |
| Section h2 margin            | 2.4rem 0 1rem |
| Hero meta gap                | 1.6rem (25.6px) |
| Chapter grid gap             | 1rem (16px) |
| Footer padding               | 0 1.2rem 3rem |
| `--radius`                   | 12px |
| Blockquote border-radius     | 0 8px 8px 0 |

## Shadows
```
--shadow: 0 1px 3px rgba(30, 30, 28, .07), 0 8px 24px rgba(30, 30, 28, .06);
dark:    0 1px 3px rgba(0, 0, 0, .4),     0 8px 24px rgba(0, 0, 0, .3);
```

## Layout tokens
- Content max-width: `1120px` (hero, grid-wrap, footer all share this)
- Side gutters: `1.2rem` (19.2px @16px)

## Transitions
- Card hover: `transition: transform .15s ease, border-color .15s ease;` — only these two properties animate.
- HTML scroll: `scroll-behavior: smooth;`

## Tooltips / breakpoints used in CSS
- `max-width: 900px` — sidebar disappears (only relevant for chapter pages; the landing page has no sidebar).
- `max-width: 640px` — topbar gh-star label hidden (only relevant for chapter pages).

## What the landing page needs vs the full CSS
The original `style.css` is ~150 lines and styles both the landing page AND chapter pages. For our landing-page clone we need only:
- `:root` + dark `@media`
- reset (`*`, `html`, `body`, `a`, `a:hover`, `img`)
- `.hero` + `.eyebrow` + `.hero h1` + `.hero .sub` + `.hero .meta` + `.hero .meta b` + `.hero .meta a`
- `.grid-wrap` + `.grid-wrap h2` + `.chapter-grid`
- `.card` + `.card .no` + `.card .zh` + `.card .en` + `.card .desc` + `.card .badge` + `a.card:hover` + `.card.disabled`
- `.foot`
- `html { scroll-behavior: smooth }`

We can ignore (out of scope): `.topbar`, `.brand`, `.chapnav`, `.layout`, `.toc`, `.sidebar`, `.prose*`, `.lab*`, `.pager`, `.pagefoot`, `.gh-star` (chapter-page pill).
