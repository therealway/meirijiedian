import { Hono } from 'hono';
import type { Env, Guide } from './types';
import {
  collectDays, getSnapshot, listSnapshots, getSubscription, shanghaiDay, sourceUrls,
} from './collect';
import { esc, fmtDate, fmtDateTime, layout, faqBlock } from './render';
import { buildHomeTdk, auditLatest } from './audit';
import { runSeoReview, getDescriptionOverride, getHotPaths, rankByHot } from './seo-insights';
import { orgLd, websiteLd, breadcrumbLd, faqLd, articleLd, collectionPageLd } from './seo';
import { GUIDES, GUIDE_BY_SLUG, STATIC_PAGES } from './content';

const app = new Hono<{ Bindings: Env }>();

const PAGE_LASTMOD = '2026-12-16';
const HTML_CACHE = 'public, max-age=0, s-maxage=600, stale-while-revalidate=3600';

app.use('*', async (c, next) => {
  const url = new URL(c.req.url);
  if (url.hostname.startsWith('www.')) {
    url.hostname = url.hostname.slice(4);
    return c.redirect(url.toString(), 301);
  }
  const p = url.pathname;
  if (
    p !== '/' && !p.endsWith('/') &&
    !/\.(txt|xml|svg|yaml|yml|json|ico|png|jpg|jpeg|webp|css|js)$/.test(p) &&
    !p.startsWith('/sub/') && !p.startsWith('/api/')
  ) {
    url.pathname = p + '/';
    return c.redirect(url.toString(), 301);
  }
  await next();
  c.header('X-Content-Type-Options', 'nosniff');
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin');
  c.header('X-Frame-Options', 'SAMEORIGIN');
});

function site(env: Env): string {
  return env.SITE_URL.replace(/\/+$/, '');
}

function html(c: any, body: string, status: any = 200, cache = HTML_CACHE) {
  c.header('Cache-Control', cache);
  c.header('Content-Type', 'text/html; charset=utf-8');
  return c.body(body, status);
}

function bars(entries: [string, number][], max = 8): string {
  const list = entries.slice(0, max);
  if (!list.length) return '<div class="empty">暂无数据</div>';
  const top = Math.max(1, list[0][1]);
  return `<div class="bars">${list.map(([name, n]) => {
    const pct = Math.max(4, Math.round((n / top) * 100));
    return `<div class="bar"><span class="t" title="${esc(name)}">${esc(name)}</span><div class="track"><div class="fill" style="width:${pct}%"></div></div><span class="n">${n}</span></div>`;
  }).join('')}</div>`;
}

function subRow(name: string, pill: string, url: string, kind: 'txt' | 'yaml', day: string): string {
  return `<div class="sub-row">
  <div class="info"><div class="name">${esc(name)} <span class="pill">${pill}</span></div><span class="url">${esc(url)}</span></div>
  <button class="btn" type="button" data-copy="${esc(url)}">复制订阅链接</button>
  <a class="btn ghost" href="/sub/${day}.${kind}" target="_blank" rel="noopener">查看文件</a>
</div>`;
}

function ldScripts(items: object[]): string {
  return items.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('');
}

/* ------------------------------- Home ------------------------------- */

