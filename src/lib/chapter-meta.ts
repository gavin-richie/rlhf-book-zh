/**
 * Per-chapter metadata extracted from the upstream `book/chapters/<slug>.md`
 * frontmatter. Used by `ChapterHeaderBadges` to render the YouTube lecture
 * pill(s) and a "View on GitHub" pill at the top of each English chapter.
 *
 * Source: https://github.com/natolambert/rlhf-book
 */
export type LectureLink = {
  /** Full YouTube URL (with the playlist + index query). */
  video: string;
  /** Human-readable label, e.g. "Lecture 5: The Rise of Reasoning Models". */
  label: string;
};

export type ChapterMeta = {
  /** Per-chapter lectures listed in the source frontmatter. Empty array = none. */
  lectures: LectureLink[];
  /** Upstream filename used to build the per-chapter "View Source" URL. */
  upstreamFile: string;
};

export const REPO_BASE = "https://github.com/natolambert/rlhf-book";

/** Build the canonical "View Source" link for a given upstream filename. */
export function repoSourceUrl(upstreamFile: string): string {
  return `${REPO_BASE}/blob/main/book/chapters/${upstreamFile}`;
}

/**
 * Map our slugs to upstream chapter filenames on `natolambert/rlhf-book`.
 * The bibliography lives in no standalone file (the source has no
 * `/c/bibliography/` page) — its content is embedded per-chapter in the
 * rendered HTML.
 */
export const UPSTREAM_FILE: Record<string, string> = {
  ch01: "01-introduction.md",
  ch02: "02-related-works.md",
  ch03: "03-training-overview.md",
  ch04: "04-instruction-tuning.md",
  ch05: "05-reward-models.md",
  ch06: "06-policy-gradients.md",
  ch07: "07-reasoning.md",
  ch08: "08-direct-alignment.md",
  ch09: "09-rejection-sampling.md",
  ch10: "10-preferences.md",
  ch11: "11-preference-data.md",
  ch12: "12-synthetic-data.md",
  ch13: "13-tools.md",
  ch14: "14-over-optimization.md",
  ch15: "15-regularization.md",
  ch16: "16-evaluation.md",
  ch17: "17-product.md",
  appa: "appendix-a-definitions.md",
  appb: "appendix-b-style.md",
  appc: "appendix-c-practical.md",
};

export const CHAPTER_META: Record<string, ChapterMeta> = {
  ch01: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=MMDNaeIFVy8&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=2", label: "Lecture 0: Prerequisites" },
      { video: "https://www.youtube.com/watch?v=o6l6tJQgUg4&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=2", label: "Lecture 1: Overview (Chapters 1–3)" },
    ],
    upstreamFile: UPSTREAM_FILE.ch01,
  },
  ch02: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=MMDNaeIFVy8&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=2", label: "Lecture 0: Prerequisites" },
      { video: "https://www.youtube.com/watch?v=o6l6tJQgUg4&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=2", label: "Lecture 1: Overview (Chapters 1–3)" },
    ],
    upstreamFile: UPSTREAM_FILE.ch02,
  },
  ch03: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=MMDNaeIFVy8&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=2", label: "Lecture 0: Prerequisites" },
      { video: "https://www.youtube.com/watch?v=o6l6tJQgUg4&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=2", label: "Lecture 1: Overview (Chapters 1–3)" },
    ],
    upstreamFile: UPSTREAM_FILE.ch03,
  },
  ch04: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=4gIwiSPmQkU&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=3", label: "Lecture 2: IFT, Reward Modeling, Rejection Sampling (Chap. 4, 5, & 9)" },
    ],
    upstreamFile: UPSTREAM_FILE.ch04,
  },
  ch05: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=4gIwiSPmQkU&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=3", label: "Lecture 2: IFT, Reward Modeling, Rejection Sampling (Chap. 4, 5, & 9)" },
    ],
    upstreamFile: UPSTREAM_FILE.ch05,
  },
  ch06: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=K_Sj_-1BUMM&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=4", label: "Lecture 3: Understanding Policy Gradient Algorithms for RL on LLMs" },
      { video: "https://www.youtube.com/watch?v=i-AIMpZHgeg&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=5", label: "Lecture 4: Implementing RL Algorithms for LLMs" },
    ],
    upstreamFile: UPSTREAM_FILE.ch06,
  },
  ch07: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=o4AB5xHIDdM&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=7", label: "Lecture 5: The Rise of Reasoning Models" },
    ],
    upstreamFile: UPSTREAM_FILE.ch07,
  },
  ch08: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=6g6b4gvO-y0&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=8", label: "Lecture 6: Direct Preference Optimization" },
    ],
    upstreamFile: UPSTREAM_FILE.ch08,
  },
  ch09: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=4gIwiSPmQkU&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=3", label: "Lecture 2: IFT, Reward Modeling, Rejection Sampling (Chap. 4, 5, & 9)" },
    ],
    upstreamFile: UPSTREAM_FILE.ch09,
  },
  ch10: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=Y2tv5vuaxFs&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=13", label: 'Lecture 8: On "Preferences" and Preference Data' },
    ],
    upstreamFile: UPSTREAM_FILE.ch10,
  },
  ch11: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=Y2tv5vuaxFs&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=13", label: 'Lecture 8: On "Preferences" and Preference Data' },
    ],
    upstreamFile: UPSTREAM_FILE.ch11,
  },
  ch12: {
    lectures: [
      { video: "https://www.youtube.com/watch?v=6nyJ8y8ghsE&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y&index=10", label: "Lecture 7: Synthetic Data and Modern Post-training Methods" },
    ],
    upstreamFile: UPSTREAM_FILE.ch12,
  },
  ch13: { lectures: [], upstreamFile: UPSTREAM_FILE.ch13 },
  ch14: { lectures: [], upstreamFile: UPSTREAM_FILE.ch14 },
  ch15: { lectures: [], upstreamFile: UPSTREAM_FILE.ch15 },
  ch16: { lectures: [], upstreamFile: UPSTREAM_FILE.ch16 },
  ch17: { lectures: [], upstreamFile: UPSTREAM_FILE.ch17 },
  appa: { lectures: [], upstreamFile: UPSTREAM_FILE.appa },
  appb: { lectures: [], upstreamFile: UPSTREAM_FILE.appb },
  appc: { lectures: [], upstreamFile: UPSTREAM_FILE.appc },
};

export function getChapterMeta(slug: string): ChapterMeta {
  return (
    CHAPTER_META[slug] ?? {
      lectures: [],
      upstreamFile: UPSTREAM_FILE[slug] ?? "",
    }
  );
}