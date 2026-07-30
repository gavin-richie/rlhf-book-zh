import { ChapterContent } from "@/components/ChapterContent";
import { ALL_SLUGS, chapterTitle, findChapter } from "@/lib/chapters";
import { loadChapterMarkdown } from "@/lib/chapter-content";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = { slug: string };

export const dynamic = 'force-dynamic';

export function generateStaticParams(): Params[] {
  return ALL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chapter = findChapter(slug);
  if (!chapter) return {};
  const dict = getDictionary(DEFAULT_LOCALE);
  const title = chapterTitle(chapter, DEFAULT_LOCALE);
  return {
    title: `${title.current} — ${dict.meta.siteName}`,
    description: `${title.current} · ${dict.meta.siteName}`,
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  if (!findChapter(slug)) notFound();

  const dict = getDictionary(DEFAULT_LOCALE);
  const markdown = loadChapterMarkdown(slug, DEFAULT_LOCALE);

  return (
    <ChapterContent
      slug={slug}
      locale={DEFAULT_LOCALE}
      dict={dict}
      markdown={markdown}
    />
  );
}