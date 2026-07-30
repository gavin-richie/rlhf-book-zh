import { HeroSection } from "@/components/HeroSection";
import { HomeTopBar } from "@/components/HomeTopBar";
import { SiteFooter } from "@/components/SiteFooter";
import { ChapterGrid } from "@/components/ChapterGrid";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = { locale: Locale; dict: Dictionary };

export function HomeContent({ locale, dict }: Props) {
  return (
    <>
      <HomeTopBar locale={locale} dict={dict} />
      <HeroSection locale={locale} dict={dict} />
      <ChapterGrid locale={locale} dict={dict} />
      <SiteFooter locale={locale} />
    </>
  );
}
