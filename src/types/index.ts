export type ChapterItem = {
  /** Chapter index label, e.g. "第 1 章", "附錄 A", "參考文獻". */
  no: string;
  /** Traditional Chinese title — preserved across locales for the book translation. */
  zh: string;
  /** English subtitle. */
  en: string;
  /** Short description; zh-TW flavor (UI chrome around it can still localize). */
  desc: string;
  /** URL slug (without locale prefix). */
  slug: string;
  /** Whether to show the localized "interactive" badge in the top-right. */
  interactive?: boolean;
  /** Whether the card is currently disabled (greyed-out, not clickable). */
  disabled?: boolean;
};

export type SectionGroup = {
  /** Key into `Dictionary.home` used to render this section's heading. */
  headingKey: "sectionsHeading" | "appendicesHeading";
  /** Cards rendered inside this section. */
  items: ChapterItem[];
};
