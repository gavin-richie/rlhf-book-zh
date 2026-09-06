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
  return (
    <>
      {/* EN-only: load editorial fonts (Cormorant Garamond + Libre Baskerville +
       * Inter) so the `/en` route can render with the Swiss-Modernism editorial
       * palette. Other locales keep their existing Noto-based font stack. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      {locale === "en" ? (
        <>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin=""
          />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600;700&display=swap"
          />
        </>
      ) : null}
      {/* Default-locale pages leave this as a no-op; non-default locales flip <html lang>. */}
      <LangAttr lang={LOCALE_HTML_LANG[locale]} />
      {children}
    </>
  );
}
