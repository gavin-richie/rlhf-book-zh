export const LOCALES = ["zh-TW", "zh-CN", "zh-Hans", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh-TW";

/** Locales whose URL paths are prefixed (everything except the default). */
export const PREFIXED_LOCALES: ReadonlyArray<Locale> = LOCALES.filter(
  (l) => l !== DEFAULT_LOCALE,
);

/**
 * Human-readable labels for the language switcher.
 *   - zh-TW: 繁體中文 (the original translation; the page's default URL)
 *   - zh-CN:  简体中文 — kept verbatim from the older zh-TW mirror.
 *     NOTE: this version is逐字 (literal) translated from zh-TW which reads
 *     awkwardly for mainland readers. Kept for compatibility.
 *   - zh-Hans: 简体中文 (译自英文) — *new* mainland-conventional
 *     Simplified Chinese translation generated from the English source
 *     (https://rlhfbook.com). Cleaner reading experience.
 *   - en: English
 */
export const LOCALE_LABELS: Record<Locale, string> = {
  "zh-TW": "繁體中文",
  "zh-CN": "简体中文（旧译）",
  "zh-Hans": "简体中文（译自英文）",
  "en": "English",
};

/** BCP-47 lang attribute to set on `<html>`. */
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  "zh-TW": "zh-Hant",
  "zh-CN": "zh-CN",
  "zh-Hans": "zh-CN",
  "en": "en",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

export function assertLocale(value: string | undefined | null): Locale {
  if (!isLocale(value)) {
    throw new Error(`Unknown locale: ${value ?? "<undefined>"}`);
  }
  return value;
}

/** Locales whose content is rendered by Chrome-translating from English. */
export const ENGLISH_DERIVED: ReadonlyArray<Locale> = ["en", "zh-Hans"];
