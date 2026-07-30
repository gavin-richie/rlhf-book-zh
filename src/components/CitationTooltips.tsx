"use client";

import { useEffect } from "react";

/**
 * Client component for English chapter pages. Walks the rendered HTML:
 *   - Pulls the citation text out of every `<div id="ref-X" class="csl-entry">`
 *     at the bottom of each chapter and indexes it by `ref-X`.
 *   - Finds every inline cite link `<a href="#ref-X">[N]</a>` inside the prose
 *     and wraps it in a positioned `<span class="cite-link-wrap">` that has
 *     a hidden tooltip child. Hovering the link reveals the full citation
 *     text — same hover behaviour as the source Quarto site.
 *
 * Idempotent: if it runs again on the same DOM it skips already-wrapped
 * links, so it's safe to mount in a route that may re-render.
 */
export function CitationTooltips() {
  useEffect(() => {
    const prose = document.getElementById("content");
    if (!prose) return;

    // Step 1: collect references from the bibliography block. The Pandoc
    // render puts them inside `.references.csl-bib-body > .csl-entry[id^="ref-"]`.
    const refs = new Map<string, string>();
    prose
      .querySelectorAll<HTMLElement>(".csl-entry[id^='ref-']")
      .forEach((entry) => {
        const id = entry.id;
        const text = (entry.textContent ?? "").replace(/\s+/g, " ").trim();
        if (id && text) refs.set(id, text);
      });

    if (refs.size === 0) return;

    // Step 2: walk all in-body cite links and wrap each in a hover container.
    prose
      .querySelectorAll<HTMLAnchorElement>("a[href^='#ref-']")
      .forEach((link) => {
        const href = link.getAttribute("href") ?? "";
        const refId = href.startsWith("#") ? href.slice(1) : "";
        if (!refs.has(refId)) return;

        // Skip if we've already wrapped this link (re-runs).
        if (link.parentElement?.classList.contains("cite-link-wrap")) return;

        const wrap = document.createElement("span");
        wrap.className = "cite-link-wrap";
        link.parentNode?.insertBefore(wrap, link);
        wrap.appendChild(link);

        const tip = document.createElement("span");
        tip.className = "cite-tooltip";
        tip.textContent = refs.get(refId) ?? "";
        wrap.appendChild(tip);
      });
  }, []);

  return null;
}
