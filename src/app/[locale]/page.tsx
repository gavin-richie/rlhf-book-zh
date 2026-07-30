import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EnglishHome } from "@/components/EnglishHome";
import { HomeContent } from "@/components/HomeContent";
import { assertLocale, PREFIXED_LOCALES } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export function generateStaticParams() {
  return PREFIXED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!PREFIXED_LOCALES.includes(raw as (typeof PREFIXED_LOCALES)[number])) {
    return {};
  }
  const locale = raw as (typeof PREFIXED_LOCALES)[number];
  if (locale === "en") {
    return {
      title:
        "RLHF Book: Reinforcement Learning from Human Feedback and LLM Post-Training",
      description:
        "A comprehensive introduction to RLHF and the broader suite of post-training techniques for language models, by Nathan Lambert.",
    };
  }
  const dict = getDictionary(locale);
  return {
    title: `${dict.meta.siteName} — ${dict.meta.siteTagline}`,
    description: dict.hero.intro.slice(0, 200),
  };
}

export const dynamicParams = false;
export const dynamic = "force-dynamic";

export default async function LocaleHome({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  if (!PREFIXED_LOCALES.includes(locale)) notFound();

  if (locale === "en") {
    return <EnglishHome />;
  }
  const dict = getDictionary(locale);
  return <HomeContent locale={locale} dict={dict} />;
}