"use client";

import { useEffect } from "react";

type Props = { lang: string };

/**
 * Synchronously sets `<html lang>` once after hydration, and restores the
 * previous value when navigating away. Pages under `[locale]` render this
 * so the document's lang attribute reflects the URL's locale (the root
 * layout sets a default of `zh-Hant`).
 */
export function LangAttr({ lang }: Props) {
  useEffect(() => {
    const doc = document.documentElement;
    const prev = doc.lang;
    doc.lang = lang;
    return () => {
      doc.lang = prev;
    };
  }, [lang]);
  return null;
}
