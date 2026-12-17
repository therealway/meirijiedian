# 每日节点 · meirijiedian.com

每日更新的免费节点订阅站（Clash / Mihomo YAML + V2ray / 小火箭 TXT），基于 Cloudflare Workers + Hono + D1 + KV 构建。

## 功能

- 首页：今日免费节点订阅（常青核心页，每日原地更新），展示节点数 / 协议分布 / 地区分布
- 历史归档：`/archive/` 与 `/archive/YYYY-MM/` 月度归档页
- 订阅文件：`/sub/{YYYY-MM-DD}.{txt,yaml}`、`/sub/latest.{txt,yaml}`
- 教程：`/guides/` 6 篇原创使用与排错教程
- SEO：每页唯一 title/description、canonical、JSON-LD（WebSite / Organization / Article / FAQPage / BreadcrumbList / CollectionPage）、sitemap.xml、RSS、robots.txt
- 数据采集：Cron Trigger 每日 03:00 UTC 采集公开订阅源，解析节点协议/地区并写入 D1，订阅内容同步 KV
- 管理接口：`GET /api/admin/collect?token=...` 手动采集当天数据（上游为“当前最新”订阅，不支持历史回填）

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

- 当前数据源：`mahdibland/ShadowsocksAggregator` 每日筛选后的 Eternity 订阅 — TXT `https://raw.githubusercontent.com/mahdibland/ShadowsocksAggregator/master/Eternity.txt` 与 Clash YAML `https://raw.githubusercontent.com/mahdibland/ShadowsocksAggregator/master/Eternity.yml`（在 `src/collect.ts` 的 `sourceUrls()` 中可调整）。
- 上游只提供“当前最新”的订阅文件，并非按日期归档，因此每天只采集当天并写入当日快照；历史归档保留当时采集的数据。

## 定时任务

- Cron `0 3 * * *`（UTC）= 每天 11:00（北京时间）：采集当天订阅文件 → 自动数据审查 → GA/GSC SEO 审查，结果写入 D1 `audits` 与 `seo_daily` 表。
- 审查项：当天快照是否生成、节点数量、协议/地区统计、统计一致性、TXT/YAML 订阅文件、环比波动预警、首页 title 是否保持稳定（不含每日日期）、description 是否随当天日期与节点数据更新、关键词覆盖（`src/audit.ts`）。
- 手动触发审查：`GET /api/admin/audit?token=<ADMIN_TOKEN>`；审查历史：`GET /api/admin/audit?token=<ADMIN_TOKEN>&history=1`。

## GA / GSC 每日 SEO 审查

- 凭证：Worker secrets `GOOGLE_CLIENT_ID`、`GOOGLE_CLIENT_SECRET`、`GOOGLE_REFRESH_TOKEN`（nolimitcorner@gmail.com 授权的自有 OAuth 客户端）；变量 `GA_PROPERTY_ID`。
- 取数：GA4 Data API（近 7 天活跃用户/会话/浏览、Top 页面、渠道，对比前 7 天）；GSC Search Analytics API（近 7 天点击/展示/CTR/均位、Top 查询、Top 页面、页面×查询，滞后 3 天，对比前 7 天）。
- 写入：`seo_daily` 表与 `audits.details.seo`；`GET /api/admin/seo?token=<ADMIN_TOKEN>` 手动运行，`&history=1` 查看历史。
- 自动优化：高展示低 CTR 教程页自动把主要查询词前置到 description（KV `seo:desc:<path>`，14 天内不重复改写，CTR 回升后恢复默认）；按 GA/GSC 表现更新教程热门排序（KV `seo:hot`）；接近前 3 的机会词、点击/流量环比异常写入 actions 供后续优化。
