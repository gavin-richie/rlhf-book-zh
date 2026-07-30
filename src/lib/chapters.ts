import type { Locale } from "@/i18n/config";

export type Chapter = {
  slug: string;
  /** Display number, e.g. "第 1 章" / "附錄 A" / "參考文獻" for zh locales; "Chapter 1" / "Appendix A" / "References" for en. */
  no: string;
  /** English-only counterpart of `no` (e.g. "Chapter 1"). Falls back to `no` for en if unset. */
  noEn?: string;
  /** Full chapter title in zh-TW (used by default-locale pages). */
  currentLabelZhTW: string;
  /** Full chapter title in zh-CN (used on /zh-CN/* pages). */
  currentLabelZhCN: string;
  /** Full chapter title in en (used on /en/* pages; mirrors upstream rlhfbook.com titles). */
  currentLabelEn: string;
  /** Short title for prev/next pager labels, zh-TW. */
  shortTitleZhTW: string;
  /** Short title for prev/next pager labels, zh-CN. */
  shortTitleZhCN: string;
  /** Short title for prev/next pager labels, en. */
  shortTitleEn: string;
  href: string;
};

/**
 * Pick the chapter title + number appropriate to the current locale.
 */
export function chapterTitle(c: Chapter, locale: Locale): {
  current: string;
  short: string;
  no: string;
} {
  if (locale === "zh-CN" || locale === "zh-Hans") {
    return { current: c.currentLabelZhCN, short: c.shortTitleZhCN, no: c.no };
  }
  if (locale === "en") {
    return { current: c.currentLabelEn, short: c.shortTitleEn, no: c.noEn ?? c.no };
  }
  return { current: c.currentLabelZhTW, short: c.shortTitleZhTW, no: c.no };
}

const SLUGS = [
  "ch01", "ch02", "ch03", "ch04", "ch05", "ch06", "ch07", "ch08", "ch09", "ch10",
  "ch11", "ch12", "ch13", "ch14", "ch15", "ch16", "ch17",
  "appa", "appb", "appc", "bibliography",
] as const;

