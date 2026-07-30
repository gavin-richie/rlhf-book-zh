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
 * Strip YAML frontmatter from markdown. Returns the body without the
 * --- ... --- wrapper.
 */
function stripFrontmatter(md: string): string {
  const yml = md.match(/^---\n([\s\S]*?)\n---/);
  if (yml) return md.slice(yml[0].length).trimStart();
  return md;
}

/**
 * Escape HTML to prevent XSS in frontmatter values.
 */
function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * Port of `assets/app.js` — callable any number of times to render the
 * current chapter into `#content`.
 */
function renderCurrentChapter(dict: Dictionary) {
  const mdEl = document.getElementById("chapter-md");
  const content = document.getElementById("content");
  if (!mdEl || !content) return;

  let md = mdEl.textContent ?? "";
  // Same fixups the upstream app.js does, in order:
  // 1) Defensive: even though we already escape `</script` before injection.
  md = md.replaceAll("</script", "<\\/script");

  // Strip YAML frontmatter
  md = stripFrontmatter(md);

  // 2) Rewrite figure paths to absolute /assets/ URLs. The upstream markdown
  //    uses relative `images/...` paths, and our pipeline keeps the page route
  //    relative — so under `/<locale>/chapters/...` the rewritten relative URLs
  //    would mistakenly resolve to `/<locale>/assets/...` or `images/...`.
  //    Rewrite `images/` → `/assets/en-figures/`.
  md = md.replaceAll("../webapp/assets/", "/assets/");
  md = md.replaceAll('images/', '/assets/en-figures/');

  // Stash inline math so `marked` doesn't trip over LaTeX _ and *.
  const mathStore: string[] = [];
  const stash = (s: string) => {
    mathStore.push(s);
    return `⦀M${mathStore.length - 1}⦀`;
  };
  const segments = md.split(/(```[\s\S]*?```|`[^`\n]*`)/g);
  md = segments
    .map((seg, i) => {
      if (i % 2 === 1) return seg; // code segments preserved
      return seg
        .replace(/\$\$([\s\S]+?)\$\$/g, (m) => stash(m))
        .replace(/\$(?!\s)((?:\\.|[^$\n\\])+?)(?<!\s)\$/g, (m) => stash(m));
    })
    .join("");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const html = (window as any).marked.parse(md, { mangle: false });

  // Resolve lecture items from frontmatter — parse directly from raw markdown
  const lectures: { video: string; label: string }[] = [];
  const rawMd = mdEl.textContent ?? "";
  const pairRe = /video:\s*"([^"]*)"\s*\n\s*label:\s*"([^"]*)"/g;
  let pm: RegExpExecArray | null;
  while ((pm = pairRe.exec(rawMd)) !== null) {
    lectures.push({ video: pm[1], label: pm[2] });
  }

  // Build chapter badges HTML (lectures, prev/next, GitHub stars)
  const badges: string[] = [];

  // Lecture badges
  for (const lec of lectures) {
    badges.push(
      `<a class="badge badge--lecture" href="${esc(lec.video)}" target="_blank" rel="noopener"><svg class="badge__ico" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>${esc(lec.label)}</a>`,
    );
  }

  // Prev/Next chapter badges
  for (const dir of ["prev", "next"] as const) {
    const titleRe = new RegExp(`${dir}-chapter:\\s*"([^"]*)"`, "i");
    const urlRe = new RegExp(`${dir}-url:\\s*"([^"]*)"`, "i");
    const titleMatch = rawMd.match(titleRe);
    const urlMatch = rawMd.match(urlRe);
    if (titleMatch && urlMatch) {
      badges.push(
        `<a class="badge badge--nav badge--${dir}" href="${esc(urlMatch[1])}"><span class="badge__dir">${dir === "prev" ? "←" : "→"}</span>${esc(titleMatch[1])}</a>`,
      );
    }
  }

  // GitHub stars badge
  const starsUrl =
    "https://img.shields.io/github/stars/ai-twinkle/rlhf-book-zh-tw?style=flat-square&logo=github&label=Stars&color=blue";
  badges.push(
    `<a class="badge badge--stars" href="https://github.com/ai-twinkle/rlhf-book-zh-tw" target="_blank" rel="noopener"><img src="${starsUrl}" alt="GitHub stars" style="height:20px;vertical-align:middle"/></a>`,
  );

  // Build final content: badges prepended, then markdown HTML
  const badgeHtml = badges.length > 0 ? `<div class="chapter-badges">${badges.join("")}</div>` : "";

  content.innerHTML =
    badgeHtml +
    html
      .replace(/⦀M(\d+)⦀/g, (_match: string, i: string) =>
        mathStore[+i]
          .replace(/\{#[a-zA-Z0-9_-]+\}/g, "")
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;"),
      );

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

export function ChapterRunner({ slug, locale, dict, markdown }: Props) {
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
        if (!cancelled) renderCurrentChapter(dict);
      } catch (err) {
        if (!cancelled) console.error("[chapter]", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [slug, locale, dict, markdown]);

  return null;
}