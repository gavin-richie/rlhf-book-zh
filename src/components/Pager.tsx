import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { withLocale } from "./Topbar";

/**
 * Pre-localized chapter reference for pager rendering. The caller is
 * responsible for picking the right title via `chapterTitle(chapter, locale)`.
 */
type ChapterTitle = { slug: string; no: string; shortTitle: string };

type Props = {
  prev: ChapterTitle | null;
  next: ChapterTitle | null;
  locale: Locale;
  dict: Dictionary;
};

export function Pager({ prev, next, locale, dict }: Props) {
  if (!prev && !next) return null;
  return (
    <nav className="pager">
      {prev ? (
        <a
          href={withLocale(`/chapters/${prev.slug}`, locale)}
          aria-label={dict.topbar.prevAriaTpl.replace(
            "{title}",
            `${prev.no}　${prev.shortTitle}`,
          )}
        >
          <div className="dir">{dict.pager.prevDir}</div>
          <div className="ttl">
            {prev.no}　{prev.shortTitle}
          </div>
        </a>
      ) : (
        <span aria-hidden="true" />
      )}
      {next ? (
        <a
          href={withLocale(`/chapters/${next.slug}`, locale)}
          className="next"
          aria-label={dict.topbar.nextAriaTpl.replace(
            "{title}",
            `${next.no}　${next.shortTitle}`,
          )}
        >
          <div className="dir">{dict.pager.nextDir}</div>
          <div className="ttl">
            {next.no}　{next.shortTitle}
          </div>
        </a>
      ) : (
        <span aria-hidden="true" />
      )}
    </nav>
  );
}