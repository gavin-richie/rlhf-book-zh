"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionary";

type Props = { dict: Dictionary };

const EDGE_PX = 240; // distance from top/bottom at which the button shows

export function PageJumpButton({ dict }: Props) {
  const [mode, setMode] = useState<"top" | "bottom">("bottom");
  const tickingRef = useRef(false);

  useEffect(() => {
    const compute = () => {
      tickingRef.current = false;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const viewport = window.innerHeight;
      const docHeight = doc.scrollHeight;

      const distanceToBottom = docHeight - (scrollTop + viewport);

      // If we're within EDGE_PX of the bottom, offer "↑" to jump to top.
      // Anywhere else (top or middle), offer "↓" to jump to bottom.
      const next: "top" | "bottom" =
        distanceToBottom <= EDGE_PX ? "top" : "bottom";
      setMode(next);
    };

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      window.requestAnimationFrame(compute);
    };

    // Initial state.
    compute();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Watch body for size changes — important because the chapter markdown
    // is rendered asynchronously after first paint (the doc grows from
    // ~viewport-tall to ~3990px without any window scroll happening), and
    // we need to refresh the button label.
    const ro = new ResizeObserver(() => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      window.requestAnimationFrame(compute);
    });
    ro.observe(document.body);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
    };
  }, []);

  const handleClick = () => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document.documentElement;
    const target = mode === "top" ? 0 : doc.scrollHeight;
    window.scrollTo({
      top: target,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const label = mode === "top" ? dict.pageJump.topLabel : dict.pageJump.bottomLabel;
  const glyph = mode === "top" ? "↑" : "↓";

  return (
    <button
      type="button"
      className="page-jump"
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      <span aria-hidden="true">{glyph}</span>
    </button>
  );
}
