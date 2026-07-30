# i18n + Page-Jump QA Report

## Scope
- Multi-language support: 简体中文 (zh-CN), English (en) added on top of the existing 繁體中文 (zh-TW default).
- URL strategy: static path prefix. `/` and `/chapters/*` are the default-locale (zh-TW) routes; non-defaults are `/zh-CN/*` and `/en/*`.
- Page-jump button: a single floating button on chapter pages that swaps glyph between `↓` (jump to bottom) and `↑` (jump to top) based on scroll position.
- Chapter markdown content is **not** translated — out of scope. Only the UI chrome (topbar, sidebar, pager, footer, locale switcher, page jump) renders in the active locale. Lab widgets still show their zh-TW labels because they are vendored JS files from the original site.

## Build
- `npm run typecheck` ✅
- `npm run lint` ✅
- `npm run build` ✅ — 69 static routes prerendered (≈ 25 zh-TW + 22 zh-CN + 22 en + 1 not-found)
- Server boots clean on PORT=3013

## Routing matrix

| URL                       | Status | Render                              |
|---------------------------|:------:|-------------------------------------|
| `/`                       | 200    | zh-TW home                          |
| `/zh-CN`                  | 200    | zh-CN home                          |
| `/en`                     | 200    | English home                        |
| `/chapters/ch01`          | 200    | zh-TW chapter                       |
| `/en/chapters/ch01`       | 200    | English chapter                     |
| `/zh-CN/chapters/ch01`    | 200    | zh-CN chapter                       |
| `/abc`                    | 404    | invalid locale                      |
| `/en/chapters/zzz`       | 404    | invalid slug                        |

`dynamicParams = false` on all `[locale]` routes makes unknown prefixes return 404 (cleanly) instead of falling through.

## Locale switcher behaviour

- Rendered as 3 small chips in the topbar (chapter pages) or in a small top strip (home via `HomeTopBar`).
- Locale is read from URL segment; switching preserves the current chapter slug (or returns to `/` from any non-chapter page).
- Active locale highlighted via accent color + `.active` class.
- Aria label localized per language ("Switch language" / "切換語言" / "切换语言").

Verified via the live switcher click:
- `/en/chapters/ch02` → click `繁體中文` → `/chapters/ch02` ✓
- `/chapters/ch02` → click `English` → `/en/chapters/ch02` ✓

## Page-jump button (`PageJumpButton.tsx`)

- Single round button, fixed bottom-right.
- Listens to `scroll` and `resize` events (rAF-throttled) and a `ResizeObserver` on `document.body` so it re-evaluates after the lab widget or markdown changes the document height.
- Glyph:
  - Within 240px of bottom: `↑` (label "Scroll to top" / "跳到頁面頂部" / "跳到页面顶部")
  - Anywhere else: `↓` (label "Scroll to bottom" / "跳到頁面底部" / "跳到页面底部")
- Click → `window.scrollTo({ top, behavior: smooth })`, falls back to `auto` when `prefers-reduced-motion: reduce`.

Verified live:
- At top of `/en/chapters/ch02` → button shows `↓` with "Scroll to bottom" ✓
- Scrolled to bottom → button shows `↑` with "Scroll to top" ✓
- Click while at bottom → smooth scroll back to top → button flips to `↓` ✓

## `<html lang>` behaviour

- Root layout sets `lang="zh-Hant"` (zh-TW default).
- `/[locale]/layout.tsx` renders `<LangAttr>` (a tiny client component) that updates `document.documentElement.lang` to `zh-Hant` / `zh-Hans` / `en` based on the URL locale after hydration.
- `suppressHydrationWarning` is set on `<html>` to silence the SSR-vs-client mismatch warning.

Verified: `document.documentElement.lang === "en"` on `/en`, `"zh-Hans"` on `/zh-CN`.

## Per-locale strings verified live

### `/en/chapters/ch02`
- Topbar brand: "RLHF (zh-TW)" / "Reinforcement Learning from Human Feedback"
- Aria prev/next: "Previous chapter: 第 1 章　導論" / "Next chapter: 第 3 章　訓練總覽"
- Locale switcher present, "English" highlighted
- TOC heading: "On this page"
- Sidebar TOC: 3 items, anchors `#sec-0/1/2`
- Pager: "← Previous" / "Next →"
- Page jump button at bottom-right
- Image URLs: `/assets/figures/...` (absolute path so they resolve under any locale)
- Lab widget interactive

### `/zh-CN`
- Eyebrow: "简体中文全译本 · 互动版"
- Section headings: "章节", "附录与文献"
- Card badges: "互动实验"
- Card hrefs locale-prefixed: `/zh-CN/chapters/ch01`
- Locale switcher "简体中文" highlighted
- `<html lang="zh-Hans">`

### `/` (zh-TW default)
- All chrome unchanged (no locale switcher on home is a no-op since it's the default)
- Card hrefs: `/chapters/ch01` (no prefix)
- Locale switcher in top strip shows all 3 options

## Files added

```
src/i18n/
├── config.ts                       LOCALES, DEFAULT_LOCALE, isLocale, LOCALE_HTML_LANG
├── dictionary.ts                   Dictionary type
├── get-dictionary.ts               server-only loader
└── dictionaries/
    ├── zh-TW.ts
    ├── zh-CN.ts
    └── en.ts

src/components/
├── LocaleSwitcher.tsx              locale picker (server)
├── PageJumpButton.tsx              floating button (client, rAF-throttled + ResizeObserver)
├── LangAttr.tsx                    sets document.documentElement.lang post-mount
├── HomeContent.tsx                 shared home body
├── HomeTopBar.tsx                  slim topbar for home (locale picker only)
├── ChapterContent.tsx              shared chapter body
└── (existing components refactored to take `dict` + `locale`)

src/app/
├── [locale]/
│   ├── layout.tsx                  renders <LangAttr>; notFound() on bad locale
│   ├── page.tsx                    locale home (with generateMetadata)
│   └── chapters/[slug]/page.tsx    locale chapter (with generateMetadata)
```

## Files modified

- `src/app/layout.tsx` — added `suppressHydrationWarning` to `<html>`
- `src/app/page.tsx` — delegates to `HomeContent locale={DEFAULT_LOCALE}`
- `src/app/chapters/[slug]/page.tsx` — delegates to `ChapterContent`
- `src/components/{Topbar,Toc,Pager,SiteFooter,ChapterCard,ChapterGrid,HeroSection,GhStar}.tsx` — accept `locale` + `dict` props
- `src/lib/content.ts` — switched from hardcoded `href` strings to `slug` so cards can build locale-aware URLs; section headings now keyed (`sectionsHeading` / `appendicesHeading`) and resolved from `dict.home`
- `src/types/index.ts` — `ChapterItem.href` → `slug`, `SectionGroup.heading` → `headingKey`
- `src/app/globals.css` — added `.locale-switcher`, `.page-jump`, `.topbar-home` styles

## Known limitations

- **Lab widget UI** is hardcoded in the original site's vendor JS — it stays in zh-TW even when locale is en/zh-CN. Out of scope; would require translating each widget script.
- **Chapter markdown content** (the actual prose) stays in zh-TW across all locales per the user's plan.
- **No Accept-Language sniff** — visitors land on the default (`/`) regardless of browser language, and must click to switch. The user explicitly chose this to avoid surprise redirects.
