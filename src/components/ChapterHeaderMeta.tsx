import { readChapterFrontmatter } from "@/lib/chapter-frontmatter";
import type { Locale } from "@/i18n/config";

type Props = {
  slug: string;
  locale: Locale;
};

/**
 * Renders the chapter title (`search-title`) and meta-description below the
 * badge row at the top of every chapter page. Returns null when the locale's
 * source file has no frontmatter (e.g. zh-TW, where the heading lives in the
 * markdown body itself).
 */
export function ChapterHeaderMeta({ slug, locale }: Props) {
  const { searchTitle, metaDescription } = readChapterFrontmatter(
    slug,
    locale,
  );
  if (!searchTitle && !metaDescription) return null;
  return (
    <header className="chapter-header-meta">
      {searchTitle ? (
        <h1 className="chapter-header-meta__title">{searchTitle}</h1>
      ) : null}
      {metaDescription ? (
        <p className="chapter-header-meta__desc">{metaDescription}</p>
      ) : null}
    </header>
  );
}