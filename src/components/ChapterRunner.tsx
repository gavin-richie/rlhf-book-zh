"use client";

import { useEffect } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  slug: string;
  locale: Locale;
  dict: Dictionary;
  /** Markdown source for the page; injected as <script type="text/markdown">. */
  markdown: string;
  /**
   * Per-chapter bibliography entries lifted verbatim from the upstream EN
   * Pandoc output. Only populated for the Chinese-locale chapters (where
   * the markdown uses `[@key]` style). Empty array = no bibliography.
   */
  bibliographyHtml?: string;
};

/**
 * Replaces the original site's one-shot `assets/app.js` orchestrator so we
 * can re-run the rendering pipeline every time the user navigates between
 * chapters (Next.js client-side route changes don't reload the page, so the
 * DOM mutation done by app.js doesn't get a second chance).
 *
 * Vendor libraries still come from `/assets/*` and load exactly once per
 * page session — but their *call sites* run anew on every slug change.
 */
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

/** Locales that have translated widget JS files alongside the original. */
function widgetScriptFor(slug: string, locale: Locale): string {
  if (locale === "zh-CN" || locale === "zh-Hans") {
    return `/assets/widgets/${slug}.zh-CN.js`;
  }
  return `/assets/widgets/${slug}.js`;
}

/**
 * Strip YAML frontmatter from markdown. Tolerant of CRLF line endings and a
 * leading HTML license comment that precedes the `---` opening delimiter
 * (the upstream .en.md / .zh-Hans.md files start with `<!-- ... -->` then a
 * blank line, then `---`).
 */
function stripFrontmatter(md: string): string {
  const m = md.match(/^[\s\S]*?---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return md;
  return md.slice(m[0].length).replace(/^\r?\n/, "");
}

/**
 * Strip Pandoc/Quarto figure attributes like `{#fig:slug}` that follow an
 * image line. We keep the image line itself intact; the slug is stashed so
 * the corresponding `<img>` can get `id="fig:slug"` after marked parses.
 */
type FigureSpec = { slug: string; alt: string; src: string };
function extractFigureSpecs(md: string): { md: string; specs: FigureSpec[] } {
  const specs: FigureSpec[] = [];
  // Match `![alt](src){#fig:slug}` plus any trailing Quarto attributes such as
  // `data-dark-src="…"`, `width=66%`, `.center`. The `([^}]*)` consumes any
  // extra attribute text so the entire `{#fig:…}` block is removed from the
  // markdown — without it, captions show the raw `{#fig:slug}` text on the page.
  const re =
    /!\[([^\]]*)\]\(([^)]+)\)\{#fig:([a-zA-Z0-9_-]+)([^}]*)\}/g;
  const out = md.replace(re, (_m, alt: string, src: string, slug: string) => {
    specs.push({ alt, src, slug });
    return `![${alt}](${src})`;
  });
  return { md: out, specs };
}

/**
 * Collect `$$…$$ {#eq:slug}` equation anchors so we can number `@eq:slug`
 * cross-refs later. The `{#eq:slug}` text is stripped from the markdown so it
 * doesn't leak as plain prose — but the equation itself is left intact so the
 * existing mathstash / KaTeX pipeline still picks it up.
 */
