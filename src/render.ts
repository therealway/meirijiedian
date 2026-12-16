export function esc(s: unknown): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function fmtDate(day: string): string {
  const [y, m, d] = day.split('-');
  return `${Number(m)}月${Number(d)}日`;
}

export function fmtDateTime(iso: string): string {
  try {
    const d = new Date(new Date(iso).getTime() + 8 * 3600 * 1000);
    const p = (n: number) => String(n).padStart(2, '0');
    return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
  } catch {
    return iso;
  }
}

const CSS = `
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
:root{--paper:#f6f1e6;--paper2:#ece4d4;--card:#fbf8f0;--ink:#1b1916;--text:#1b1916;--muted:#6d6458;--line:#d8cebb;--line2:#b9ad97;--accent:#b3261e;--accent2:#8f1d16;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,"Courier New",monospace;--sans:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;--serif:"Songti SC","STSong","Noto Serif SC","Source Han Serif SC","SimSun",Georgia,"Times New Roman",serif}
body{margin:0;font-family:var(--sans);background:var(--paper);color:var(--text);line-height:1.78;font-size:16px;-webkit-font-smoothing:antialiased}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline;text-underline-offset:3px}
img{max-width:100%}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.topline{background:var(--ink);color:#e6ddcd;font-size:12px;letter-spacing:.05em}
.topline-in{display:flex;justify-content:space-between;gap:14px;height:32px;align-items:center}
header.site{background:var(--paper)}
.masthead{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;padding:22px 0 16px}
.mh-side{font-size:12.5px;color:var(--muted);display:flex;flex-direction:column;gap:1px;line-height:1.55}
.mh-r{text-align:right;align-items:flex-end}
.mh-cap{font-size:11px;letter-spacing:.18em;color:var(--accent);font-weight:700}
.brand{display:inline-flex;align-items:center;gap:12px;color:var(--ink);justify-self:center}
.brand:hover{text-decoration:none}
.seal{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;background:var(--accent);color:#fff;font-family:var(--serif);font-size:25px;font-weight:700;line-height:1;border-radius:3px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.2);flex:none}
.brand-name{font-family:var(--serif);font-size:38px;font-weight:900;letter-spacing:.1em;line-height:1}
.nav{border-top:2px solid var(--ink);border-bottom:1px solid var(--ink);display:flex;align-items:center;justify-content:center}
.nav ul{display:flex;gap:0;list-style:none;margin:0;padding:0;justify-content:center;flex-wrap:wrap}
.nav ul a{display:block;padding:10px 24px;font-size:14.5px;color:var(--ink);font-weight:600;letter-spacing:.08em}
.nav ul a:hover{color:var(--accent);text-decoration:none}
.nav ul a.on{color:var(--accent);box-shadow:inset 0 -3px 0 var(--accent)}
.menu-btn{display:none}
main{padding:28px 0 56px}
/* front page */
.front-grid{display:grid;grid-template-columns:minmax(0,1fr) 288px;gap:38px;align-items:start}
.front-side{position:sticky;top:20px;display:flex;flex-direction:column;gap:24px}
.kicker{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.kicker .k-main{background:var(--accent);color:#fff;font-size:12px;font-weight:700;letter-spacing:.16em;padding:2px 10px}
.kicker-sub{font-size:12.5px;color:var(--muted);letter-spacing:.02em}
.lead-story h1{font-family:var(--serif);font-size:clamp(30px,4.4vw,46px);line-height:1.22;margin:0 0 14px;font-weight:900;letter-spacing:.01em}
.lead-text{font-size:16.5px;margin:0 0 20px;color:#2d2924}
.lead-text::first-letter{font-family:var(--serif);font-size:46px;float:left;line-height:.95;padding:4px 8px 0 0;color:var(--accent);font-weight:900}
.figures{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);margin:0 0 6px}
.figures>div{padding:12px 12px 11px;border-left:1px solid var(--line)}
.figures>div:first-child{border-left:0;padding-left:0}
.figures b{display:block;font-family:var(--serif);font-size:32px;line-height:1.15;font-variant-numeric:tabular-nums}
.figures span{font-size:12px;color:var(--muted);letter-spacing:.06em}
.sec{margin-top:34px}
.sec-title{display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-family:var(--serif);font-size:22px;margin:0 0 14px;padding-bottom:8px;border-bottom:2px solid var(--ink);line-height:1.3}
.sec-title>span:first-child::before{content:"■";color:var(--accent);font-size:12px;margin-right:8px;vertical-align:2px}
.sec-sub{font-family:var(--sans);font-weight:400;font-size:12.5px;color:var(--muted);letter-spacing:.02em}
.sub-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;border:1px solid var(--ink);background:var(--card);padding:14px 16px}
.sub-row + .sub-row{margin-top:10px}
.sub-row .info{flex:1 1 280px;min-width:0}
.sub-row .name{font-family:var(--serif);font-weight:700;font-size:17px;display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.sub-row .pill{font-family:var(--sans);font-size:11px;letter-spacing:.1em;border:1px solid var(--ink);padding:1px 7px;font-weight:700;background:var(--paper2);color:var(--ink)}
.sub-row .url{font-family:var(--mono);font-size:12.5px;color:var(--muted);word-break:break-all;display:block;margin-top:3px}
.btn{appearance:none;display:inline-block;border:1px solid var(--accent);cursor:pointer;font:inherit;font-weight:700;font-size:13.5px;padding:8px 15px;background:var(--accent);color:#fff;border-radius:0;white-space:nowrap;line-height:1.5;transition:background .12s ease}
.btn:hover{background:var(--ink);border-color:var(--ink);color:var(--paper);text-decoration:none}
.btn:active{transform:translateY(1px)}
.btn.ghost{background:transparent;color:var(--ink);border-color:var(--ink)}
.btn.ghost:hover{background:var(--ink);color:var(--paper)}
.btn.sm{padding:4px 10px;font-size:12px}
.hint{font-size:12.5px;color:var(--muted);margin:12px 0 0;line-height:1.75}
.hint code,.article code,.article p code,.article li code{font-family:var(--mono);font-size:12.5px;background:var(--paper2);padding:1px 5px;border:1px solid var(--line);border-radius:0}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}
.ledger h3{font-size:12.5px;letter-spacing:.12em;color:var(--muted);margin:0 0 10px;font-weight:700}
.bars{display:grid;gap:8px;margin-top:4px}
.bar{display:grid;grid-template-columns:92px 1fr 38px;gap:10px;align-items:center;font-size:13.5px}
.bar .t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar .track{height:7px;background:var(--paper2);border:1px solid var(--line)}
.bar .fill{height:100%;background:var(--ink);min-width:3px}
.bar:first-child .fill{background:var(--accent)}
.bar .n{text-align:right;font-family:var(--mono);font-size:12px;color:var(--muted)}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{padding:9px 10px;text-align:left;border-bottom:1px solid var(--line);vertical-align:top}
th{font-size:12px;letter-spacing:.08em;color:var(--muted);font-weight:700;border-bottom:1px solid var(--ink)}
tr:last-child td{border-bottom:0}
td a{text-decoration:underline;text-underline-offset:2px}
.table-wrap{overflow-x:auto;border-top:1px solid var(--ink)}
.steps{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line)}
.step{padding:16px 20px 2px 0;border-right:1px solid var(--line)}
.step+.step{padding-left:20px}
.step:last-child{border-right:0;padding-right:0}
.step b{display:flex;gap:10px;align-items:baseline;font-family:var(--serif);font-size:18px}
.step i{font-style:normal;font-family:var(--serif);font-size:30px;color:var(--accent);line-height:1;font-weight:900}
.step p{margin:6px 0 0;font-size:13.5px;color:var(--muted)}
details.faq{border-bottom:1px dotted var(--line2);padding:0}
details.faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:14px;padding:12px 0;font-weight:700;font-size:15.5px}
details.faq summary::-webkit-details-marker{display:none}
details.faq summary:after{content:"＋";color:var(--accent);font-weight:400}
details.faq[open] summary:after{content:"－"}
details.faq .a{padding:0 0 14px;color:var(--muted);font-size:14.5px}
.notice{margin-top:28px;padding:12px 16px;border-left:3px solid var(--accent);background:var(--paper2);font-size:13px;color:#4e463c}
.notice a{text-decoration:underline}
/* sidebar */
.side-box{border-top:2px solid var(--ink);padding-top:10px}
.side-box h3{font-family:var(--serif);font-size:17px;margin:0 0 8px;letter-spacing:.05em}
.side-facts{margin:0}
.side-facts div{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:7px 0;border-bottom:1px dotted var(--line2)}
.side-facts dt{font-size:13px;color:var(--muted)}
.side-facts dd{margin:0;font-family:var(--serif);font-size:22px;font-weight:900;font-variant-numeric:tabular-nums}
.side-facts dd.small{font-family:var(--mono);font-size:12px;font-weight:400}
.side-sub{display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--line2);background:var(--card);padding:6px 8px;margin-bottom:8px}
.side-sub .mono{font-family:var(--mono);font-size:12px}
.mini-copy{border:1px solid var(--ink);background:transparent;font:inherit;font-size:11.5px;padding:1px 8px;cursor:pointer;color:var(--ink);font-weight:600;white-space:nowrap}
.mini-copy:hover{background:var(--ink);color:var(--paper)}
.side-note{font-size:12.5px;color:var(--muted);margin:8px 0 0;line-height:1.65}
.side-list{list-style:none;margin:0;padding:0}
.side-list li{display:flex;justify-content:space-between;align-items:baseline;padding:6px 0;border-bottom:1px dotted var(--line2);font-size:13px}
.side-list a{color:var(--ink);font-family:var(--mono);font-size:12px}
.side-list a:hover{color:var(--accent)}
.side-list span{color:var(--muted);font-size:12px}
.side-reads{margin:0;padding-left:18px}
.side-reads li{margin:0 0 7px;font-size:13.5px;line-height:1.55}
.side-reads a{color:var(--ink)}
.side-reads a:hover{color:var(--accent)}
/* inner pages */
.page-head{padding-bottom:14px;border-bottom:2px solid var(--ink);margin-bottom:22px}
.page-head h1{font-family:var(--serif);font-size:clamp(26px,3.4vw,36px);margin:6px 0 6px;line-height:1.25}
.page-head p{margin:0;color:var(--muted);font-size:14.5px}
.crumbs{font-size:12.5px;color:var(--muted);margin-bottom:6px}
.crumbs a{color:var(--muted)}
.crumbs span{opacity:.5;margin:0 5px}
.card{background:transparent;border:0;border-top:1px solid var(--ink);border-radius:0;padding:16px 0 0;box-shadow:none}
.card h2{font-family:var(--serif);font-size:21px;margin:0 0 6px;line-height:1.4}
.card h2 .sub{font-family:var(--sans);font-weight:400;color:var(--muted);font-size:12.5px;margin-left:8px}
.card .lead{color:var(--muted);font-size:14px;margin:0 0 12px}
.month-row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 0;border-bottom:1px dotted var(--line2)}
.month-row:last-child{border-bottom:0}
.month-row .m{font-family:var(--serif);font-size:20px;font-weight:700;color:var(--ink)}
.month-row .d{color:var(--muted);font-size:13px}
.tags{display:flex;gap:6px;flex-wrap:wrap}
.chip{display:inline-block;font-size:12px;background:var(--paper2);border:1px solid var(--line);padding:1px 8px;color:var(--muted)}
.empty{padding:30px 10px;text-align:center;color:var(--muted)}
.guide-grid{display:block;border-top:1px solid var(--ink)}
.guide-card{display:grid;grid-template-columns:96px 1fr;column-gap:18px;align-items:start;background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:18px 0;color:var(--text);box-shadow:none}
.guide-card:hover{text-decoration:none}
.guide-card:hover h2{color:var(--accent)}
.guide-card .tag{grid-row:1 / span 2;font-size:12px;color:var(--accent);border:1px solid var(--accent);padding:2px 6px;text-align:center;font-weight:700;line-height:1.5;align-self:start}
.guide-card h2{font-family:var(--serif);font-size:21px;margin:0 0 4px;line-height:1.42;transition:color .1s ease}
.guide-card p{margin:0;color:var(--muted);font-size:14px}
.article{max-width:770px;margin:0 auto}
.article h1{font-family:var(--serif);font-size:clamp(28px,3.6vw,38px);line-height:1.3;margin:8px 0 10px;letter-spacing:.01em}
.article .meta{display:flex;gap:16px;flex-wrap:wrap;color:var(--muted);font-size:13px;padding-bottom:12px;border-bottom:1px solid var(--line);margin-bottom:22px}
.article h2{font-family:var(--serif);font-size:24px;margin:30px 0 8px;line-height:1.4;padding-bottom:5px;border-bottom:1px solid var(--line)}
.article h2::before{content:"§ ";color:var(--accent)}
.article h3{font-size:17px;margin:20px 0 6px}
.article p,.article li{color:#2d2924}
.article ul,.article ol{padding-left:22px}
.article li{margin:5px 0}
.article pre{background:var(--ink);color:#f3ead9;padding:14px 16px;border-radius:0;overflow-x:auto;font-size:13px;line-height:1.6;border-left:4px solid var(--accent)}
.article pre code{background:transparent;border:0;padding:0;color:inherit}
.article table{display:block;overflow-x:auto;margin:14px 0;border-top:1px solid var(--ink)}
.article a{text-decoration:underline;text-underline-offset:2px}
.article .guide-card a,.article .btn{text-decoration:none}
.article .card{border-top:2px solid var(--ink);margin-top:28px;padding-top:16px}
footer.site{margin-top:34px;background:var(--ink);color:#cfc5b4;font-size:13.5px;padding:30px 0 24px}
.foot-top{display:flex;gap:24px;align-items:flex-start;padding-bottom:20px;border-bottom:1px solid #3a3530}
.foot-brand{display:flex;align-items:center;gap:10px;font-family:var(--serif);font-weight:900;font-size:22px;color:#fff;white-space:nowrap;letter-spacing:.08em}
.seal.small{width:26px;height:26px;font-size:17px;box-shadow:none}
.foot-top p{margin:0;color:#a99e8c;font-size:13px;line-height:1.8;max-width:760px}
.foot-bottom{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:14px;color:#8e8474;font-size:12.5px}
footer a{color:#cfc5b4}
footer .links{display:flex;gap:18px;flex-wrap:wrap}
#toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,16px);background:var(--accent);color:#fff;padding:9px 18px;font-size:14px;opacity:0;pointer-events:none;transition:all .18s ease;z-index:99}
#toast.show{opacity:1;transform:translate(-50%,0)}
@media(max-width:920px){
.front-grid{grid-template-columns:1fr}
.front-side{position:static;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
}
@media(max-width:760px){
.hide-m{display:none}
.sec-title{flex-direction:column;align-items:flex-start;gap:2px}
.topline-in{justify-content:center;height:28px}
.masthead{grid-template-columns:1fr;text-align:center;gap:8px;padding:16px 0 12px}
.mh-side{display:none}
.brand-name{font-size:32px}
.nav{display:block;position:relative}
.nav ul{display:none;flex-direction:column;align-items:stretch;padding:4px 0 8px}
.nav ul.open{display:flex}
.nav ul a{padding:10px 4px;border-bottom:1px dotted var(--line);text-align:left;box-shadow:none!important}
.nav ul a.on{box-shadow:none}
.menu-btn{display:flex;align-items:center;justify-content:space-between;width:100%;background:transparent;border:0;padding:10px 2px;font:inherit;font-weight:700;font-size:14px;color:var(--ink);letter-spacing:.1em;cursor:pointer}
.figures{grid-template-columns:repeat(2,1fr)}
.figures>div:nth-child(3){border-left:0;padding-left:0;border-top:1px solid var(--line)}
.figures>div:nth-child(4){border-top:1px solid var(--line)}
.grid2,.steps{grid-template-columns:1fr}
.step,.step+.step{border-right:0;padding:14px 0 8px;border-bottom:1px solid var(--line)}
.front-side{grid-template-columns:1fr}
.guide-card{grid-template-columns:1fr;row-gap:6px}
.guide-card .tag{grid-row:auto;justify-self:start}
.foot-top{flex-direction:column;gap:12px}
.card{padding-top:14px}
}
`.trim();

