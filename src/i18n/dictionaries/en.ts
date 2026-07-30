import type { Dictionary } from "../dictionary";

const dict: Dictionary = {
  meta: {
    siteName: "RLHF Book",
    siteTagline: "Reinforcement Learning from Human Feedback",
  },
  topbar: {
    brandPrimary: "RLHF Book",
    brandSecondary: "Reinforcement Learning from Human Feedback",
    prevAriaTpl: "Previous chapter: {title}",
    nextAriaTpl: "Next chapter: {title}",
  },
  hero: {
    eyebrow: "Traditional Chinese translation · Interactive edition",
    bylinePrefix: "Maintained by the ",
    bylineSuffix: " (Taiwan) — an unofficial community translation.",
    intro:
      "By Nathan Lambert. A focused, hands-on introduction to RLHF and post-training for language models: from instruction tuning and reward modeling to PPO/GRPO, DPO, rejection sampling, and reasoning models. Each chapter ships with an interactive lab to play with the idea directly.",
    githubAria: "GitHub repository",
    stats: {
      chapters: "chapters",
      appendices: "appendices",
      figures: "figures",
      labs: "interactive labs",
    },
  },
  home: {
    sectionsHeading: "Chapters",
    appendicesHeading: "Appendices & references",
  },
  card: {
    interactiveBadge: "Interactive",
  },
  toc: {
    heading: "On this page",
  },
  pager: {
    prevDir: "← Previous",
    nextDir: "Next →",
  },
  pageFoot: {
    intro:
      "This site is an unofficial community translation maintained by ",
    cta: " (Taiwan), with the original author's awareness (rlhf-book#472), based on Nathan Lambert's Reinforcement Learning from Human Feedback (rlhfbook.com, 2026-07-01 edition).",
    translatedFrom:
      "Released under CC BY-NC-SA 4.0 — for study and research only; no commercial use.",
    license: " — released under CC BY-NC-SA 4.0.",
    bookLink: " · Please consider buying a copy of the ",
  },
  pageJump: {
    topLabel: "Scroll to top",
    bottomLabel: "Scroll to bottom",
  },
  widget: {
    labTitlePrefix: "🧪 Interactive lab · ",
    bannerPrefix: "🧪 This chapter has an interactive lab: ",
    bannerFallback: "open the lab",
  },
  langSwitcher: {
    aria: "Switch language",
  },
};

export default dict;
