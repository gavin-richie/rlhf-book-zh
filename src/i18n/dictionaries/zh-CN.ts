import type { Dictionary } from "../dictionary";

const dict: Dictionary = {
  meta: {
    siteName: "RLHF 简中版",
    siteTagline: "从人类反馈中强化学习",
  },
  topbar: {
    brandPrimary: "RLHF 中文版",
    brandSecondary: "从人类反馈中强化学习",
    prevAriaTpl: "上一章：{title}",
    nextAriaTpl: "下一章：{title}",
  },
  hero: {
    eyebrow: "简体中文全译本 · 互动版",
    bylinePrefix: "由台湾 ",
    bylineSuffix: " 翻译维护的非官方社群翻译版本。",
    intro:
      "Nathan Lambert 著。一本聚焦语言模型的 RLHF 与后训练（post-training）简明导论：从指令微调、奖励模型，到 PPO／GRPO、DPO、拒绝采样与推理模型。每一章都附有互动实验，边玩边懂核心概念。",
    githubAria: "GitHub repository",
    stats: {
      chapters: "章节",
      appendices: "附录",
      figures: "插图",
      labs: "互动实验",
    },
  },
  home: {
    sectionsHeading: "章节",
    appendicesHeading: "附录与文献",
  },
  card: {
    interactiveBadge: "互动实验",
  },
  toc: {
    heading: "本章目录",
  },
  pager: {
    prevDir: "← 上一章",
    nextDir: "下一章 →",
  },
  pageFoot: {
    intro:
      "本站为 Twinkle AI Community（台湾）的非官方社群翻译（unofficial community translation），已获原作者知悉（rlhf-book#472）",
    cta: "，译自 Nathan Lambert,《Reinforcement Learning from Human Feedback》（rlhfbook.com，2026-07-01 版）",
    translatedFrom: "· 依 CC BY-NC-SA 4.0 授权翻译，仅供学习研究、不得作商业用途",
    license: "· 依 CC BY-NC-SA 4.0",
    bookLink: " · 支持原作者请购买实体书 · ",
  },
  pageJump: {
    topLabel: "跳到页面顶部",
    bottomLabel: "跳到页面底部",
  },
  widget: {
    labTitlePrefix: "🧪 互动实验室 · ",
    bannerPrefix: "🧪 本章附有互动实验：",
    bannerFallback: "前往实验室",
  },
  langSwitcher: {
    aria: "切换语言",
  },
};

export default dict;