app.get('/', async (c) => {
  const env = c.env;
  const siteUrl = site(env);
  const today = shanghaiDay();
  let snap = await getSnapshot(env, today);
  const recent = await listSnapshots(env, 8);
  if (!snap && recent.length) snap = { ...recent[0], sources: [] };
  const last7 = recent.filter((r) => r.day !== snap?.day).slice(0, 6);
  const day = snap?.day || today;
  const y = day.slice(0, 4), m = Number(day.slice(5, 7)), d = Number(day.slice(8, 10));

  const homeFaq = [
    ...(GUIDE_BY_SLUG.get('free-nodes-guide')?.faq || []),
    { q: '本站的免费节点订阅多久更新一次？', a: '每天上午自动更新一次，订阅链接按日期生成；首页也提供 today / latest 永久链接，会自动指向最新一天的订阅文件。' },
  ];

  const subYaml = `${siteUrl}/sub/${day}.yaml`;
  const subTxt = `${siteUrl}/sub/${day}.txt`;

  const mainCol = `<section class="lead-story">
  <div class="kicker"><span class="k-main">今日头版</span><span class="kicker-sub">${snap ? '已更新 · ' + esc(fmtDateTime(snap.fetched_at)) + '（北京时间）' : '数据同步中，请稍后刷新'}</span></div>
  <h1>${y}年${m}月${d}日免费节点订阅</h1>
  <p class="lead-text">${snap
    ? `今日整理 <strong>${snap.node_count}</strong> 个免费节点，覆盖 <strong>${snap.region_count}</strong> 个地区、<strong>${snap.protocol_count}</strong> 种协议。下方提供 Clash / Mihomo（YAML）与 V2ray / 小火箭（TXT）两种订阅链接，按客户端复制即可导入。`
    : '免费节点订阅每天自动更新，提供 Clash / Mihomo（YAML）与 V2ray / 小火箭（TXT）两种订阅格式。今日数据正在同步，稍后刷新即可。'}</p>
  <div class="figures">
    <div><b>${snap ? snap.node_count : '—'}</b><span>今日节点</span></div>
    <div><b>${snap ? snap.protocol_count : '—'}</b><span>协议种类</span></div>
    <div><b>${snap ? snap.region_count : '—'}</b><span>覆盖地区</span></div>
    <div><b>${esc(day.slice(5).replace('-', '/'))}</b><span>数据日期</span></div>
  </div>
</section>`;

  const subCard = `<section class="sec" id="subscribe">
  <h2 class="sec-title"><span>今日订阅</span><span class="sec-sub">${esc(day)} 更新 · 复制链接后在客户端粘贴并更新</span></h2>
  ${subRow('Clash / Mihomo 订阅（YAML）', 'YAML', subYaml, 'yaml', day)}
  ${subRow('V2ray / 小火箭 通用订阅（TXT）', 'TXT', subTxt, 'txt', day)}
  <p class="hint">固定订阅地址：<code>/sub/latest.yaml</code>（Clash）与 <code>/sub/latest.txt</code>（V2ray / 小火箭），始终指向当天最新文件。第一次使用可看教程：<a href="/guides/clash-subscription-guide/">Clash 导入</a> · <a href="/guides/v2ray-subscription-guide/">V2rayN 导入</a> · <a href="/guides/shadowrocket-guide/">小火箭导入</a>。</p>
</section>`;

  const statsGrid = snap ? `<section class="sec">
  <h2 class="sec-title"><span>今日数据</span><span class="sec-sub">共 ${snap.node_count} 个节点 · 按协议与地区统计</span></h2>
  <div class="grid2">
    <div class="ledger"><h3>协议分布</h3>${bars(Object.entries(snap.protocols), 8)}</div>
    <div class="ledger"><h3>地区分布 · Top 8</h3>${bars(Object.entries(snap.regions), 8)}</div>
  </div>
</section>` : '';

  const trendRows = [snap, ...last7].filter(Boolean).map((s: any) => `<tr>
  <td><a href="/archive/${s.day.slice(0, 7)}/">${esc(s.day)}</a></td>
  <td>${s.node_count}</td>
  <td>${s.protocol_count}</td>
  <td>${s.region_count}</td>
  <td><a href="/sub/${s.day}.yaml">YAML</a> · <a href="/sub/${s.day}.txt">TXT</a></td>
</tr>`).join('');
  const trend = `<section class="sec">
  <h2 class="sec-title"><span>七日趋势</span><span class="sec-sub">每日节点数量变化 · 完整记录见 <a href="/archive/">历史归档</a></span></h2>
  <div class="table-wrap"><table><thead><tr><th>日期</th><th>节点数</th><th>协议数</th><th>地区数</th><th>订阅</th></tr></thead><tbody>${trendRows || '<tr><td colspan="5" class="empty">暂无数据</td></tr>'}</tbody></table></div>
</section>`;

  const steps = `<section class="sec">
  <h2 class="sec-title"><span>上手步骤</span><span class="sec-sub">第一次使用可以先看 <a href="/guides/free-nodes-guide/">免费节点完整使用教程</a></span></h2>
  <div class="steps">
    <div class="step"><b><i>01</i>选择客户端</b><p>Windows / macOS 推荐 Clash Verge Rev 或 V2rayN；Android 用 v2rayNG；iOS 用 Shadowrocket（小火箭）。</p></div>
    <div class="step"><b><i>02</i>复制订阅链接</b><p>Clash 系复制 YAML 订阅，V2rayN / v2rayNG / 小火箭复制 TXT 订阅，直接粘贴到客户端。</p></div>
    <div class="step"><b><i>03</i>更新并连接</b><p>更新订阅后测速，选择低延迟节点，打开系统代理或 TUN / VPN 开关即可使用。</p></div>
  </div>
</section>`;

  const faq = `<section class="sec">
  <h2 class="sec-title"><span>常见问题</span><span class="sec-sub">关于每日更新与使用的说明</span></h2>
  ${faqBlock(homeFaq)}
</section>`;

  const notice = `<div class="notice">提示：免费节点来源于公开分享，可能随时失效，本站每天自动更新。请勿在代理环境下登录网银等重要账户；详细说明见 <a href="/about/">关于我们</a>。</div>`;

  const hotPaths = await getHotPaths(env);
  const side = `<aside class="front-side">
  <div class="side-box">
    <h3>今日速览</h3>
    <dl class="side-facts">
      <div><dt>节点总数</dt><dd>${snap ? snap.node_count : '—'}</dd></div>
      <div><dt>协议种类</dt><dd>${snap ? snap.protocol_count : '—'}</dd></div>
      <div><dt>覆盖地区</dt><dd>${snap ? snap.region_count : '—'}</dd></div>
      <div><dt>最近更新</dt><dd class="small">${esc(fmtDateTime(snap?.fetched_at || new Date().toISOString()))}</dd></div>
    </dl>
  </div>
  <div class="side-box">
    <h3>固定订阅</h3>
    <div class="side-sub"><span class="mono">/sub/latest.yaml</span><button class="mini-copy" type="button" data-copy="${esc(siteUrl)}/sub/latest.yaml">复制</button></div>
    <div class="side-sub"><span class="mono">/sub/latest.txt</span><button class="mini-copy" type="button" data-copy="${esc(siteUrl)}/sub/latest.txt">复制</button></div>
    <p class="side-note">Clash 系客户端选 YAML；V2rayN、v2rayNG、小火箭选 TXT。两个地址每天自动指向最新节点。</p>
  </div>
  <div class="side-box">
    <h3>最近七日</h3>
    <ul class="side-list">${[snap, ...last7].filter(Boolean).slice(0, 7).map((s: any) => `<li><a href="/archive/${s.day.slice(0, 7)}/">${esc(s.day)}</a><span>${s.node_count} 个</span></li>`).join('')}</ul>
  </div>
  <div class="side-box">
    <h3>编辑推荐</h3>
    <ol class="side-reads">${rankByHot([...GUIDES], hotPaths, (g) => `/guides/${g.slug}/`).slice(0, 4).map((g) => `<li><a href="/guides/${g.slug}/">${esc(g.title)}</a></li>`).join('')}</ol>
  </div>
</aside>`;

  const body = `<div class="front-grid"><div class="front-main">${mainCol}${subCard}${statsGrid}${trend}${steps}${faq}${notice}</div>${side}</div>`;

  const tdk = buildHomeTdk(env, day, snap);

  const page = layout({
    title: tdk.title, description: tdk.description, canonical: `${siteUrl}/`, siteUrl, brand: env.BRAND, gaId: env.GA_ID, active: 'home',
    jsonLd: [websiteLd(env), orgLd(env), faqLd(homeFaq), breadcrumbLd([{ name: '首页', url: `${siteUrl}/` }])],
    body,
  });
  return html(c, page);
});

