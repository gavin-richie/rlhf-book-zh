import { findChapter, chapterTitle } from "@/lib/chapters";
import type { ChapterItem } from "@/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { withLocale } from "./Topbar";

type Props = {
  item: ChapterItem;
  locale: Locale;
  dict: Dictionary;
};

export function ChapterCard({ item, locale, dict }: Props) {
  const classes = ["card"];
  if (item.disabled) classes.push("disabled");
  const href = withLocale(`/chapters/${item.slug}`, locale);

  // Pull the localized short title from chapters.ts so each locale gets
  // its own vocabulary. Falls back to item.zh (the zh-TW form) if the
  // chapter isn't in the registry yet.
  const ch = findChapter(item.slug);
  const short = ch ? chapterTitle(ch, locale).short : item.zh;
  const english = ch?.shortTitleEn ?? item.en;
  const ariaTitle = ch
    ? `${ch.no} ${short}`
    : `${item.no} ${item.zh} ${item.en}`;

  return (
    <a
      href={href}
      className={classes.join(" ")}
      aria-label={ariaTitle}
    >
      {item.interactive && (
        <span className="badge">{dict.card.interactiveBadge}</span>
      )}
      <span className="no">{item.no}</span>
      <span className="zh">{short}</span>
      <span className="en">{english}</span>
      <span className="desc">{item.desc}</span>
    </a>
  );
}
