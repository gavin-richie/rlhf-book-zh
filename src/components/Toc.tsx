"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionary";

type TocItem = { id: string; text: string; tag: "h2" | "h3" };

type Props = { dict: Dictionary };

/**
 * Sidebar TOC. The actual heading IDs (e.g. `sec-3`) are populated by the
 * site's original /assets/app.js pipeline AFTER our React page mounts, so
 * this component observes `#content` and re-collects headings whenever
 * children change. Once the headings exist, it sets up an
 * IntersectionObserver to mirror the original site's active-section
 * scroll-spy.
 */
export function Toc({ dict }: Props) {
  const [items, setItems] = useState<TocItem[]>([]);

  useEffect(() => {
    const content = document.getElementById("content");
    if (!content) return;

    const collect = (): HTMLElement[] => {
      const heads = content.querySelectorAll<HTMLElement>("h2, h3");
      const list: TocItem[] = [];
      heads.forEach((h, i) => {
        if (!h.id) h.id = `sec-${i}`;
        list.push({
          id: h.id,
          text: h.textContent ?? "",
          tag: h.tagName.toLowerCase() as "h2" | "h3",
        });
      });
      setItems(list);
      return [...heads];
    };

    const setupSpy = (heads: HTMLElement[]) => {
      if (!heads.length) return null;
      const links = () => document.querySelectorAll<HTMLAnchorElement>(".toc a");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = (entry.target as HTMLElement).id;
            links().forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-10% 0px -75% 0px" },
      );
      heads.forEach((h) => io.observe(h));
      return io;
    };

    let spy = setupSpy(collect());

    const mo = new MutationObserver(() => {
      if (spy) return;
      spy = setupSpy(collect());
    });
    mo.observe(content, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      spy?.disconnect();
    };
  }, []);

  return (
    <aside className="sidebar">
      <nav className="toc" id="toc-nav">
        <h2>{dict.toc.heading}</h2>
        <ol>
          {items.map((it) => (
            <li key={it.id} className={it.tag === "h3" ? "toc-h3" : ""}>
              <a href={`#${it.id}`}>{it.text.replace(/（[^）]*）$/, "")}</a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
