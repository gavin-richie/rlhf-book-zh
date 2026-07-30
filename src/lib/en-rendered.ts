import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Read the pre-rendered English HTML for a chapter. These are the cleaned
 * article bodies we fetched from `https://rlhfbook.com/c/<slug>/` and
 * stored in `src/content/en-rendered/<slug>.html`. Each file already has:
 *   - the original site chrome stripped
 *   - relative image paths rewritten to `/assets/en-figures/...`
 *   - heading anchor IDs preserved (for the sidebar TOC)
 *   - citation links to `#ref-<key>` intact (refs are at the bottom of
 *     each chapter file as Pandoc-flavored csl entries)
 *   - equation cross-reference links to `#eq:<label>` intact (anchor targets
 *     for equation refs are added by the runtime math re-rendering pass
 *     in `ChapterRunner`)
 *
 * Returns an empty string if the rendered file doesn't exist (e.g.
 * `bibliography`, which the upstream site has no standalone page for).
 */
export function loadRenderedEnglish(slug: string): string {
  const file = path.join(
    process.cwd(),
    "src",
    "content",
    "en-rendered",
    `${slug}.html`,
  );
  if (!existsSync(file)) return "";
  return readFileSync(file, "utf-8");
}