/* ------------------------------ Archive ------------------------------ */

app.get('/archive/', async (c) => {
  const env = c.env;
  const siteUrl = site(env);
  const res = await env.DB.prepare(
    `SELECT substr(day,1,7) AS ym, COUNT(*) AS days, MAX(day) AS last_day, SUM(node_count) AS total_nodes FROM snapshots GROUP BY ym ORDER BY ym DESC LIMIT 36`
  ).all<any>();
  const months = res.results || [];
  const rows = months.map((mo: any) => `<div class="month-row">
    <div><a class="m" href="/archive/${mo.ym}/">${esc(mo.ym.replace('-', ' 年 '))} 月</a> <span class="d">· 收录 ${mo.days} 天 · 累计 ${mo.total_nodes} 个节点</span></div>
    <div class="tags"><span class="chip">最新 ${esc(mo.last_day)}</span><a class="btn ghost sm" href="/archive/${mo.ym}/">查看月度归档</a></div>
  </div>`).join('');

  const body = `<div class="page-head"><nav class="crumbs"><a href="/">首页</a><span>/</span>历史归档</nav><h1>免费节点历史归档</h1><p>按月份查看每日免费节点数量与协议分布，并可下载对应日期的订阅文件。</p></div>
  <section class="card">${rows || '<div class="empty">归档数据准备中，请稍后访问。</div>'}</section>`;

  const page = layout({
    title: `免费节点历史归档 - ${env.BRAND}`, description: `每日免费节点订阅的历史归档：按月份查看每天的节点数量、协议与地区分布，下载 Clash / V2ray 订阅文件。`,
    canonical: `${siteUrl}/archive/`, siteUrl, brand: env.BRAND, gaId: env.GA_ID, active: 'archive',
    jsonLd: [breadcrumbLd([{ name: '首页', url: `${siteUrl}/` }, { name: '历史归档', url: `${siteUrl}/archive/` }])],
    body,
  });
  return html(c, page);
});

