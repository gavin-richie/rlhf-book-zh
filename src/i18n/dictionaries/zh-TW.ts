import type { Dictionary } from "../dictionary";

const dict: Dictionary = {
  meta: {
    siteName: "RLHF 中文版",
    siteTagline: "從人類回饋中強化學習",
  },
  topbar: {
    brandPrimary: "RLHF 中文版",
    brandSecondary: "從人類回饋中強化學習",
    prevAriaTpl: "上一章：{title}",
    nextAriaTpl: "下一章：{title}",
  },
  hero: {
    eyebrow: "繁體中文全譯本 · 互動版",
    bylinePrefix: "由台灣 ",
    bylineSuffix: " 翻譯維護的非官方社群翻譯版本。",
    intro:
      "Nathan Lambert 著。一本聚焦語言模型的 RLHF 與後訓練（post-training）簡明導論：從指令微調、獎勵模型，到 PPO／GRPO、DPO、拒絕採樣與推理模型。每一章都附有互動實驗，邊玩邊懂核心概念。",
    githubAria: "GitHub repository",
    stats: {
      chapters: "章節",
      appendices: "附錄",
      figures: "插圖",
      labs: "互動實驗",
    },
  },
  home: {
    sectionsHeading: "章節",
    appendicesHeading: "附錄與文獻",
  },
  card: {
    interactiveBadge: "互動實驗",
  },
  toc: {
    heading: "本章目錄",
  },
  pager: {
    prevDir: "← 上一章",
    nextDir: "下一章 →",
  },
  pageFoot: {
    intro:
      "本站為 Twinkle AI Community（台灣）的非官方社群翻譯（unofficial community translation），已獲原作者知悉（rlhf-book#472）",
    cta: "，譯自 Nathan Lambert,《Reinforcement Learning from Human Feedback》（rlhfbook.com，2026-07-01 版）",
    translatedFrom: "· 依 CC BY-NC-SA 4.0 授權翻譯，僅供學習研究、不得作商業用途",
    license: "· 依 CC BY-NC-SA 4.0",
    bookLink: " · 支持原作者請購買實體書 · ",
  },
  pageJump: {
    topLabel: "跳到頁面頂部",
    bottomLabel: "跳到頁面底部",
  },
  widget: {
    labTitlePrefix: "🧪 互動實驗室 · ",
    bannerPrefix: "🧪 本章附有互動實驗：",
    bannerFallback: "前往實驗室",
  },
  langSwitcher: {
    aria: "切換語言",
  },
};

export default dict;
