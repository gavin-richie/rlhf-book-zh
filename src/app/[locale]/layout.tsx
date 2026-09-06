import { LangAttr } from "@/components/LangAttr";
import { isLocale, LOCALE_HTML_LANG } from "@/i18n/config";
import { notFound } from "next/navigation";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  // English typography pulls @font-face rules from /public/fonts (Inter,
  // Cormorant Garamond) declared in globals.css. Chinese routes rely on the
  // system-fallback chain (PingFang SC / Microsoft YaHei / etc.) — no extra
  // font payload. Preload the two Inter weights used on /en to avoid FOUT on
  // first paint.
  return (
    <>
      {locale === "en" ? (
        <>
          <link
            rel="preload"
            as="font"
            type="font/woff2"
            href="/fonts/inter-latin-400-normal.woff2"
            crossOrigin="anonymous"
          />
          <link
            rel="preload"
            as="font"
            type="font/woff2"
            href="/fonts/cormorant-garamond-latin-600-normal.woff2"
            crossOrigin="anonymous"
          />
        </>
      ) : null}
      {/* Default-locale pages leave this as a no-op; non-default locales flip <html lang>. */}
      <LangAttr lang={LOCALE_HTML_LANG[locale]} />
      {children}
    </>
  );
}