export const CHAPTERS: Chapter[] = [
  { slug: "ch01", no: "第 1 章", noEn: "Chapter 1", currentLabelZhTW: "第 1 章　導論", currentLabelZhCN: "第 1 章　导论", currentLabelEn: "Introduction", shortTitleZhTW: "導論", shortTitleZhCN: "导论", shortTitleEn: "Introduction", href: "/chapters/ch01" },
  { slug: "ch02", no: "第 2 章", noEn: "Chapter 2", currentLabelZhTW: "第 2 章　RLHF 簡史", currentLabelZhCN: "第 2 章　RLHF 简史", currentLabelEn: "A Tiny History of RLHF", shortTitleZhTW: "RLHF 簡史", shortTitleZhCN: "RLHF 简史", shortTitleEn: "A Tiny History of RLHF", href: "/chapters/ch02" },
  { slug: "ch03", no: "第 3 章", noEn: "Chapter 3", currentLabelZhTW: "第 3 章　訓練總覽", currentLabelZhCN: "第 3 章　训练总览", currentLabelEn: "Training Overview", shortTitleZhTW: "訓練總覽", shortTitleZhCN: "训练总览", shortTitleEn: "Training Overview", href: "/chapters/ch03" },
  { slug: "ch04", no: "第 4 章", noEn: "Chapter 4", currentLabelZhTW: "第 4 章　指令微調", currentLabelZhCN: "第 4 章　指令微调", currentLabelEn: "Instruction Fine-Tuning", shortTitleZhTW: "指令微調", shortTitleZhCN: "指令微调", shortTitleEn: "Instruction Fine-Tuning", href: "/chapters/ch04" },
  { slug: "ch05", no: "第 5 章", noEn: "Chapter 5", currentLabelZhTW: "第 5 章　獎勵模型", currentLabelZhCN: "第 5 章　奖励模型", currentLabelEn: "Reward Modeling", shortTitleZhTW: "獎勵模型", shortTitleZhCN: "奖励模型", shortTitleEn: "Reward Modeling", href: "/chapters/ch05" },
  { slug: "ch06", no: "第 6 章", noEn: "Chapter 6", currentLabelZhTW: "第 6 章　強化學習", currentLabelZhCN: "第 6 章　强化学习", currentLabelEn: "Reinforcement Learning", shortTitleZhTW: "強化學習", shortTitleZhCN: "强化学习", shortTitleEn: "Reinforcement Learning", href: "/chapters/ch06" },
  { slug: "ch07", no: "第 7 章", noEn: "Chapter 7", currentLabelZhTW: "第 7 章　推理與推論時擴展", currentLabelZhCN: "第 7 章　推理与推论时扩展", currentLabelEn: "Reasoning and Inference-Time Scaling", shortTitleZhTW: "推理與推論時擴展", shortTitleZhCN: "推理与推论时扩展", shortTitleEn: "Reasoning and Inference-Time Scaling", href: "/chapters/ch07" },
  { slug: "ch08", no: "第 8 章", noEn: "Chapter 8", currentLabelZhTW: "第 8 章　直接對齊演算法", currentLabelZhCN: "第 8 章　直接对齐算法", currentLabelEn: "Direct-Alignment Algorithms", shortTitleZhTW: "直接對齊演算法", shortTitleZhCN: "直接对齐算法", shortTitleEn: "Direct-Alignment Algorithms", href: "/chapters/ch08" },
  { slug: "ch09", no: "第 9 章", noEn: "Chapter 9", currentLabelZhTW: "第 9 章　拒絕採樣", currentLabelZhCN: "第 9 章　拒绝采样", currentLabelEn: "Rejection Sampling", shortTitleZhTW: "拒絕採樣", shortTitleZhCN: "拒绝采样", shortTitleEn: "Rejection Sampling", href: "/chapters/ch09" },
  { slug: "ch10", no: "第 10 章", noEn: "Chapter 10", currentLabelZhTW: "第 10 章　偏好的本質", currentLabelZhCN: "第 10 章　偏好的本质", currentLabelEn: "The Nature of Preferences", shortTitleZhTW: "偏好的本質", shortTitleZhCN: "偏好的本质", shortTitleEn: "The Nature of Preferences", href: "/chapters/ch10" },
  { slug: "ch11", no: "第 11 章", noEn: "Chapter 11", currentLabelZhTW: "第 11 章　偏好資料", currentLabelZhCN: "第 11 章　偏好数据", currentLabelEn: "Preference Data", shortTitleZhTW: "偏好資料", shortTitleZhCN: "偏好数据", shortTitleEn: "Preference Data", href: "/chapters/ch11" },
  { slug: "ch12", no: "第 12 章", noEn: "Chapter 12", currentLabelZhTW: "第 12 章　合成資料與蒸餾", currentLabelZhCN: "第 12 章　合成数据与蒸馏", currentLabelEn: "Synthetic Data & Distillation", shortTitleZhTW: "合成資料與蒸餾", shortTitleZhCN: "合成数据与蒸馏", shortTitleEn: "Synthetic Data & Distillation", href: "/chapters/ch12" },
  { slug: "ch13", no: "第 13 章", noEn: "Chapter 13", currentLabelZhTW: "第 13 章　工具使用與函式呼叫", currentLabelZhCN: "第 13 章　工具使用与函数调用", currentLabelEn: "Tool Use and Function Calling", shortTitleZhTW: "工具使用與函式呼叫", shortTitleZhCN: "工具使用与函数调用", shortTitleEn: "Tool Use and Function Calling", href: "/chapters/ch13" },
  { slug: "ch14", no: "第 14 章", noEn: "Chapter 14", currentLabelZhTW: "第 14 章　過度最佳化", currentLabelZhCN: "第 14 章　过度优化", currentLabelEn: "Over-Optimization", shortTitleZhTW: "過度最佳化", shortTitleZhCN: "过度优化", shortTitleEn: "Over-Optimization", href: "/chapters/ch14" },
  { slug: "ch15", no: "第 15 章", noEn: "Chapter 15", currentLabelZhTW: "第 15 章　正則化", currentLabelZhCN: "第 15 章　正则化", currentLabelEn: "Regularization", shortTitleZhTW: "正則化", shortTitleZhCN: "正则化", shortTitleEn: "Regularization", href: "/chapters/ch15" },
  { slug: "ch16", no: "第 16 章", noEn: "Chapter 16", currentLabelZhTW: "第 16 章　評估", currentLabelZhCN: "第 16 章　评估", currentLabelEn: "Evaluation", shortTitleZhTW: "評估", shortTitleZhCN: "评估", shortTitleEn: "Evaluation", href: "/chapters/ch16" },
  { slug: "ch17", no: "第 17 章", noEn: "Chapter 17", currentLabelZhTW: "第 17 章　打造模型性格與產品", currentLabelZhCN: "第 17 章　打造模型性格与产品", currentLabelEn: "Crafting Model Character and Products", shortTitleZhTW: "打造模型性格與產品", shortTitleZhCN: "打造模型性格与产品", shortTitleEn: "Crafting Model Character and Products", href: "/chapters/ch17" },
  { slug: "appa", no: "附錄 A", noEn: "Appendix A", currentLabelZhTW: "附錄 A　定義", currentLabelZhCN: "附录 A　定义", currentLabelEn: "Appendix A: Definitions", shortTitleZhTW: "定義 Definitions", shortTitleZhCN: "定义 Definitions", shortTitleEn: "Definitions", href: "/chapters/appa" },
  { slug: "appb", no: "附錄 B", noEn: "Appendix B", currentLabelZhTW: "附錄 B　不只是「風格」", currentLabelZhCN: "附录 B　不只是「风格」", currentLabelEn: 'Appendix B: Beyond "Just Style"', shortTitleZhTW: "不只是「風格」", shortTitleZhCN: "不只是「风格」", shortTitleEn: 'Beyond "Just Style"', href: "/chapters/appb" },
  { slug: "appc", no: "附錄 C", noEn: "Appendix C", currentLabelZhTW: "附錄 C　實務議題", currentLabelZhCN: "附录 C　实务议题", currentLabelEn: "Appendix C: Practical Issues", shortTitleZhTW: "實務議題", shortTitleZhCN: "实务议题", shortTitleEn: "Practical Issues", href: "/chapters/appc" },
  { slug: "bibliography", no: "參考文獻", noEn: "References", currentLabelZhTW: "參考文獻", currentLabelZhCN: "参考文献", currentLabelEn: "Bibliography", shortTitleZhTW: "參考文獻", shortTitleZhCN: "参考文献", shortTitleEn: "Bibliography", href: "/chapters/bibliography" },
];

export function findChapter(slug: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.slug === slug);
}

export function chapterNeighbors(slug: string): {
  prev: Chapter | null;
  next: Chapter | null;
} {
  const i = CHAPTERS.findIndex((c) => c.slug === slug);
  if (i < 0) return { prev: null, next: null };
  return {
    prev: i > 0 ? CHAPTERS[i - 1] : null,
    next: i < CHAPTERS.length - 1 ? CHAPTERS[i + 1] : null,
  };
}

export const ALL_SLUGS = SLUGS;