import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { LOCALES, LOCALE_LABELS, DEFAULT_LOCALE } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  locale: Locale;
  /** Slug of the current chapter if the user is on a chapter page. */
  chapterSlug: string | null;
  dict: Dictionary;
};

export function LocaleSwitcher({ locale, chapterSlug, dict }: Props) {
  return (
    <nav
      className="locale-switcher"
      aria-label={dict.langSwitcher.aria}
    >
      {LOCALES.map((l) => {
        const href = urlFor(l, chapterSlug);
        const active = l === locale;
        return (
          <Link
            key={l}
            href={href}
            aria-current={active ? "true" : undefined}
            className={active ? "locale-link active" : "locale-link"}
          >
            {LOCALE_LABELS[l]}
          </Link>
        );
      })}
    </nav>
  );
}

/** Build target URL for a given locale preserving the current page (home | chapter). */
function urlFor(locale: Locale, chapterSlug: string | null): string {
  if (chapterSlug) {
    return locale === DEFAULT_LOCALE
      ? `/chapters/${chapterSlug}`
      : `/${locale}/chapters/${chapterSlug}`;
  }
  return locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
}
