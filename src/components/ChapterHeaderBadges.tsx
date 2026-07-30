import {
  chineseSourceUrl,
  getChapterMeta,
  repoSourceUrl,
  resolveLectures,
} from "@/lib/chapter-meta";
import { getYouTubeViews } from "@/lib/youtube-views";
import type { Locale } from "@/i18n/config";

type Props = {
  slug: string;
  locale: Locale;
};

/**
 * Server component. Renders the YouTube lecture pill(s) and a "View on
 * GitHub" pill above the prose, matching the badge-style links used by the
 * upstream rlhfbook.com source. Renders nothing if the chapter has neither.
 */
export async function ChapterHeaderBadges({ slug, locale }: Props) {
  const meta = getChapterMeta(slug);
  const lectures = resolveLectures(slug, locale);
  const chineseLocale = locale === "zh-Hans" || locale === "zh-CN" || locale === "zh-TW";

  const sourceHref = chineseLocale
    ? chineseSourceUrl(slug, locale)
    : meta.upstreamFile
      ? repoSourceUrl(meta.upstreamFile)
      : repoSourceUrl("");

  // Fetch YouTube view counts for lecture badges
  const lecturesWithViews = await Promise.all(
    lectures.map(async (lec) => {
      const videoId = lec.video.match(/[?&]v=([a-zA-Z0-9_-]+)/)?.[1];
      const views = videoId ? await getYouTubeViews(videoId) : null;
      return { ...lec, videoId, views };
    }),
  );

  // GitHub stars badge (shields.io)
  const starsRepo = chineseLocale ? "ai-twinkle/rlhf-book-zh-tw" : "natolambert/rlhf-book";
  const githubBadgeUrl = `https://img.shields.io/github/stars/${starsRepo}?style=flat-square&logo=github&label=Stars&color=blue`;

  if (lecturesWithViews.length === 0) {
    return (
      <ul className="chapter-badges">
        <li className="chapter-badge-item">
          <a
            href={sourceHref}
            target="_blank"
            rel="noopener"
            title="View chapter source on GitHub"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ verticalAlign: "-2px" }}
              aria-hidden="true"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            {" "}{chineseLocale ? "查看源码" : "View Source"}
          </a>
        </li>
        <li className="chapter-badge-item">
          <a href={githubBadgeUrl} target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={githubBadgeUrl}
              alt="GitHub stars"
              style={{ height: "20px" }}
            />
          </a>
        </li>
      </ul>
    );
  }

  return (
    <ul className="chapter-badges">
      {lecturesWithViews.map((lec) => {
        // YouTube views badge (shields.io)
        let viewsBadgeUrl = "";
        if (lec.videoId && lec.views !== undefined) {
          viewsBadgeUrl = `https://img.shields.io/youtube/views/${lec.videoId}?style=flat-square&logo=youtube&label=Views&color=red`;
        }
        return (
          <li
            key={lec.video}
            className="chapter-badge-item chapter-badge-item--lecture"
          >
            <a
              href={lec.video}
              target="_blank"
              rel="noopener"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ verticalAlign: "-2px" }}
                aria-hidden="true"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              {" "}{lec.label}
            </a>
            {viewsBadgeUrl && (
              <a href={viewsBadgeUrl} target="_blank" rel="noopener" style={{ marginLeft: "4px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={viewsBadgeUrl} alt={`${lec.label} views`} style={{ height: "20px", verticalAlign: "middle" }} />
              </a>
            )}
          </li>
        );
      })}
      <li className="chapter-badge-item chapter-badge-item--source">
        <a
          href={sourceHref}
          target="_blank"
          rel="noopener"
          title="View chapter source on GitHub"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{ verticalAlign: "-2px" }}
            aria-hidden="true"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          {" "}{chineseLocale ? "查看源码" : "View Source"}
        </a>
      </li>
      <li className="chapter-badge-item">
        <a href={githubBadgeUrl} target="_blank" rel="noopener">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={githubBadgeUrl}
            alt="GitHub stars"
            style={{ height: "20px" }}
          />
        </a>
      </li>
    </ul>
  );
}