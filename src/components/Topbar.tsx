import { GhStar } from "./GhStar";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import Link from "next/link";

/**
 * Title and short title are pre-computed by the caller (using
 * `chapterTitle(chapter, locale)`) so they match the active locale.
 */
type ChapterTitle = { slug: string; no: string; shortTitle: string };

type Props = {
  current: { slug: string; no: string; shortTitle: string; currentLabel: string };
  prev: ChapterTitle | null;
  next: ChapterTitle | null;
  locale: Locale;
  dict: Dictionary;
  /** Path of the current chapter (without the locale prefix). */
  chapterSlug?: string;
};

export function Topbar({ current, prev, next, locale, dict, chapterSlug }: Props) {
  return (
    <header className="topbar">
      <Link className="brand" href={withLocale("/", locale)}>
        {dict.topbar.brandPrimary}<span>{dict.topbar.brandSecondary}</span>
      </Link>
      <nav className="chapnav">
        {prev ? (
          <Link
            href={withLocale(`/chapters/${prev.slug}`, locale)}
            aria-label={dict.topbar.prevAriaTpl.replace(
              "{title}",
              `${prev.no}　${prev.shortTitle}`,
            )}
          >
            ← {prev.no}
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
        <span className="chapnav-current">{current.currentLabel}</span>
        {next ? (
          <Link
            href={withLocale(`/chapters/${next.slug}`, locale)}
            aria-label={dict.topbar.nextAriaTpl.replace(
              "{title}",
              `${next.no}　${next.shortTitle}`,
            )}
          >
            {next.no} →
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}
        <LocaleSwitcher locale={locale} chapterSlug={chapterSlug ?? null} dict={dict} />
        <ThemeToggle />
        <GhStar />
      </nav>
    </header>
  );
}

/** Prefix non-default locales (e.g. `/en/chapters/foo`); default is unprefixed. */
export function withLocale(path: string, locale: Locale): string {
  // Path is assumed to start with "/".
  if (locale === "zh-TW") return path;
  return `/${locale}${path === "/" ? "" : path}`;
}