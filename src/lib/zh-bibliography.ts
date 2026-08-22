import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * One `<div class="csl-entry">` lifted verbatim from the upstream Pandoc
 * output. We keep the inner csl-left-margin / csl-right-inline markup so the
 * Chinese pages get identical CSL styling without re-rendering BibTeX.
 */
export type BibliographyEntry = {
  /** Citation key, e.g. "christiano2017deep" (matches `id="ref-key"`). */
  id: string;
  /** Raw inner HTML of the `<div class="csl-entry">` (excluding wrapper). */
  html: string;
};

/**
 * Parse the per-chapter bibliography block out of the Pandoc-rendered EN
 * HTML at `src/content/en-rendered/<slug>.html`.
 *
 * Each `<div id="ref-<key>" class="csl-entry" role="listitem">` is captured
 * as a `BibliographyEntry`. We only keep the *inner* CSL markup so the
 * caller can re-wrap it in a fresh `<div class="csl-entry" role="listitem"
 * id="ref-<key>">…</div>` on the Chinese side.
 */
export function readBibliographyEntries(slug: string): BibliographyEntry[] {
  const file = path.join(
    process.cwd(),
    "src",
    "content",
    "en-rendered",
    `${slug}.html`,
  );
  let raw: string;
  try {
    raw = readFileSync(file, "utf-8");
  } catch {
    return [];
  }

  // Capture each <div ... class="csl-entry" role="listitem">…</div> block.
  // We use a non-greedy match bounded by the closing `</div>` for the entry;
  // since csl-entry blocks don't nest, this is safe. The trailing `<\/div>`
  // inside the capture group is the `csl-right-inline` close — without it
  // the lifted inner HTML is malformed and the browser flattens the layout.
  const re =
    /<div\s+id="ref-([a-zA-Z0-9_-]+)"\s+class="csl-entry"\s+role="listitem">([\s\S]*?<\/div>)\s*<\/div>/g;
  const entries: BibliographyEntry[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    entries.push({ id: m[1], html: m[2].trim() });
  }
  return entries;
}