app.get('/archive/:ym/', async (c) => {
  const env = c.env;
  const siteUrl = site(env);
  const ym = c.req.param('ym').replace(/\/+$/, '');
  if (!/^\d{4}-\d{2}$/.test(ym)) return c.notFound();
  const res = await env.DB.prepare('SELECT * FROM snapshots WHERE day LIKE ?1 ORDER BY day DESC').bind(`${ym}-%`).all<any>();
  const rows = (res.results || []).map((r: any) => {
    const protos = Object.entries(JSON.parse(r.protocols || '{}')).slice(0, 3).map(([k, v]) => `<span class="chip">${esc(k)} ${v}</span>`).join('');
    const regions = Object.keys(JSON.parse(r.regions || '{}')).slice(0, 3).map((k) => `<span class="chip">${esc(k)}</span>`).join('');
    return `<tr>
      <td><strong>${esc(r.day)}</strong></td>
      <td>${r.node_count}</td>
      <td><div class="tags">${protos}</div></td>
      <td><div class="tags">${regions}</div></td>
      <td><a href="/sub/${r.day}.yaml">YAML</a> · <a href="/sub/${r.day}.txt">TXT</a></td>
    </tr>`;
  }).join('');
  if (!rows) return c.notFound();
  const body = `<div class="page-head"><nav class="crumbs"><a href="/">首页</a><span>/</span><a href="/archive/">历史归档</a><span>/</span>${esc(ym)}</nav><h1>${esc(ym)} 免费节点订阅归档</h1><p>以下为 ${esc(ym)} 每天更新的免费节点记录与订阅文件。</p></div>
  <section class="card"><div class="table-wrap"><table><thead><tr><th>日期</th><th>节点数</th><th>主要协议</th><th>主要地区</th><th>订阅文件</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;

  const page = layout({
    title: `${ym} 免费节点订阅归档 - ${env.BRAND}`, description: `${ym} 每日免费节点订阅归档：查看每天节点数量、主要协议与地区分布，下载当天 Clash（YAML）与 V2ray（TXT）订阅。`,
    canonical: `${siteUrl}/archive/${ym}/`, siteUrl, brand: env.BRAND, gaId: env.GA_ID, active: 'archive',
    jsonLd: [breadcrumbLd([{ name: '首页', url: `${siteUrl}/` }, { name: '历史归档', url: `${siteUrl}/archive/` }, { name: ym, url: `${siteUrl}/archive/${ym}/` }])],
    body,
  });
  return html(c, page);
});

/* --------------------------- Subscription files --------------------------- */

app.get('/sub/:file', async (c) => {
  const env = c.env;
  const file = c.req.param('file');
  const m = file.match(/^(today|latest|\d{4}-\d{2}-\d{2})\.(txt|yaml)$/);
  if (!m) return c.text('Not Found', 404);
  const kind = m[2] as 'txt' | 'yaml';
  let day = m[1];
  if (day === 'today' || day === 'latest') day = shanghaiDay();
  const content = await getSubscription(env, day, kind);
  if (!content) {
    const latest = await listSnapshots(env, 1);
    if (!latest.length) return c.text('Not Found', 404);
    const fallback = await getSubscription(env, latest[0].day, kind);
    if (!fallback) return c.text('Not Found', 404);
    c.header('Cache-Control', 'public, max-age=120, s-maxage=300');
    c.header('Content-Type', kind === 'yaml' ? 'text/yaml; charset=utf-8' : 'text/plain; charset=utf-8');
    c.header('Content-Disposition', `inline; filename="${latest[0].day}.${kind}"`);
    return c.body(fallback);
  }
  c.header('Cache-Control', 'public, max-age=300, s-maxage=600');
  c.header('Content-Type', kind === 'yaml' ? 'text/yaml; charset=utf-8' : 'text/plain; charset=utf-8');
  c.header('Content-Disposition', `inline; filename="${day}.${kind}"`);
  return c.body(content);
});

/* ------------------------------- Guides ------------------------------- */

function guideCard(g: Guide): string {
  return `<a class="guide-card" href="/guides/${g.slug}/">
  <span class="tag">${esc(g.tag)}</span>
  <h2>${esc(g.title)}</h2>
  <p>${esc(g.description)}</p>
</a>`;
}

app.get('/guides/', async (c) => {
  const env = c.env;
  const siteUrl = site(env);
  const hotPaths = await getHotPaths(env);
  const list = rankByHot([...GUIDES].sort((a, b) => (a.published < b.published ? 1 : -1)), hotPaths, (g) => `/guides/${g.slug}/`);
  const body = `<div class="page-head"><nav class="crumbs"><a href="/">首页</a><span>/</span>使用教程</nav><h1>免费节点使用教程与排错指南</h1><p>从客户端安装、订阅导入到节点超时排查，帮助你把每天的免费节点用起来。</p></div>
  <div class="guide-grid">${list.map(guideCard).join('')}</div>`;
  const page = layout({
    title: `免费节点使用教程与排错指南 - ${env.BRAND}`,
    description: '免费节点怎么用？Clash Verge Rev、V2rayN、v2rayNG、Shadowrocket 小火箭订阅导入教程，以及节点全部超时、DNS 泄露等常见问题的排查方法。',
    canonical: `${siteUrl}/guides/`, siteUrl, brand: env.BRAND, gaId: env.GA_ID, active: 'guides',
    jsonLd: [
      breadcrumbLd([{ name: '首页', url: `${siteUrl}/` }, { name: '使用教程', url: `${siteUrl}/guides/` }]),
      collectionPageLd('免费节点使用教程', '免费节点订阅导入与排错教程合集', `${siteUrl}/guides/`, list.map((g) => ({ name: g.title, url: `${siteUrl}/guides/${g.slug}/` }))),
    ],
    body,
  });
  return html(c, page);
});

app.get('/guides/:slug/', async (c) => {
  const env = c.env;
  const siteUrl = site(env);
  const slug = c.req.param('slug').replace(/\/+$/, '');
  const g = GUIDE_BY_SLUG.get(slug);
  if (!g) return c.notFound();
  const hotPaths = await getHotPaths(env);
  const related = rankByHot(GUIDES.filter((x) => x.slug !== g.slug), hotPaths, (x) => `/guides/${x.slug}/`).slice(0, 2);
  const canonical = `${siteUrl}/guides/${g.slug}/`;
  const descOverride = await getDescriptionOverride(env, `/guides/${g.slug}/`);
  const body = `<article class="article">
  <nav class="crumbs"><a href="/">首页</a><span>/</span><a href="/guides/">使用教程</a><span>/</span>${esc(g.tag)}</nav>
  <h1>${esc(g.h1)}</h1>
  <div class="meta"><span>${esc(env.BRAND)}编辑部</span><span>更新于 ${esc(g.modified)}</span><span>约 ${g.readingMinutes} 分钟读完</span></div>
  ${g.html}
  ${g.faq ? `<h2>常见问题</h2>${faqBlock(g.faq)}` : ''}
  <section class="card" style="margin-top:26px">
    <h2>获取今日免费节点</h2>
    <p class="lead">回到首页复制今天的 Clash / V2ray / 小火箭订阅链接，每天自动更新。</p>
    <a class="btn" href="/">查看今日免费节点订阅</a>
  </section>
  <h2>相关阅读</h2>
  <div class="guide-grid">${related.map(guideCard).join('')}</div>
</article>`;
  const lds: object[] = [
    articleLd(g, env),
    breadcrumbLd([{ name: '首页', url: `${siteUrl}/` }, { name: '使用教程', url: `${siteUrl}/guides/` }, { name: g.title, url: canonical }]),
  ];
  if (g.faq) lds.push(faqLd(g.faq));
  const page = layout({ title: `${g.title} - ${env.BRAND}`, description: descOverride || g.description, canonical, siteUrl, brand: env.BRAND, gaId: env.GA_ID, active: 'guides', ogType: 'article', jsonLd: lds, body });
  return html(c, page);
});

/* ----------------------------- Static pages ----------------------------- */

for (const key of Object.keys(STATIC_PAGES)) {
  const p = STATIC_PAGES[key];
  app.get(`/${key}/`, (c) => {
    const env = c.env;
    const siteUrl = site(env);
    const url = `${siteUrl}/${key}/`;
    const body = `<article class="article"><nav class="crumbs"><a href="/">首页</a><span>/</span>${esc(p.h1)}</nav><h1>${esc(p.h1)}</h1>${p.html}</article>`;
    const page = layout({
      title: p.title, description: p.description, canonical: url, siteUrl, brand: env.BRAND, gaId: env.GA_ID,
      jsonLd: [
        breadcrumbLd([{ name: '首页', url: `${siteUrl}/` }, { name: p.h1, url }]),
        { '@context': 'https://schema.org', '@type': key === 'about' ? 'AboutPage' : key === 'contact' ? 'ContactPage' : 'WebPage', name: p.h1, description: p.description, url, inLanguage: 'zh-CN' },
      ],
      body,
    });
    return html(c, page);
  });
  app.get(`/${key}`, (c) => c.redirect(`/${key}/`, 301));
}

/* ------------------------------- Feeds ------------------------------- */

app.get('/robots.txt', (c) => {
  const s = site(c.env);
  return c.text(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${s}/sitemap.xml\n`, 200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
});

