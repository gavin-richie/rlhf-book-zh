import { HomeContent } from "@/components/HomeContent";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const dynamic = "force-dynamic";

export default function Home() {
  const dict = getDictionary(DEFAULT_LOCALE);
  return <HomeContent locale={DEFAULT_LOCALE} dict={dict} />;
}
