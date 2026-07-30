import type { SectionGroup } from "@/types";

export const SITE = {
  title: "從人類回饋中強化學習",
  titleEn: "Reinforcement Learning from Human Feedback",
  byline: {
    communityName: "Twinkle AI Community",
    communityHref: "https://github.com/ai-twinkle",
  },
  repoHref: "https://github.com/ai-twinkle/rlhf-book-zh-tw",
} as const;

export const STATS = [
  { value: "17" },
  { value: "3" },
  { value: "49" },
  { value: "20" },
] as const;

/**
 * Section groups keyed by i18n keys. The actual heading text is taken
 * from `dict.home.sectionsHeading` / `dict.home.appendicesHeading` so it
 * translates with the UI.
 *
 * `slug` is the chapter's URL slug (e.g. `ch01`, `appa`). Components
 * build the full locale-aware URL from it.
 */
export const SECTIONS: SectionGroup[] = [
  {
    headingKey: "sectionsHeading",
    items: [
      { no: "第 1 章", zh: "導論", en: "Introduction", desc: "RLHF 是什麼、為何誕生、三步驟流程與後訓練的整體直覺。", slug: "ch01", interactive: true },
      { no: "第 2 章", zh: "RLHF 簡史", en: "A Tiny History of RLHF", desc: "從偏好式 RL 的起源、語言模型時代，到 ChatGPT 之後的爆發。", slug: "ch02", interactive: true },
      { no: "第 3 章", zh: "訓練總覽", en: "Training Overview", desc: "問題形式化、RL 設定的調整，與 InstructGPT／Tülu 3／DeepSeek R1 的經典配方。", slug: "ch03", interactive: true },
      { no: "第 4 章", zh: "指令微調", en: "Instruction Fine-Tuning", desc: "聊天模板、指令資料的最佳實務與實作細節。", slug: "ch04", interactive: true },
      { no: "第 5 章", zh: "獎勵模型", en: "Reward Modeling", desc: "Bradley-Terry 模型、架構與實作、ORM／PRM 與 LLM-as-a-judge。", slug: "ch05", interactive: true },
      { no: "第 6 章", zh: "強化學習", en: "Reinforcement Learning", desc: "策略梯度推導、REINFORCE／PPO／GRPO 全家族與實作要點。", slug: "ch06", interactive: true },
      { no: "第 7 章", zh: "推理與推論時擴展", en: "Reasoning & Inference-Time Scaling", desc: "RLVR 的角色、推理模型的起源與訓練慣例。", slug: "ch07", interactive: true },
      { no: "第 8 章", zh: "直接對齊演算法", en: "Direct-Alignment Algorithms", desc: "DPO 的原理與完整推導、數值疑慮與線上／離線之辨。", slug: "ch08", interactive: true },
      { no: "第 9 章", zh: "拒絕採樣", en: "Rejection Sampling", desc: "生成、評分、微調的逐步流程與 Best-of-N 採樣。", slug: "ch09", interactive: true },
      { no: "第 10 章", zh: "偏好的本質", en: "The Nature of Preferences", desc: "從經濟學、哲學到最適控制：偏好與效用的跨領域根源。", slug: "ch10", interactive: true },
      { no: "第 11 章", zh: "偏好資料", en: "Preference Data", desc: "標註介面、排序與評分、資料來源與偏誤陷阱。", slug: "ch11", interactive: true },
      { no: "第 12 章", zh: "合成資料與蒸餾", en: "Synthetic Data & Distillation", desc: "蒸餾、on-policy 師生訓練、AI 回饋與憲法式 AI。", slug: "ch12", interactive: true },
      { no: "第 13 章", zh: "工具使用與函式呼叫", en: "Tool Use & Function Calling", desc: "工具呼叫的生成交織、多步驟推理與 MCP。", slug: "ch13", interactive: true },
      { no: "第 14 章", zh: "過度最佳化", en: "Over-Optimization", desc: "Goodhart 定律、代理目標的質性與量化失控。", slug: "ch14", interactive: true },
      { no: "第 15 章", zh: "正則化", en: "Regularization", desc: "KL 懲罰、隱性正則化，與「SFT 記憶、RL 泛化」。", slug: "ch15", interactive: true },
      { no: "第 16 章", zh: "評估", en: "Evaluation", desc: "提示格式、外部評比為何不可靠、污染與工具鏈。", slug: "ch16", interactive: true },
      { no: "第 17 章", zh: "打造模型性格與產品", en: "Model Character & Products", desc: "性格訓練、persona 向量、模型規格與產品週期。", slug: "ch17", interactive: true },
    ],
  },
  {
    headingKey: "appendicesHeading",
    items: [
      { no: "附錄 A", zh: "定義", en: "Definitions", desc: "全書使用的符號、定義與延伸詞彙表。", slug: "appa", interactive: true },
      { no: "附錄 B", zh: "不只是「風格」", en: "Beyond \"Just Style\"", desc: "為何風格是溝通的載體，以及話多的平衡。", slug: "appb", interactive: true },
      { no: "附錄 C", zh: "實務議題", en: "Practical Issues", desc: "後訓練的運算成本、評估變異與異常任務辨識。", slug: "appc", interactive: true },
      { no: "參考文獻", zh: "參考文獻", en: "Bibliography", desc: "全書引用文獻（保留原文）。", slug: "bibliography", interactive: false },
    ],
  },
];
