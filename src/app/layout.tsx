import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RLHF 中文版 — 從人類回饋中強化學習",
  description:
    "Nathan Lambert《Reinforcement Learning from Human Feedback》繁體中文全譯本 · 互動版，由台灣 Twinkle AI Community 翻譯維護。",
  metadataBase: new URL("https://apps.twinkleai.tw/rlhf-book-zh-tw/"),
  openGraph: {
    title: "RLHF 中文版 — 從人類回饋中強化學習",
    description:
      "Nathan Lambert《Reinforcement Learning from Human Feedback》繁體中文全譯本 · 互動版。",
    type: "website",
    locale: "zh_TW",
    siteName: "RLHF 中文版",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
