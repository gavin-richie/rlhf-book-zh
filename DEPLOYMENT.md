# Deployment

## Production: Tencent EdgeOne Pages

This site is built with **Next.js 16 (App Router)** and deployed to
**Tencent EdgeOne Pages** using the platform's built-in Next.js framework
preset (Node.js runtime).

### One-time setup

1. **Push to GitHub** — `master` branch on
   `github.com/gavin-richie/rlhf-book-zh.git` (or your fork).
2. **EdgeOne 控制台** → 创建项目 → 从 Git 导入 → 选择仓库。
3. EdgeOne will auto-detect Next.js and fill in:
   - 构建命令: `npm run build`
   - 输出目录: `.next`
   - Node 版本: `22` (or higher)
4. **环境变量** (项目设置 → 环境变量):
   - `NEXT_PUBLIC_51LA_ID` — your 51.la v6 js-id
   - `NEXT_PUBLIC_51LA_CK`  — your 51.la v6 ck
   - *Both values come from https://v6.51.la → 添加站点 → 获取安装代码.*
   Leave them blank during the first deploy to verify the build; the
   Analytics component is a no-op without them.
5. **触发部署** → 等候构建完成。

### 51.la statistics

- Provider: 51.la v6 (per https://v6.51.la/help-doc/lxmoqg).
- Integration point: `src/components/Analytics.tsx`.
- Wired into the root `src/app/layout.tsx` so every locale route is
  counted.
- Soft-navigation tracking (App Router `<Link>` page changes) dispatches
  a pageview via `LA.track('pageview')`.

### Files that *must* be in the repo for EdgeOne

- `src/` — all source code
- `public/` — static assets (including `public/fonts/` with Inter &
  Cormorant Garamond woff2 self-hosted)
- `package.json` + `package-lock.json`
- `next.config.ts`
- `.env.example` — template for required env vars (real values stay out
  of git, set in EdgeOne 控制台)
- `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`,
  `components.json` (all the standard Next.js scaffolding)

### Files that *must not* be in the repo

- `.claude/settings.json.*` — may contain personal API keys
- `.claude/mcp.json` — local dev tooling config
- `.env`, `.env.local` — already covered by `.gitignore`
- `zz.html` — empty junk file (already deleted)

## Local Docker (optional)

If you also want to run a containerized copy outside EdgeOne, the legacy
`Dockerfile`, `Dockerfile.dev`, and `docker-compose.yml` still work:

```bash
docker compose up --build
```

They were written before EdgeOne adoption; remove them if you don't need
self-hosted Docker builds.