function extractEquationSpecs(md: string): { md: string; slugs: string[] } {
  const slugs: string[] = [];
  // Only strip the trailing `{#eq:slug}` (and the whitespace just before it).
  // The `$$…$$` math block itself must remain in the markdown so mathstash
  // and KaTeX can pick it up.
  const re = /\s*\{#eq:([a-zA-Z0-9_-]+)\}/g;
  const out = md.replace(re, (_m, slug: string) => {
    slugs.push(slug);
    return "";
  });
  return { md: out, slugs };
}

/**
 * Collect Pandoc fenced-div table-wrap blocks (`::: {.table-wrap}` … `:::`)
 * and any standalone `{#tbl:slug}` anchors. The fenced divs are stripped
 * entirely so `:::` doesn't leak; the inner table is left for marked.
 * Captures heading-tail `{#id}` anchors so we can re-apply them as `id=`
 * attributes post-marked.
 */
function extractTableAndHeadingSpecs(md: string): {
  md: string;
  tblSlugs: string[];
  headingSlugMap: Map<string, string>;
} {
  const tblSlugs: string[] = [];
  const headingSlugMap = new Map<string, string>();

  // 1) Strip fenced-div wrappers `::: {.table-wrap}` … `:::` (non-greedy).
  let out = md.replace(
    /^::: *\{[^}]*\}[\s\S]*?^:::\s*$/gm,
    () => "",
  );

  // 2) Capture heading-tail `{#id}` (any level).
  out = out.replace(
    /^(#{1,6}\s+.+?)\s*\{#([a-zA-Z0-9_-]+)\}\s*$/gm,
    (_m, heading: string, slug: string) => {
      headingSlugMap.set(heading.trim(), slug);
      return heading;
    },
  );

  // 3) Capture standalone `Table: … {#tbl:slug}` lines and other `{#tbl:slug}`.
  out = out.replace(/\{#tbl:([a-zA-Z0-9_-]+)\}/g, (_m, slug: string) => {
    tblSlugs.push(slug);
    return "";
  });

  return { md: out, tblSlugs, headingSlugMap };
}

/**
 * Generic strip of orphan Pandoc/Quarto attribute braces (`{#any-key}`) left
 * in body text after the targeted extractors above. Skips fence-protected
 * segments (code blocks and inline code).
 */
function stripOrphanQuartoAnchors(md: string): string {
  const segments = md.split(/(```[\s\S]*?```|`[^`\n]*`)/g);
  return segments
    .map((seg, i) => {
      if (i % 2 === 1) return seg; // code segments preserved
      return seg.replace(/\{#[a-zA-Z0-9_-]+\}/g, "");
    })
    .join("");
}

/**
 * Convert `@fig:` / `@eq:` / `@tbl:` cross-refs to numbered anchor links
 * using the per-chapter encounter order recorded by the spec extractors.
 */
function numberCrossRefs(
  md: string,
  figMap: Map<string, number>,
  eqMap: Map<string, number>,
  tblMap: Map<string, number>,
): string {
  const segments = md.split(/(```[\s\S]*?```|`[^`\n]*`)/g);
  return segments
    .map((seg, i) => {
      if (i % 2 === 1) return seg;
      return seg
        .replace(/@fig:([a-zA-Z0-9_-]+)/g, (m, slug: string) => {
          const n = figMap.get(slug);
          return n != null ? `<a href="#fig-${slug}">${n}</a>` : m;
        })
        .replace(/@eq:([a-zA-Z0-9_-]+)/g, (m, slug: string) => {
          const n = eqMap.get(slug);
          return n != null ? `<a href="#eq-${slug}">${n}</a>` : m;
        })
        .replace(/@tbl:([a-zA-Z0-9_-]+)/g, (m, slug: string) => {
          const n = tblMap.get(slug);
          return n != null ? `<a href="#tbl-${slug}">${n}</a>` : m;
        });
    })
    .join("");
}

/**
 * Port of `assets/app.js` — callable any number of times to render the
 * current chapter into `#content`.
 */
function renderCurrentChapter(dict: Dictionary, bibliographyHtml?: string) {
  const mdEl = document.getElementById("chapter-md");
  const content = document.getElementById("content");
  if (!mdEl || !content) return;

  let md = mdEl.textContent ?? "";
  // Same fixups the upstream app.js does, in order:
  // 1) Defensive: even though we already escape `</script` before injection.
  md = md.replaceAll("</script", "<\\/script");

  // Strip YAML frontmatter (handles CRLF + leading HTML license comment).
  md = stripFrontmatter(md);

  // 2) Rewrite figure paths to absolute /assets/ URLs. The upstream markdown
  //    uses relative `images/...` paths, and our pipeline keeps the page route
  //    relative — so under `/<locale>/chapters/...` the rewritten relative URLs
  //    would mistakenly resolve to `/<locale>/assets/...` or `images/...`.
  //    Rewrite `images/` → `/assets/en-figures/`.
  md = md.replaceAll("../webapp/assets/", "/assets/");
  md = md.replaceAll('images/', '/assets/en-figures/');

  // 3) Quarto / Pandoc attribute cleanup. Three passes in order:
  //    a) collect `{#tbl:slug}` and strip fenced-div wrappers;
  //    b) collect equation anchors and strip them from after `$$…$$`;
  //    c) collect heading-tail `{#id}` and strip them; then strip orphans.
  const { md: tableMd, tblSlugs, headingSlugMap } =
    extractTableAndHeadingSpecs(md);
  const { md: eqMd, slugs: eqSlugs } = extractEquationSpecs(tableMd);
  const stripped = stripOrphanQuartoAnchors(eqMd);

  // 4) Quarto-style figure specs: stash `{#fig:slug}` anchors so we can
  //    re-attach them to the rendered <img>; convert `@fig:slug` to links.
  const { md: withoutFigs, specs } = extractFigureSpecs(stripped);

  // 5) Build cross-reference maps and convert @fig/@eq/@tbl → anchor links.
  const figMap = new Map<string, number>();
  specs.forEach((s, i) => figMap.set(s.slug, i + 1));
  const eqMap = new Map<string, number>();
  eqSlugs.forEach((slug, i) => eqMap.set(slug, i + 1));
  const tblMap = new Map<string, number>();
  tblSlugs.forEach((slug, i) => tblMap.set(slug, i + 1));
  md = numberCrossRefs(withoutFigs, figMap, eqMap, tblMap);

  // 4) Stash inline math so `marked` doesn't trip over LaTeX _ and *.
  const mathStore: string[] = [];
  const stash = (s: string) => {
    mathStore.push(s);
    return `⦀M${mathStore.length - 1}⦀`;
  };
  const segments = md.split(/(```[\s\S]*?```|`[^`\n]*`)/g);
  md = segments
    .map((seg: string, i: number) => {
      if (i % 2 === 1) return seg; // code segments preserved
      return seg
        .replace(/\$\$([\s\S]+?)\$\$/g, (m: string) => stash(m))
        .replace(/\$(?!\s)((?:\\.|[^$\n\\])+?)(?<!\s)\$/g, (m: string) => stash(m));
    })
    .join("");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rawHtml = (window as any).marked.parse(md, { mangle: false }) as string;
  const html = rawHtml.replace(/⦀M(\d+)⦀/g, (_match: string, i: string) =>
    mathStore[+i]
      .replace(/\{#[a-zA-Z0-9_-]+\}/g, "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;"),
  );

  content.innerHTML = html;

  // 5) After marked: attach id="fig-…"> to the figures that match the spec
  //    order. We match by the rewritten absolute image src.
  const imgs = content.querySelectorAll<HTMLImageElement>("img");
  let specIdx = 0;
  imgs.forEach((img) => {
    while (specIdx < specs.length) {
      const spec = specs[specIdx];
      const expectedSrc = spec.src.startsWith("/")
        ? spec.src
        : `/assets/en-figures/${spec.src.replace(/^.*?images\//, "")}`;
      if (img.getAttribute("src") === expectedSrc || img.getAttribute("alt") === spec.alt) {
        img.id = `fig-${spec.slug}`;
        specIdx++;
        return;
      }
      specIdx++;
    }
  });

  // 6) Apply heading and table ids collected pre-marked.
  if (headingSlugMap.size > 0) {
    content.querySelectorAll<HTMLHeadingElement>("h1, h2, h3, h4, h5, h6").forEach((h) => {
      if (h.id) return;
      const text = (h.textContent ?? "").trim();
      const slug = headingSlugMap.get(text);
      if (slug) h.id = slug;
    });
  }
  if (tblMap.size > 0) {
    const tables = content.querySelectorAll<HTMLTableElement>("table");
    tables.forEach((tbl, i) => {
      if (tbl.id) return;
      // Match by encounter order with the tblSlug list. There may be fewer
      // <table>s than tblSlugs (e.g. some tbl slugs came from caption-only
      // references with no real table), so we stop at the smaller of the two.
      const slug = tblSlugs[i];
      if (slug) tbl.id = `tbl-${slug}`;
    });
  }

  // 7) Quarto-style citations: `[@key]` → numbered <span class="citation">.
  //    First pass: build the map of key → display number in encounter order.
  const citationMap = new Map<string, number>();
  const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  const citeRe = /\[@([a-zA-Z0-9_-]+)\]/g;
  while ((n = walker.nextNode())) {
    const text = n.textContent ?? "";
    citeRe.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = citeRe.exec(text)) !== null) {
      const key = m[1];
      if (!citationMap.has(key)) citationMap.set(key, citationMap.size + 1);
    }
  }
  // Second pass: rewrite each citation. We must rebuild text nodes so
  // marked HTML stays valid.
  if (citationMap.size > 0) {
    const tw = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
    const targets: Text[] = [];
    while ((n = tw.nextNode())) {
      if (citeRe.test(n.textContent ?? "")) targets.push(n as Text);
      citeRe.lastIndex = 0;
    }
    for (const t of targets) {
      const text = t.textContent ?? "";
      const frag = document.createDocumentFragment();
      let last = 0;
      citeRe.lastIndex = 0;
      let mm: RegExpExecArray | null;
      while ((mm = citeRe.exec(text)) !== null) {
        if (mm.index > last) frag.appendChild(document.createTextNode(text.slice(last, mm.index)));
        const key = mm[1];
        const num = citationMap.get(key) ?? 0;
        const span = document.createElement("span");
        span.className = "citation";
        span.setAttribute("data-cites", key);
        const a = document.createElement("a");
        a.href = `#ref-${key}`;
        a.setAttribute("role", "doc-biblioref");
        a.textContent = `[${num}]`;
        span.appendChild(a);
        frag.appendChild(span);
        last = mm.index + mm[0].length;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      t.parentNode?.replaceChild(frag, t);
    }
  }

  // 7) Append bibliography block if the caller passed one.
  if (bibliographyHtml && bibliographyHtml.trim().length > 0) {
    const heading = document.createElement("h1");
    heading.className = "unnumbered";
    heading.id = "bibliography";
    heading.textContent = "参考文献";
    content.appendChild(heading);

    const wrap = document.createElement("div");
    wrap.id = "refs";
    wrap.className = "references csl-bib-body";
    wrap.setAttribute("data-entry-spacing", "0");
    wrap.setAttribute("role", "list");
    wrap.innerHTML = bibliographyHtml;
    content.appendChild(wrap);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderMath = (window as any).renderMathInElement;
  if (renderMath) {
    renderMath(content, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ],
      throwOnError: false,
    });
  }

  // Mount the per-chapter widget into the lab section if it exists.
  const lab = document.getElementById("lab");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const widget = (window as any).ChapterWidget as
    | { title?: string; intro?: string; render: (root: HTMLElement) => void }
    | undefined;

  if (lab && widget) {
    lab.hidden = false;
    const titleEl = lab.querySelector(".lab-title");
    if (titleEl && widget.title) {
      titleEl.textContent = `${dict.widget.labTitlePrefix}${widget.title}`;
    }
    const introEl = document.getElementById("lab-intro");
    if (introEl && widget.intro) {
      introEl.className = "lab-intro";
      introEl.textContent = widget.intro;
    }
    const banner = document.getElementById("lab-banner");
    if (banner) {
      banner.className = "lab-banner";
      banner.innerHTML = `${dict.widget.bannerPrefix}<a href="#lab">${
        widget.title || dict.widget.bannerFallback
      } ↓</a>`;
    }
    try {
      widget.render(document.getElementById("lab-root")!);
    } catch (err) {
      console.error("[chapter] widget render failed:", err);
      lab.hidden = true;
    }
  } else if (lab) {
    lab.hidden = true;
    const banner = document.getElementById("lab-banner");
    if (banner) {
      banner.className = "lab-banner";
      banner.hidden = true;
    }
  }
}

