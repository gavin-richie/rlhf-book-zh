import { notFound } from "next/navigation";
import { ChapterContent } from "@/components/ChapterContent";
import { EnglishChapterContent } from "@/components/EnglishChapterContent";
import { findChapter } from "@/lib/chapters";
import { loadChapterMarkdown } from "@/lib/chapter-content";
import { loadRenderedEnglish } from "@/lib/en-rendered";
import {
  assertLocale,
  PREFIXED_LOCALES,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

type Params = { locale: string; slug: string };

export const dynamic = "force-dynamic";

/**
 * No generateStaticParams or generateMetadata here — the locale-prefixed
 * chapter routes are rendered dynamically at request time. Metadata is
 * computed once in the non-prefixed page (chapters/[slug]/page.tsx).
 */

export default async function LocaleChapterPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale: raw, slug } = await params;
  const locale = assertLocale(raw);
  if (!PREFIXED_LOCALES.includes(locale)) notFound();
  if (!findChapter(slug)) notFound();

  // English uses pre-rendered HTML captured from the upstream site; other
  // locales use the markdown-based pipeline.
  if (locale === "en") {
    const renderedHtml = loadRenderedEnglish(slug);
    return <EnglishChapterContent slug={slug} renderedHtml={renderedHtml} />;
  }

  const dict = getDictionary(locale);
  const markdown = loadChapterMarkdown(slug, locale);
  return (
    <ChapterContent
      slug={slug}
      locale={locale}
      dict={dict}
      markdown={markdown}
    />
  );
}
