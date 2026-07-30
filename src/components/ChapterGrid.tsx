import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import type { ChapterItem } from "@/types";
import { ChapterCard } from "./ChapterCard";
import { CHAPTERS } from "@/lib/chapters";
import type { Chapter } from "@/lib/chapters";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

type SectionGroup = {
  headingKey: "sectionsHeading" | "appendicesHeading";
  items: ChapterItem[];
};

/** Pick the right Chinese title for a chapter based on locale. */
function chapterZhTitle(ch: Chapter, locale: Locale): string {
  switch (locale) {
    case "zh-CN":
      return ch.currentLabelZhCN;
    case "zh-Hans":
      // zh-Hans uses the same Simplified Chinese titles as zh-CN
      return ch.currentLabelZhCN;
    case "en":
      return ch.currentLabelEn;
    default:
      // zh-TW (default)
      return ch.currentLabelZhTW;
  }
}

function buildGroups(locale: Locale): SectionGroup[] {
  const mainChapters: ChapterItem[] = [];
  const appendices: ChapterItem[] = [];

  for (const ch of CHAPTERS) {
    const zhTitle = chapterZhTitle(ch, locale);
    const item: ChapterItem = {
      no: ch.no,
      zh: zhTitle,
      en: ch.currentLabelEn,
      desc: "",
      slug: ch.slug,
      interactive: ch.slug !== "bibliography",
      disabled: ch.slug === "bibliography",
    };
    if (ch.slug === "bibliography" || ch.slug.startsWith("appa") || ch.slug.startsWith("appb") || ch.slug.startsWith("appc")) {
      appendices.push(item);
    } else {
      mainChapters.push(item);
    }
  }

  return [
    { headingKey: "sectionsHeading", items: mainChapters },
    { headingKey: "appendicesHeading", items: appendices },
  ];
}

export function ChapterGrid({ locale, dict }: Props) {
  const groups = buildGroups(locale);
  return (
    <section className="grid-wrap">
      {groups.map((group) => (
        <div key={group.headingKey}>
          <h2>{dict.home[group.headingKey]}</h2>
          <div className="chapter-grid">
            {group.items.map((item) => (
              <ChapterCard
                key={`${group.headingKey}-${item.slug}`}
                item={item}
                locale={locale}
                dict={dict}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}