export function ChapterRunner({
  slug,
  locale,
  dict,
  markdown,
  bibliographyHtml,
}: Props) {
  useEffect(() => {
    let cancelled = false;

    // 1) Inject the new chapter's markdown into the script tag.
    const mdEl = document.getElementById("chapter-md");
    if (mdEl) mdEl.textContent = markdown.replaceAll("</script", "<\\/script");

    // 2) Clear any previous chapter's rendered DOM (TOC, content, lab).
    document.getElementById("content")?.replaceChildren();
    const toc = document.querySelector(".toc ol");
    if (toc) toc.replaceChildren();
    const labRoot = document.getElementById("lab-root");
    if (labRoot) labRoot.replaceChildren();
    const labIntro = document.getElementById("lab-intro");
    if (labIntro) labIntro.textContent = "";
    const banner = document.getElementById("lab-banner");
    if (banner) {
      banner.className = "";
      banner.replaceChildren();
    }
    // Reset previous chapter's lab title so it doesn't linger.
    const labTitleEl = document.querySelector(".lab .lab-title");
    if (labTitleEl) labTitleEl.textContent = "";
    const labSection = document.getElementById("lab");
    if (labSection) labSection.hidden = true;

    // 3) Load pipeline + chapter widget (idempotent across chapter changes).
    (async () => {
      try {
        loadStyle("/assets/katex/katex.min.css");
        await loadScript("/assets/marked.min.js");
        await loadScript("/assets/katex/katex.min.js");
        await loadScript("/assets/katex/auto-render.min.js");
        // Widget is optional (bibliography has none).
        const ok = await loadScript(widgetScriptFor(slug, locale));
        if (ok) {
          // Give the widget script a tick to register window.ChapterWidget.
          await new Promise((r) => setTimeout(r, 0));
        }
        if (!cancelled) renderCurrentChapter(dict, bibliographyHtml);
      } catch (err) {
        if (!cancelled) console.error("[chapter]", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [slug, locale, dict, markdown, bibliographyHtml]);

  return null;
}