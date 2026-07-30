import "server-only";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionary";
import zhTW from "./dictionaries/zh-TW";
import zhCN from "./dictionaries/zh-CN";
import zhHans from "./dictionaries/zh-Hans";
import en from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = {
  "zh-TW": zhTW,
  "zh-CN": zhCN,
  "zh-Hans": zhHans,
  "en": en,
};

/**
 * Server-only loader. Each call is statically resolvable per locale because
 * the dictionaries have no runtime state.
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
