import { ChapterHeaderBadges } from "@/components/ChapterHeaderBadges";
import { ChapterHeaderMeta } from "@/components/ChapterHeaderMeta";
import { CitationTooltips } from "@/components/CitationTooltips";
import { EnglishRunner } from "@/components/EnglishRunner";
import { EnglishTopbar } from "@/components/EnglishTopbar";
import { PageJumpButton } from "@/components/PageJumpButton";
import { Pager } from "@/components/Pager";
import { Toc } from "@/components/Toc";
import { chapterNeighbors, chapterTitle, findChapter } from "@/lib/chapters";
import { getDictionary } from "@/i18n/get-dictionary";

type Props = {
  slug: string;
  renderedHtml: string;
};

/**
 * English chapter renderer. We fetch the pre-rendered HTML body from
 * `src/content/en-rendered/<slug>.html` (captured from the upstream
 * rlhfbook.com Pandoc output) and inject it into the article slot. This
 * keeps Pandoc's math spans, citation links, and table layout intact
 * without us having to re-implement the renderer.
 *
 * The chrome (topbar, sidebar TOC, badges, page-jump, pager) is our own.
 */
export function EnglishChapterContent({ slug, renderedHtml }: Props) {
  const current = findChapter(slug);
  if (!current) return null;
  const { prev, next } = chapterNeighbors(slug);
  const title = chapterTitle(current, "en");
  const prevTitle = prev ? chapterTitle(prev, "en") : null;
  const nextTitle = next ? chapterTitle(next, "en") : null;
  const dict = getDictionary("en");

  return (
    <>
      <EnglishTopbar title={title.current} locale="en" chapterSlug={slug} dict={dict} />
      <div className="layout">
        <Toc dict={dict} />
        <main className="main">
          <ChapterHeaderBadges slug={slug} locale="en" />
          <ChapterHeaderMeta slug={slug} locale="en" />
          <article
            id="content"
            className="prose"
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
          <Pager
            prev={
              prev && prevTitle
                ? { slug: prev.slug, no: prevTitle.no, shortTitle: prevTitle.short }
                : null
            }
            next={
              next && nextTitle
                ? { slug: next.slug, no: nextTitle.no, shortTitle: nextTitle.short }
                : null
            }
            locale="en"
            dict={dict}
          />
        </main>
      </div>
      <EnglishRunner />
      <CitationTooltips />
      <PageJumpButton dict={dict} />
    </>
  );
}
