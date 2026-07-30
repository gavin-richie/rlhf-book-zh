/**
 * Shape every locale dictionary must satisfy. The three dictionaries in
 * src/i18n/dictionaries/{zh-TW,zh-CN,en}.ts each export an object of this
 * type so components can stay locale-agnostic.
 */
export interface Dictionary {
  meta: {
    siteName: string;
    siteTagline: string;
  };
  topbar: {
    brandPrimary: string;
    brandSecondary: string;
    /** Templates with a `{title}` placeholder, e.g. `"Previous: {title}"`. */
    prevAriaTpl: string;
    nextAriaTpl: string;
  };
  hero: {
    eyebrow: string;
    bylinePrefix: string;
    bylineSuffix: string;
    intro: string;
    githubAria: string;
    stats: { chapters: string; appendices: string; figures: string; labs: string };
  };
  home: {
    sectionsHeading: string;
    appendicesHeading: string;
  };
  card: {
    interactiveBadge: string;
  };
  toc: {
    heading: string;
  };
  pager: {
    prevDir: string;
    nextDir: string;
  };
  pageFoot: {
    intro: string;
    cta: string;
    translatedFrom: string;
    license: string;
    bookLink: string;
  };
  pageJump: {
    topLabel: string;
    bottomLabel: string;
  };
  /** Wrapper chrome around the per-chapter lab widget. */
  widget: {
    /** Prefix for the lab section's h2 title, e.g. "🧪 互動實驗室 · ". */
    labTitlePrefix: string;
    /** Prefix for the lab-banner card above the prose, e.g. "🧪 本章附有互動實驗：". */
    bannerPrefix: string;
    /** Fallback title in the banner when the widget doesn't provide one. */
    bannerFallback: string;
  };
  langSwitcher: {
    aria: string;
  };
}