app.get('/sitemap.xml', async (c) => {
  const env = c.env;
  const s = site(env);
  const latest = await listSnapshots(env, 1);
  const homeMod = latest[0]?.day || PAGE_LASTMOD;
  const months = await env.DB.prepare('SELECT substr(day,1,7) AS ym, MAX(day) AS last_day FROM snapshots GROUP BY ym ORDER BY ym DESC LIMIT 36').all<any>();
  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [
    { loc: `${s}/`, lastmod: homeMod, changefreq: 'daily', priority: '1.0' },
    { loc: `${s}/archive/`, lastmod: homeMod, changefreq: 'daily', priority: '0.6' },
    { loc: `${s}/guides/`, lastmod: '2026-12-16', changefreq: 'weekly', priority: '0.7' },
  ];
  for (const g of GUIDES) urls.push({ loc: `${s}/guides/${g.slug}/`, lastmod: g.modified, changefreq: 'monthly', priority: '0.7' });
  for (const mo of months.results || []) urls.push({ loc: `${s}/archive/${mo.ym}/`, lastmod: mo.last_day, changefreq: 'daily', priority: '0.5' });
  urls.push({ loc: `${s}/about/`, lastmod: PAGE_LASTMOD, changefreq: 'yearly', priority: '0.3' });
  urls.push({ loc: `${s}/contact/`, lastmod: PAGE_LASTMOD, changefreq: 'yearly', priority: '0.3' });
  urls.push({ loc: `${s}/privacy/`, lastmod: PAGE_LASTMOD, changefreq: 'yearly', priority: '0.2' });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`).join('\n')}\n</urlset>`;
  return c.body(xml, 200, { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600, s-maxage=1800' });
});

app.get('/rss.xml', (c) => {
  const env = c.env;
  const s = site(env);
  const list = [...GUIDES].sort((a, b) => (a.published < b.published ? 1 : -1));
  const items = list.map((g) => {
    const pub = new Date(`${g.published}T09:00:00+08:00`).toUTCString();
    return `<item><title>${esc(g.title)}</title><link>${s}/guides/${g.slug}/</link><guid isPermaLink="true">${s}/guides/${g.slug}/</guid><pubDate>${pub}</pubDate><description>${esc(g.description)}</description></item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(env.BRAND)} - 免费节点教程与每日订阅</title><link>${s}/</link><description>${esc(env.SITE_DESC)}</description><language>zh-CN</language>\n${items}\n</channel></rss>`;
  return c.body(xml, 200, { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' });
});

app.get('/favicon.svg', (c) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="5" fill="#b3261e"/><rect x="4" y="4" width="56" height="56" rx="3" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.5"/><text x="32" y="46" font-size="40" text-anchor="middle" fill="#ffffff" font-family="Songti SC,STSong,SimSun,serif" font-weight="700">每</text></svg>`;
  return c.body(svg, 200, { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' });
});

/* -------------------------------- APIs -------------------------------- */

app.get('/api/today', async (c) => {
  const env = c.env;
  const today = shanghaiDay();
  let snap = await getSnapshot(env, today);
  if (!snap) {
    const latest = await listSnapshots(env, 1);
    snap = latest[0] ? { ...latest[0], sources: [] } : null;
  }
  if (!snap) return c.json({ ok: false, error: 'no data yet' }, 404);
  c.header('Cache-Control', 'public, max-age=60, s-maxage=300');
  return c.json({ ok: true, data: snap, subscribe: { yaml: `${site(env)}/sub/${snap.day}.yaml`, txt: `${site(env)}/sub/${snap.day}.txt` } });
});

app.get('/api/health', (c) => c.json({ ok: true, service: 'meirijiedian', time: new Date().toISOString() }));

app.all('/api/admin/collect', async (c) => {
  const env = c.env;
  const token = c.req.query('token') || c.req.header('x-admin-token') || '';
  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) return c.json({ ok: false, error: 'unauthorized' }, 401);
  const day = c.req.query('day');
  const days = c.req.query('days');
  const backfill = Number(c.req.query('backfill') || '0');
  const opts: { backfill?: number; days?: string[] } = {};
  if (day && /^\d{4}-\d{2}-\d{2}$/.test(day)) opts.days = [day];
  else if (days) opts.days = days.split(',').map((d) => d.trim()).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
  else if (backfill > 0) opts.backfill = Math.min(120, Math.floor(backfill));
  let out;
  try {
    out = await collectDays(env, opts);
  } catch (e: any) {
    return c.json({ ok: false, error: String(e?.message || e) }, 500);
  }
  return c.json({ ok: true, ...out });
});

app.all('/api/admin/audit', async (c) => {
  const env = c.env;
  const token = c.req.query('token') || c.req.header('x-admin-token') || '';
  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) return c.json({ ok: false, error: 'unauthorized' }, 401);
  try {
    if (c.req.query('history') === '1') {
      const res = await env.DB.prepare('SELECT day, checked_at, status, details FROM audits ORDER BY day DESC LIMIT 30').all<any>();
      const history = (res.results || []).map((r: any) => ({ day: r.day, checked_at: r.checked_at, status: r.status, ...JSON.parse(r.details || '{}') }));
      return c.json({ ok: true, history });
    }
    const audit = await auditLatest(env, { day: c.req.query('day') || undefined });
    return c.json({ ok: true, audit });
  } catch (e: any) {
    return c.json({ ok: false, error: String(e?.message || e) }, 500);
  }
});

app.all('/api/admin/seo', async (c) => {
  const env = c.env;
  const token = c.req.query('token') || c.req.header('x-admin-token') || '';
  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) return c.json({ ok: false, error: 'unauthorized' }, 401);
  try {
    if (c.req.query('history') === '1') {
      const res = await env.DB.prepare('SELECT day, checked_at, status, error, ga, gsc, actions FROM seo_daily ORDER BY day DESC LIMIT 30').all<any>();
      const history = (res.results || []).map((r: any) => ({ day: r.day, checked_at: r.checked_at, status: r.status, error: r.error, ga: JSON.parse(r.ga || '{}'), gsc: JSON.parse(r.gsc || '{}'), actions: JSON.parse(r.actions || '[]') }));
      return c.json({ ok: true, history });
    }
    const seo = await runSeoReview(env, { day: c.req.query('day') || undefined });
    return c.json({ ok: true, seo });
  } catch (e: any) {
    return c.json({ ok: false, error: String(e?.message || e) }, 500);
  }
});

/* ------------------------------- 404 / errors ------------------------------- */

app.notFound((c) => {
  const env = c.env;
  const siteUrl = site(env);
  const body = `<div class="page-head" style="text-align:center;padding:40px 0 10px"><h1>404 · 页面不存在</h1><p>你访问的页面可能已被移除，或者链接输入有误。</p></div>
  <section class="card" style="text-align:center"><p class="lead">你可以回到首页查看今日免费节点订阅，或者阅读使用教程。</p><a class="btn" href="/">查看今日免费节点</a> <a class="btn ghost" href="/guides/">使用教程</a></section>`;
  const page = layout({ title: `页面不存在 - ${env.BRAND}`, description: '页面不存在', canonical: `${siteUrl}/404/`, siteUrl, brand: env.BRAND, gaId: env.GA_ID, noindex: true, body });
  return html(c, page, 404, 'no-store');
});

app.onError((err, c) => {
  return c.text('服务暂时不可用，请稍后再试。', 500);
});

export default {
  fetch: (req: Request, env: Env, ctx: ExecutionContext) => app.fetch(req, env, ctx),
  scheduled: async (_event: ScheduledEvent, env: Env, ctx: ExecutionContext) => {
    ctx.waitUntil((async () => {
      try { await collectDays(env); } catch { /* collect error */ }
      try { await auditLatest(env); } catch { /* audit error */ }
    })());
  },
};
