import { ChapterContent } from "@/components/ChapterContent";
import { findChapter } from "@/lib/chapters";
import { loadChapterMarkdown } from "@/lib/chapter-content";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { notFound } from "next/navigation";

type Params = { slug: string };

export const dynamic = "force-dynamic";
export const dynamicParams = true; // accept unknown slugs dynamically

/**
 * No generateStaticParams or generateMetadata — all chapter pages render
 * on-demand so the build never loads more than one chapter's content at a
 * time. This avoids the Windows build OOM.
 */

export default async function ChapterPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const chapter = findChapter(slug);
  if (!chapter) notFound();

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