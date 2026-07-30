"use client";

import { useEffect } from "react";

const LOADED = new Set<string>();

function loadScript(src: string): Promise<boolean> {
  if (LOADED.has(src)) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    let settled = false;
    const ok = () => { if (settled) return; settled = true; LOADED.add(src); resolve(true); };
    const fail = () => { if (settled) return; settled = true; LOADED.add(src); resolve(false); };
    s.onload = ok;
    s.onerror = fail;
    document.head.appendChild(s);
  });
}

function loadStyle(href: string): void {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  document.head.appendChild(l);
}

/**
 * For English chapter pages, typeset the raw LaTeX in the rendered HTML
 * (the Pandoc emitter we used writes `\(...\)` / `\[...\]` as text inside
 * `<span class="math inline|display">`). KaTeX auto-render is loaded once.
 */
export function EnglishRunner() {
  useEffect(() => {
    const run = async () => {
      loadStyle("/assets/katex/katex.min.css");
      const katexLoaded = await loadScript("/assets/katex/katex.min.js");
      const autoRenderLoaded = await loadScript("/assets/katex/auto-render.min.js");
      if (!katexLoaded || !autoRenderLoaded) {
        console.warn("[EnglishRunner] KaTeX scripts failed to load");
        return;
      }
      const prose = document.getElementById("content");
      if (!prose) return;

      // Step 1: Decode HTML entities so KaTeX sees raw symbols like `>` instead of `&gt;`.
      // This is necessary because Pandoc renders LaTeX with HTML-escaped symbols.
      // Walk all text nodes and decode entities.
      const allTextNodes: Text[] = [];
      const textFilter = (node: Node): node is Text =>
        node.nodeType === Node.TEXT_NODE && !!node.textContent?.includes("&");
      const queue: Node[] = [prose];
      while (queue.length > 0) {
        const current = queue.shift()!;
        for (const child of current.childNodes) {
          if (textFilter(child)) {
            allTextNodes.push(child as Text);
          } else if (child.nodeType === Node.ELEMENT_NODE) {
            queue.push(child);
          }
        }
      }
      for (const t of allTextNodes) {
        t.textContent = t.textContent
          .replaceAll("&gt;", ">")
          .replaceAll("&lt;", "<")
          .replaceAll("&amp;", "&")
          .replaceAll("&#62;", ">")
          .replaceAll("&#60;", "<")
          .replaceAll("&#38;", "&");
      }

      // Step 2: Render math with ALL common delimiters.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const renderMath = (window as any).renderMathInElement;
      if (!renderMath) return;
      renderMath(prose, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          // Pandoc uses \[...\] and \(...\) for display/inline math.
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
      });
    };
    run().catch(() => {
      // KaTeX optional — fall back to raw LaTeX if anything fails.
    });
  }, []);

  return null;
}
