import { notFound } from "next/navigation";
import { ChapterContent } from "@/components/ChapterContent";
import { EnglishChapterContent } from "@/components/EnglishChapterContent";
import { ALL_SLUGS, findChapter } from "@/lib/chapters";
import { loadChapterMarkdown } from "@/lib/chapter-content";
import { loadRenderedEnglish } from "@/lib/en-rendered";
import {
  assertLocale,
  isLocale,
  PREFIXED_LOCALES,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Metadata } from "next";

type Params = { locale: string; slug: string };

export const dynamic = 'force-dynamic';

export function generateStaticParams(): Params[] {
  return PREFIXED_LOCALES.flatMap((locale) =>
    ALL_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw;
  const chapter = findChapter(slug);
  if (!chapter) return {};
  const dict = getDictionary(locale);
  const title = chapterTitle(chapter, locale);
  return {
    title: `${title.current} — ${dict.meta.siteName}`,
    description: `${title.current} · ${dict.meta.siteName}`,
  };
}

function chapterTitle(
  chapter: ReturnType<typeof findChapter>,
  locale: "en" | "zh-CN" | "zh-Hans" | "zh-TW",
) {
  if (!chapter) return { current: "", short: "", no: "" };
  if (locale === "en") {
    return { current: chapter.currentLabelEn, short: chapter.shortTitleEn, no: chapter.noEn ?? chapter.no };
  }
  // zh-Hans uses the same Simplified-Chinese titles as zh-CN: the chrome
  // around them is what differs.
  if (locale === "zh-CN" || locale === "zh-Hans") {
    return {
      current: chapter.currentLabelZhCN,
      short: chapter.shortTitleZhCN,
      no: chapter.no,
    };
  }
  return { current: chapter.currentLabelZhTW, short: chapter.shortTitleZhTW, no: chapter.no };
}

export const dynamicParams = false;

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
