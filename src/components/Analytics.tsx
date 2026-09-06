"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Props = {
  /** 51.la v6 js-id (site identifier). From the v6.51.la 控制台. */
  id?: string;
  /** 51.la v6 ck (collection key). */
  ck?: string;
};

/**
 * 51.la v6 analytics — loaded from the official CDN as a single script and
 * initialised with `LA.init()`. See https://v6.51.la/help-doc/lxmoqg for
 * parameter semantics.
 *
 * Renders nothing when `id` or `ck` is missing so the script doesn't show
 * up during local dev. Configure via environment variables:
 *
 *   NEXT_PUBLIC_51LA_ID=<js-id>
 *   NEXT_PUBLIC_51LA_CK=<ck>
 *
 * Soft-navigation tracking: App Router does not trigger a full page load,
 * so we observe `usePathname()` and dispatch a pageview whenever it
 * changes.
 */
export function Analytics({ id, ck }: Props) {
  if (!id || !ck) return null;
  return <AnalyticsInner id={id} ck={ck} />;
}

function AnalyticsInner({ id, ck }: { id: string; ck: string }) {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const w = window as unknown as { LA?: { track?: (event: string) => void } };
    w.LA?.track?.("pageview");
  }, [pathname]);

  return (
    <>
      <Script
        id="la-js-sdk"
        src={`//sdk.51.la/js-sdk-pro.min.js?id=${encodeURIComponent(id)}&ck=${encodeURIComponent(ck)}`}
        strategy="afterInteractive"
        async
      />
      <Script id="la-init" strategy="afterInteractive">
        {`LA.init({ id: "${id}", ck: "${ck}", autoTrack: true, hashMode: false });`}
      </Script>
    </>
  );
}