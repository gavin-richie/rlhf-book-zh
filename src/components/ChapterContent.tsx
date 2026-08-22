import { ChapterHeaderBadges } from "@/components/ChapterHeaderBadges";
import { ChapterHeaderMeta } from "@/components/ChapterHeaderMeta";
import { ChapterRunner } from "@/components/ChapterRunner";
import { CitationTooltips } from "@/components/CitationTooltips";
import { PageJumpButton } from "@/components/PageJumpButton";
import { Pager } from "@/components/Pager";
import { Toc } from "@/components/Toc";
import { Topbar } from "@/components/Topbar";
import {
  chapterNeighbors,
  chapterTitle,
  findChapter,
} from "@/lib/chapters";
import { readBibliographyEntries } from "@/lib/zh-bibliography";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  slug: string;
  locale: Locale;
  dict: Dictionary;
  /** Markdown source for the page; injected as <script type="text/markdown">. */
  markdown: string;
};

export function ChapterContent({ slug, locale, dict, markdown }: Props) {
  const current = findChapter(slug);
  if (!current) return null;
  const { prev, next } = chapterNeighbors(slug);
  const title = chapterTitle(current, locale);
  const prevTitle = prev ? chapterTitle(prev, locale) : null;
  const nextTitle = next ? chapterTitle(next, locale) : null;

  // For Chinese locales, lift the bibliography block from the EN Pandoc
  // output so the Chinese page can show identical CSL-styled entries.
  // The content is already escaped HTML, so we pass it straight through.
  const bibliographyHtml =
    locale === "zh-CN" || locale === "zh-Hans"
      ? readBibliographyEntries(slug)
          .map(
            (e) =>
              `<div id="ref-${e.id}" class="csl-entry" role="listitem">${e.html}</div>`,
          )
          .join("")
      : "";

  return (
    <>
      <Topbar
        current={{
          slug: current.slug,
          no: title.no,
          shortTitle: title.short,
          currentLabel: title.current,
        }}
        prev={
          prev && prevTitle
            ? {
                slug: prev.slug,
                no: prevTitle.no,
                shortTitle: prevTitle.short,
              }
            : null
        }
        next={
          next && nextTitle
            ? {
                slug: next.slug,
                no: nextTitle.no,
                shortTitle: nextTitle.short,
              }
            : null
        }
        locale={locale}
        dict={dict}
        chapterSlug={slug}
      />
      <div className="layout">
        <Toc dict={dict} />
        <main className="main">
          <article className="prose">
            <ChapterHeaderBadges slug={slug} locale={locale} />
            <ChapterHeaderMeta slug={slug} locale={locale} />
            <div id="content" />
          </article>
          <section id="lab" className="lab" hidden>
            <h2 className="lab-title" />
            <div id="lab-intro" />
            <div id="lab-root" />
          </section>
          <Pager
            prev={
              prev && prevTitle
                ? {
                    slug: prev.slug,
                    no: prevTitle.no,
                    shortTitle: prevTitle.short,
                  }
                : null
            }
            next={
              next && nextTitle
                ? {
                    slug: next.slug,
                    no: nextTitle.no,
                    shortTitle: nextTitle.short,
                  }
                : null
            }
            locale={locale}
            dict={dict}
          />
        </main>
      </div>
      {/* Markdown source — rendered as text in the DOM by the React-side pipeline. */}
      <script
        id="chapter-md"
        type="text/markdown"
        dangerouslySetInnerHTML={{
          __html: markdown.replaceAll("</script", "<\\/script"),
        }}
      />
      <ChapterRunner
        slug={slug}
        locale={locale}
        dict={dict}
        markdown={markdown}
        bibliographyHtml={bibliographyHtml}
      />
      <CitationTooltips />
      <PageJumpButton dict={dict} />
    </>
  );
}