const SCRIPT = `(function(){var t=document.getElementById('toast'),h;function tip(m){if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(h);h=setTimeout(function(){t.classList.remove('show')},1800)}
async function cp(v){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(v);return true}}catch(e){}
try{var ta=document.createElement('textarea');ta.value=v;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var ok=document.execCommand('copy');document.body.removeChild(ta);return ok}catch(e){return false}}
document.addEventListener('click',async function(e){var b=e.target.closest('[data-copy]');if(b){var v=b.getAttribute('data-copy');if(!v){var s=b.getAttribute('data-copy-target');var el=s&&document.querySelector(s);v=el?(el.value||el.textContent||''):''}
var ok=await cp(v);tip(ok?'已复制到剪贴板':'复制失败，请手动复制');return}
var mb=e.target.closest('.menu-btn');if(mb){var ul=document.querySelector('.nav ul');if(ul)ul.classList.toggle('open')}});
})();`;

function gaTag(id: string): string {
  const safe = String(id || '').replace(/[^A-Za-z0-9-]/g, '');
  if (!safe) return '';
  return `<link rel="preconnect" href="https://www.googletagmanager.com"><script async src="https://www.googletagmanager.com/gtag/js?id=${safe}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${safe}");</script>`;
}

export interface LayoutOpts {
  title: string;
  description: string;
  canonical: string;
  body: string;
  siteUrl: string;
  brand: string;
  active?: string;
  noindex?: boolean;
  jsonLd?: object[];
  ogType?: string;
  gaId?: string;
}

