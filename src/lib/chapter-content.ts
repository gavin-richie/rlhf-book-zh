import "server-only";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/config";

/**
 * Read a chapter's markdown source for a given locale.
 *
 * File naming:
 *   - `zh-TW` (default) → `slug.md`
 *   - `zh-CN`            → `slug.zh-CN.md` (legacy 逐字 translation of zh-TW)
 *   - `zh-Hans`          → `slug.zh-Hans.md` (new translation sourced from English)
 *   - `en`               → `slug.en.md` (the upstream English translation)
 *
 * If a locale-specific file is missing, falls back to `slug.md` so the page
 * never 404s on missing translations.
 */
export function loadChapterMarkdown(slug: string, locale: Locale): string {
  const candidates: string[] =
    locale === "zh-TW"
      ? [`${slug}.md`]
      : locale === "zh-CN"
        ? [`${slug}.zh-CN.md`, `${slug}.md`]
        : locale === "zh-Hans"
          ? [`${slug}.zh-Hans.md`, `${slug}.md`, `${slug}.en.md`]
          : [`${slug}.en.md`, `${slug}.md`];

  for (const filename of candidates) {
    const file = path.join(process.cwd(), "src", "content", "chapters", filename);
    if (existsSync(file)) return readFileSync(file, "utf-8");
  }
  return "";
}
