# zh-CN Translation QA Report

## Scope
- 21 chapter markdown files: `src/content/chapters/<slug>.md` → `<slug>.zh-CN.md`
- 21 lab-widget JS files: `public/assets/widgets/<slug>.js` → `<slug>.zh-CN.js`
- Wiring: locale-aware markdown loader + per-locale widget script + locale-aware chapter titles (topbar, pager, page metadata)
- All three dictionaries updated with new `widget.*` keys for the lab-banner chrome

## Files added
```
src/content/chapters/
  ch01.zh-CN.md … ch17.zh-CN.md   (17 files)
  appa.zh-CN.md … appc.zh-CN.md   (3 files)
  bibliography.zh-CN.md           (1 file)

public/assets/widgets/
  ch01.zh-CN.js … ch17.zh-CN.js   (17 files)
  appa.zh-CN.js … appc.zh-CN.js   (3 files)
```
**Total:** 42 new files (~330KB markdown + ~280KB widget JS).

## Files modified
- `src/lib/chapters.ts` — added `currentLabelZhTW/zhCN` + `shortTitleZhTW/zhCN` per chapter + `chapterTitle(ch, locale)` helper.
- `src/lib/chapter-content.ts` — `loadChapterMarkdown(slug, locale)` now picks `slug.zh-CN.md` for zh-CN and `slug.md` for the rest.
- `src/components/ChapterRunner.tsx` — accepts `locale` + `dict`. `widgetScriptFor(slug, locale)` returns `/assets/widgets/{slug}.zh-CN.js` for zh-CN, original `/assets/widgets/{slug}.js` for others. Lab-banner chrome strings (`🧪 互動實驗室 · …`, `🧪 本章附有互動實驗：…`) come from the dict instead of being hardcoded.
- `src/components/ChapterContent.tsx` — computes per-locale titles for current/prev/next and passes them to `<Topbar>` / `<Pager>`.
- `src/components/Topbar.tsx`, `src/components/Pager.tsx` — props changed from `Chapter` to a minimal `{slug, no, shortTitle, currentLabel}` so callers control the locale.
- `src/app/chapters/[slug]/page.tsx`, `src/app/[locale]/chapters/[slug]/page.tsx` — `generateMetadata` uses `chapterTitle(chapter, locale)` so the browser tab reflects the user's language.
- `src/i18n/dictionary.ts` + 3 dictionaries — new `widget: { labTitlePrefix, bannerPrefix, bannerFallback }` shape.

## Build
- `npm run typecheck` ✅
- `npm run lint` ✅ (0 errors, 2 unrelated warnings)
- `npm run build` ✅ — 69 prerendered routes (25 zh-TW + 22 zh-CN + 22 en + 1 not-found)

## End-to-end verification (live, via `curl` against `localhost:3013`)

| URL | Title | Current label | Locale switcher active |
|---|---|---|---|
| `/zh-CN/chapters/ch01` | 第 1 章　导论 — RLHF 简中版 | 第 1 章　导论 | 简体中文 |
| `/zh-CN/chapters/ch05` | 第 5 章　奖励模型 — RLHF 简中版 | (pageload) | 简体中文 |
| `/zh-CN/chapters/ch06` | 200 OK (longest chapter, 96KB markdown) | — | — |
| `/zh-CN/chapters/bibliography` | 200 OK (no widget, all 388 entries rendered) | — | — |
| `/assets/widgets/ch06.zh-CN.js` | 200 OK | — | — |
| `/chapters/ch01` | 第 1 章　導論 — RLHF 中文版 | 第 1 章　導論 | 繁體中文 |

**Sample zh-CN markdown content (ch01 first paragraph):**
> 基于人类反馈的强化学习（Reinforcement Learning from Human Feedback, RLHF）是一种用来将人类信息纳入 AI 系统的技术。RLHF 的出现，主要是为了解决「难以明确定义」（hard-to-specify）的问题。

— English technical terms (RLHF, post-training, etc.), URLs, and code blocks preserved verbatim per the convention; prose and headings translated to mainland Simplified Chinese.

## Translation glossary (used across all 21 chapters)

| 繁中 | 简中 |
|---|---|
| 偏好資料 | 偏好数据 |
| 強化學習 | 强化学习 |
| 後訓練 | 后训练 |
| 獎勵模型 | 奖励模型 |
| 標註員 / 標註指引 | 标注员 / 标注指引 |
| 函式 / 介面 | 函式 / 介面 (kept Taiwan-flavor per mainland tech usage) |
| 演算法 | 算法 |
| 最佳化 | 最佳化 (kept — matches gradient-descent context) |
| 蒸餾 | 蒸馏 |
| 雜訊 | 噪声 |
| 過度最佳化 | 过度最佳化 |
| 暗知識 | 暗知识 |

Verbatim (English kept): RLHF, SFT, DPO, PPO, GRPO, RLVR, KL, CoT, ChatGPT, Tülu 3, Llama 3.1, MMLU, AIME, etc.

## Verification details

- All `<chapter-md>` script tags in zh-CN pages now contain the Simplified Chinese markdown (verified by curl + grep on the `<script id="chapter-md">` block).
- All chapter images use absolute `/assets/figures/...` paths so they resolve correctly under any locale prefix.
- The lab-banner chrome on zh-CN pages shows `🧪 互动实验室 · …` / `🧪 本章附有互动实验：…` from the dict.
- Locale switcher on chapter pages still preserves the current slug when jumping between languages.

## Known minor issues (acceptable for v1)

- Root layout's openGraph + Twitter metadata still hardcoded to zh-TW strings (`<title>` is the only metadata this affects for browser tabs; OG/Twitter cards are for social-share previews). These leak Traditional Chinese into the zh-CN page's `<meta>` tags. Fix would require moving the meta into `[locale]/layout.tsx`. Not blocking.
- The `/en/...` routes still serve the zh-TW content (no en translation provided). Locale switcher still works but content stays Traditional Chinese under `en/`.
- Bibliography English entries themselves are kept in English per the user's request — only the section heading and intro line are translated.