import Link from "next/link";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  /** Chapter title to show in the topbar (e.g. "Reasoning and Inference-Time Scaling"). */
  title: string;
  locale: Locale;
  /** Slug of the current chapter so the locale switcher preserves it. */
  chapterSlug?: string;
  dict: Dictionary;
};

/**
 * Slim topbar for English chapter pages. Per the source design, the
 * chapter-page header shows only the book brand, the current chapter title,
 * and the language switcher — no prev/next pager (those live in the article
 * footer). The locale switcher is at the right.
 *
 * The switcher reuses the same `<LocaleSwitcher>` component as the Chinese
 * topbars so chapter-page URLs always carry the current slug across locales.
 */
export function EnglishTopbar({ title, locale, chapterSlug, dict }: Props) {
  return (
    <header className="english-chapter-topbar">
      <Link className="english-chapter-topbar-brand" href="/en">
        <strong>RLHF Book</strong>
        <span>Reinforcement Learning from Human Feedback</span>
      </Link>
      <h1 className="english-chapter-topbar-title">{title}</h1>
      <LocaleSwitcher
        locale={locale}
        chapterSlug={chapterSlug ?? null}
        dict={dict}
      />
      <ThemeToggle />
    </header>
  );
}