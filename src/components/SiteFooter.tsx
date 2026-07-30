import { LocaleSwitcher } from "./LocaleSwitcher";
import { DEFAULT_LOCALE, type Locale, LOCALE_LABELS } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = { locale: Locale };

/**
 * Landing-page footer. Each locale keeps its original prose-and-link layout
 * since the wrapping sentences differ structurally. A `LocaleSwitcher` is
 * rendered above the legal copy so users can switch languages from the home
 * page (chapter pages also have one inside their topbar).
 */
export function SiteFooter({ locale }: Props) {
  return (
    <>
      <footer className="foot">
        {locale === "en" ? (
          <>
            This site is an unofficial community translation maintained by{" "}
            <a href="https://github.com/ai-twinkle" target="_blank" rel="noreferrer noopener">
              Twinkle AI Community
            </a>{" "}
            (Taiwan), with the original author&apos;s awareness (
            <a
              href="https://github.com/natolambert/rlhf-book/issues/472"
              target="_blank"
              rel="noreferrer noopener"
            >
              rlhf-book#472
            </a>
            ). Translated from Nathan Lambert, <em>Reinforcement Learning from Human Feedback</em> (
            <a href="https://rlhfbook.com/" target="_blank" rel="noreferrer noopener">
              rlhfbook.com
            </a>
            , 2026-07-01 edition). Licensed under{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noreferrer noopener"
            >
              CC BY-NC-SA 4.0
            </a>{" "}
            — study and research only, no commercial use. To support the
            author, please buy the{" "}
            <a href="https://rlhfbook.com/" target="_blank" rel="noreferrer noopener">
              physical book
            </a>
            .{" "}
            <a
              href="https://github.com/ai-twinkle/rlhf-book-zh-tw"
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub source
            </a>
            .
          </>
        ) : locale === "zh-CN" || locale === "zh-Hans" ? (
          <>
            本站为{" "}
            <a href="https://github.com/ai-twinkle" target="_blank" rel="noreferrer noopener">
              Twinkle AI Community
            </a>
            （台湾）的
            <strong>非官方社群翻译</strong>
            （unofficial community translation），已获原作者知悉（
            <a
              href="https://github.com/natolambert/rlhf-book/issues/472"
              target="_blank"
              rel="noreferrer noopener"
            >
              rlhf-book#472
            </a>
            ）· 译自 Nathan Lambert,《Reinforcement Learning from Human Feedback》（
            <a href="https://rlhfbook.com/" target="_blank" rel="noreferrer noopener">
              rlhfbook.com
            </a>
            ，2026-07-01 版）· 依{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans"
              target="_blank"
              rel="noreferrer noopener"
            >
              CC BY-NC-SA 4.0
            </a>{" "}
            授权翻译，仅供学习研究、不得作商业用途 · 支持原作者请购买
            <a href="https://rlhfbook.com/" target="_blank" rel="noreferrer noopener">
              实体书
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/ai-twinkle/rlhf-book-zh-tw"
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub 源代码
            </a>
          </>
        ) : (
          <>
            本站為{" "}
            <a
              href="https://github.com/ai-twinkle"
              target="_blank"
              rel="noreferrer noopener"
            >
              Twinkle AI Community
            </a>
            （台灣）的
            <strong>非官方社群翻譯</strong>
            （unofficial community translation），已獲原作者知悉（
            <a
              href="https://github.com/natolambert/rlhf-book/issues/472"
              target="_blank"
              rel="noreferrer noopener"
            >
              rlhf-book#472
            </a>
            ）· 譯自 Nathan Lambert,《Reinforcement Learning from Human Feedback》（
            <a href="https://rlhfbook.com/" target="_blank" rel="noreferrer noopener">
              rlhfbook.com
            </a>
            ，2026-07-01 版）· 依{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant"
              target="_blank"
              rel="noreferrer noopener"
            >
              CC BY-NC-SA 4.0
            </a>{" "}
            授權翻譯，僅供學習研究、不得作商業用途 · 支持原作者請購買
            <a href="https://rlhfbook.com/" target="_blank" rel="noreferrer noopener">
              實體書
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/ai-twinkle/rlhf-book-zh-tw"
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub 原始碼
            </a>
          </>
        )}
      </footer>
    </>
  );
}

/** Locale switcher inline above the footer — exposed separately so home route
 *  can choose where to place it if it wants to. */
export function FooterLocaleSwitcher({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="foot-locale">
      <LocaleSwitcher locale={locale} chapterSlug={null} dict={dict} />
      <span className="foot-locale-note">
        {locale === DEFAULT_LOCALE ? "預設語言" : `Currently viewing in ${LOCALE_LABELS[locale]}`}
      </span>
    </div>
  );
}
