import { getChapterMeta, resolveLectures } from "@/lib/chapter-meta";
import { getYouTubeViews } from "@/lib/youtube-views";
import type { Locale } from "@/i18n/config";

type Props = {
  slug: string;
  locale: Locale;
};

/**
 * Server component. Renders two compact rows of shields.io badges above the
 * chapter body:
 *   1. YouTube viewers badges — one per lecture referenced in the source
 *      frontmatter (label comes from the localized lecture table).
 *   2. GitHub stars badge for the chapter's source repo.
 *
 * No chapter navigation here — the Topbar and Pager already cover prev/next.
 */
export async function ChapterHeaderBadges({ slug, locale }: Props) {
  const meta = getChapterMeta(slug);
  const lectures = resolveLectures(slug, locale);
  const chineseLocale =
    locale === "zh-Hans" || locale === "zh-CN" || locale === "zh-TW";

  const lecturesWithViews = await Promise.all(
    lectures.map(async (lec) => {
      const videoId = lec.video.match(/[?&]v=([a-zA-Z0-9_-]+)/)?.[1];
      const views = videoId ? await getYouTubeViews(videoId) : null;
      return { ...lec, videoId, views };
    }),
  );

  const starsRepo = chineseLocale
    ? "ai-twinkle/rlhf-book-zh-tw"
    : "natolambert/rlhf-book";
  const githubBadgeUrl = `https://img.shields.io/github/stars/${starsRepo}?style=flat-square&logo=github&label=Stars&color=blue`;
  // Reference meta so the empty-lectures branch keeps parity if we ever
  // want to hide GitHub stars for legacy pages. (No behavioural change.)
  void meta;

  return (
    <ul className="chapter-badges">
      {lecturesWithViews.map((lec) => {
        if (!lec.videoId) return null;
        const badgeUrl = `https://img.shields.io/youtube/views/${lec.videoId}?style=flat-square&logo=youtube&label=Views&color=red`;
        return (
          <li key={lec.video} className="chapter-badge-item">
            <a
              href={lec.video}
              target="_blank"
              rel="noopener"
              title={lec.label}
              aria-label={lec.label}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={badgeUrl}
                alt={`${lec.label} YouTube views`}
                height={20}
              />
            </a>
          </li>
        );
      })}
      <li className="chapter-badge-item">
        <a
          href={
            chineseLocale
              ? "https://github.com/ai-twinkle/rlhf-book-zh-tw"
              : "https://github.com/natolambert/rlhf-book"
          }
          target="_blank"
          rel="noopener"
          title="GitHub stars"
          aria-label="GitHub stars"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={githubBadgeUrl} alt="GitHub stars" height={20} />
        </a>
      </li>
    </ul>
  );
}