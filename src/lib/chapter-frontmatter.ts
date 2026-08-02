import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/config";

export type ChapterFrontmatter = {
  searchTitle: string;
  metaDescription: string;
};

function candidateFiles(slug: string, locale: Locale): string[] {
  switch (locale) {
    case "zh-TW":
      return [`${slug}.md`];
    case "zh-CN":
      return [`${slug}.zh-CN.md`, `${slug}.md`];
    case "zh-Hans":
      return [`${slug}.zh-Hans.md`, `${slug}.md`, `${slug}.en.md`];
    case "en":
      return [`${slug}.en.md`, `${slug}.md`];
  }
}

/**
 * Parse the YAML frontmatter from a chapter markdown file.
 *
 * Tolerant of:
 *  - CRLF line endings (the zh-Hans and en source files are CRLF)
 *  - Leading HTML license comment before the `---` opening delimiter
 *  - Quotes around the value (`search-title: "foo"`)
 */
export function readChapterFrontmatter(
  slug: string,
  locale: Locale,
): ChapterFrontmatter {
  for (const name of candidateFiles(slug, locale)) {
    const file = path.join(
      process.cwd(),
      "src",
      "content",
      "chapters",
      name,
    );
    let raw: string;
    try {
      raw = readFileSync(file, "utf-8");
    } catch {
      continue;
    }
    const m = raw.match(/^[\s\S]*?---\r?\n([\s\S]*?)\r?\n---/);
    if (!m) continue;
    const block = m[1];
    const grab = (key: string): string => {
      const re = new RegExp(`^${key}:\\s*"?([^"\\n]*)"?`, "m");
      const r = block.match(re);
      return r ? r[1].trim() : "";
    };
    return {
      searchTitle: grab("search-title"),
      metaDescription: grab("meta-description"),
    };
  }
  return { searchTitle: "", metaDescription: "" };
}