import { SITE, STATS } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = { locale: Locale; dict: Dictionary };

export function HeroSection({ dict }: Props) {
  const stats = dict.hero.stats;
  return (
    <header className="hero">
      <div className="eyebrow">{dict.hero.eyebrow}</div>
      <h1>
        {SITE.title}
        <br />
        {SITE.titleEn}
      </h1>
      <p className="sub">{dict.hero.intro}</p>
      <p className="byline">
        {dict.hero.bylinePrefix}
        <a
          href={SITE.byline.communityHref}
          target="_blank"
          rel="noreferrer noopener"
        >
          {SITE.byline.communityName}
        </a>
        {dict.hero.bylineSuffix}
      </p>
      <div className="meta">
        <b>{STATS[0].value}</b>
        {stats.chapters}
        <b>{STATS[1].value}</b>
        {stats.appendices}
        <b>{STATS[2].value}</b>
        {stats.figures}
        <b>{STATS[3].value}</b>
        {stats.labs}
        <a
          href={SITE.repoHref}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={dict.hero.githubAria}
        >
          <b>—</b>
          GitHub <span className="gh-label">★</span>
        </a>
      </div>
    </header>
  );
}
