import type { NextConfig } from "next";

/**
 * Deployed to Tencent EdgeOne Pages using the platform's Next.js framework
 * preset (Node.js functions). EdgeOne Pages runs `npm run build` and serves
 * the `.next` output directly — we do NOT need `output: "standalone"` (that
 * is a Docker-only build mode). Image optimization is left enabled; the
 * EdgeOne platform supports WebP conversion out of the box.
 */
const nextConfig: NextConfig = {
  // Enable route handlers and ISR to work normally. The book is rendered
  // with `force-dynamic` on every page (see src/app/**/page.tsx) for
  // Windows-build-OOM reasons, so static-export concerns don't apply.
  reactStrictMode: true,
};

export default nextConfig;