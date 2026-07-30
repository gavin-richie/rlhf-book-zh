"use client";

import { useEffect, useState } from "react";

const REPO = "ai-twinkle/rlhf-book-zh-tw";
const STORAGE_KEY = `ghstars:${REPO}`;
const TTL_MS = 60 * 60 * 1000;

type CachedStars = { n: number; t: number };

function formatCount(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

export function GhStar() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const cached = JSON.parse(raw) as CachedStars;
        if (cached && Date.now() - cached.t < TTL_MS) {
          queueMicrotask(() => {
            if (!cancelled) setCount(cached.n);
          });
          return () => {
            cancelled = true;
          };
        }
      }
    } catch {
      // ignore
    }

    fetch(`https://api.github.com/repos/${REPO}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data.stargazers_count !== "number") return;
        setCount(data.stargazers_count);
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              n: data.stargazers_count,
              t: Date.now(),
            } satisfies CachedStars),
          );
        } catch {
          // ignore
        }
      })
      .catch(() => {
        // silent
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <a
      className="gh-star"
      href={`https://github.com/${REPO}`}
      target="_blank"
      rel="noreferrer noopener"
      data-gh-repo={REPO}
    >
      <span className="star-ico">★</span>
      <span className="gh-label">Star</span>
      <b className="gh-count" hidden={count === null}>
        {count !== null ? formatCount(count) : ""}
      </b>
    </a>
  );
}
