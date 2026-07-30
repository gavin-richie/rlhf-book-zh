import Link from "next/link";
import { LOCALE_LABELS, LOCALES, type Locale } from "@/i18n/config";

type Props = {
  /** Chapter title to show in the topbar (e.g. "Reasoning and Inference-Time Scaling"). */
  title: string;
  locale: Locale;
};

/**
 * Slim topbar for English chapter pages. Per the source design, the
 * chapter-page header shows only the book brand, the current chapter title,
 * and the language switcher — no prev/next pager (those live in the article
 * footer). The locale switcher is at the right.
 */
export function EnglishTopbar({ title }: Props) {
  return (
    <header className="english-chapter-topbar">
      <Link className="english-chapter-topbar-brand" href="/en">
        <strong>RLHF Book</strong>
        <span>Reinforcement Learning from Human Feedback</span>
      </Link>
      <h1 className="english-chapter-topbar-title">{title}</h1>
      <nav className="chapnav" aria-label="Language">
        {LOCALES.map((l) => (
          <a
            key={l}
            href={l === "en" ? "/en" : l === "zh-TW" ? "/" : `/${l}`}
            aria-current={l === "en" ? "true" : undefined}
            className={l === "en" ? "locale-link active" : "locale-link"}
          >
            {LOCALE_LABELS[l]}
          </a>
        ))}
      </nav>
    </header>
  );
}