import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = { locale: Locale; dict: Dictionary };

/**
 * On the home page there's no chapter topbar, so the locale switcher needs
 * its own minimal strip. Reuses the same `.topbar` / `.locale-switcher`
 * styling.
 */
export function HomeTopBar({ locale, dict }: Props) {
  return (
    <header className="topbar topbar-home">
      <span className="brand">
        {dict.meta.siteName}
        <span>{dict.meta.siteTagline}</span>
      </span>
      <nav className="chapnav">
        <LocaleSwitcher locale={locale} chapterSlug={null} dict={dict} />
        <ThemeToggle />
      </nav>
    </header>
  );
}
