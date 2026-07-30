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
      {/* Default-locale pages leave this as a no-op; non-default locales flip <html lang>. */}
      <LangAttr lang={LOCALE_HTML_LANG[locale]} />
      {children}
    </>
  );
}