export function layout(o: LayoutOpts): string {
  const ld = (o.jsonLd || []).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('');
  const now = new Date(Date.now() + 8 * 3600 * 1000);
  const week = ['日', '一', '二', '三', '四', '五', '六'][now.getUTCDay()];
  const dateStr = `${now.getUTCFullYear()}年${now.getUTCMonth() + 1}月${now.getUTCDate()}日 星期${week}`;
  const nav = (href: string, label: string, key: string) =>
    `<li><a href="${href}"${o.active === key ? ' class="on" aria-current="page"' : ''}>${label}</a></li>`;
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<meta name="robots" content="${o.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1'}">
<link rel="canonical" href="${esc(o.canonical)}">
<meta property="og:type" content="${esc(o.ogType || 'website')}">
<meta property="og:site_name" content="${esc(o.brand)}">
<meta property="og:locale" content="zh_CN">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${esc(o.canonical)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.description)}">
<meta name="theme-color" content="#b3261e">
<link rel="alternate" type="application/rss+xml" title="${esc(o.brand)} RSS" href="/rss.xml">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${gaTag(o.gaId || '')}
<style>${CSS}</style>
${ld}
</head>
<body>
<header class="site">
  <div class="topline"><div class="wrap topline-in"><span>每日节点 · meirijiedian.com</span><span class="hide-m">每天上午更新 · 免费公益 · 仅供学习与网络测试</span></div></div>
  <div class="wrap masthead">
    <div class="mh-side mh-l"><span class="mh-cap">今日</span><span>${dateStr}</span></div>
    <a class="brand" href="/"><span class="seal" aria-hidden="true">每</span><span class="brand-name">每日节点</span></a>
    <div class="mh-side mh-r"><span class="mh-cap">订阅格式</span><span>Clash YAML / V2ray TXT</span></div>
  </div>
  <div class="wrap"><nav class="nav" aria-label="主导航">
    <button class="menu-btn" type="button" aria-label="打开栏目菜单"><span>栏目</span><span aria-hidden="true">☰</span></button>
    <ul>${nav('/', '今日节点', 'home')}${nav('/archive/', '历史归档', 'archive')}${nav('/guides/', '使用教程', 'guides')}${nav('/about/', '关于', 'about')}</ul>
  </nav></div>
</header>
<main><div class="wrap">${o.body}</div></main>
<footer class="site">
  <div class="wrap foot-top">
    <div class="foot-brand"><span class="seal small" aria-hidden="true">每</span>每日节点</div>
    <p>每天整理并发布 Clash、V2ray、Shadowrocket 免费节点订阅，同时记录每日节点数量、协议与地区变化。免费节点仅用于学习、研究与网络连通性测试，请遵守所在地区法律法规。</p>
  </div>
  <div class="wrap foot-bottom">
    <span>© 2026 每日节点 · meirijiedian.com</span>
    <div class="links"><a href="/about/">关于我们</a><a href="/privacy/">隐私政策</a><a href="/contact/">联系我们</a><a href="/sitemap.xml">网站地图</a><a href="/rss.xml">RSS</a></div>
  </div>
</footer>
<div id="toast" role="status" aria-live="polite"></div>
<script>${SCRIPT}</script>
</body>
</html>`;
}

export function faqBlock(items: { q: string; a: string }[]): string {
  return items.map((f) => `<details class="faq"><summary>${esc(f.q)}</summary><div class="a">${esc(f.a)}</div></details>`).join('');
}
