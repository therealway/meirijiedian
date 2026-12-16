# 每日节点 · meirijiedian.com

每日更新的免费节点订阅站（Clash / Mihomo YAML + V2ray / 小火箭 TXT），基于 Cloudflare Workers + Hono + D1 + KV 构建。

## 功能

- 首页：今日免费节点订阅（常青核心页，每日原地更新），展示节点数 / 协议分布 / 地区分布
- 历史归档：`/archive/` 与 `/archive/YYYY-MM/` 月度归档页
- 订阅文件：`/sub/{YYYY-MM-DD}.{txt,yaml}`、`/sub/latest.{txt,yaml}`
- 教程：`/guides/` 6 篇原创使用与排错教程
- SEO：每页唯一 title/description、canonical、JSON-LD（WebSite / Organization / Article / FAQPage / BreadcrumbList / CollectionPage）、sitemap.xml、RSS、robots.txt
- 数据采集：Cron Trigger 每日 03:00 UTC 采集公开订阅源，解析节点协议/地区并写入 D1，订阅内容同步 KV
- 管理接口：`GET /api/admin/collect?token=...&backfill=30` 手动回填

## 本地开发

```bash
npm install
npm run dev          # wrangler dev
npm run db:local     # 初始化本地 D1
```

## 部署

```bash
npx wrangler d1 execute meirijiedian --remote --file=migrations/0001_init.sql
npx wrangler secret put ADMIN_TOKEN
npm run deploy
```

## 数据源

- 默认采集 `https://static.v2rayshare.net/{YYYY}/{MM}/{YYYYMMDD}.{txt,yaml}`（同业主老站公开订阅文件），如需更换在 `src/collect.ts` 的 `sourceUrls()` 中调整。
