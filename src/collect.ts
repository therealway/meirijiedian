import type { Env } from './types';

const TZ_OFFSET_MS = 8 * 60 * 60 * 1000;
const UA = 'Mozilla/5.0 (compatible; MeiriJieDianBot/1.0; +https://meirijiedian.com/about/)';

export function shanghaiDay(ts = Date.now()): string {
  return new Date(ts + TZ_OFFSET_MS).toISOString().slice(0, 10);
}

export function shiftDay(day: string, delta: number): string {
  const d = new Date(day + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

const CN_REGIONS: [string[], string][] = [
  [['香港', '港'], '香港'],
  [['台湾', '台灣', '台北'], '台湾'],
  [['日本', '东京', '大阪'], '日本'],
  [['新加坡', '狮城'], '新加坡'],
  [['美国', '美國', '洛杉矶', '硅谷', '圣何塞', '西雅图', '纽约', '芝加哥', '达拉斯', '凤凰城', '亚特兰大', '迈阿密', '拉斯维加斯'], '美国'],
  [['韩国', '韓國', '首尔'], '韩国'],
  [['英国', '英國', '伦敦'], '英国'],
  [['德国', '德國', '法兰克福'], '德国'],
  [['荷兰', '荷蘭', '阿姆斯特丹'], '荷兰'],
  [['法国', '法國', '巴黎'], '法国'],
  [['加拿大', '多伦多', '温哥华'], '加拿大'],
  [['澳大利亚', '澳洲', '悉尼'], '澳大利亚'],
  [['俄罗斯', '俄羅斯', '莫斯科'], '俄罗斯'],
  [['印度'], '印度'],
  [['土耳其'], '土耳其'],
  [['巴西'], '巴西'],
  [['阿根廷'], '阿根廷'],
  [['意大利', '義大利', '米兰'], '意大利'],
  [['西班牙', '马德里'], '西班牙'],
  [['瑞士', '苏黎世'], '瑞士'],
  [['瑞典'], '瑞典'],
  [['芬兰'], '芬兰'],
  [['波兰'], '波兰'],
  [['乌克兰'], '乌克兰'],
  [['越南'], '越南'],
  [['泰国'], '泰国'],
  [['马来'], '马来西亚'],
  [['菲律宾'], '菲律宾'],
  [['印尼', '印度尼西亚'], '印度尼西亚'],
  [['阿联酋', '迪拜'], '阿联酋'],
  [['中国', '回国'], '中国'],
];

const CODE_REGIONS: Record<string, string> = {
  HK: '香港', TW: '台湾', JP: '日本', SG: '新加坡', US: '美国', USA: '美国', KR: '韩国',
  UK: '英国', GB: '英国', DE: '德国', NL: '荷兰', FR: '法国', CA: '加拿大', AU: '澳大利亚',
  RU: '俄罗斯', IN: '印度', TR: '土耳其', BR: '巴西', AR: '阿根廷', IT: '意大利', ES: '西班牙',
  CH: '瑞士', SE: '瑞典', FI: '芬兰', PL: '波兰', UA: '乌克兰', VN: '越南', TH: '泰国',
  MY: '马来西亚', PH: '菲律宾', ID: '印度尼西亚', AE: '阿联酋', CN: '中国',
};

export function detectRegion(rawName: string): string {
  const name = (rawName || '').trim();
  if (!name) return '其他';
  for (const [keys, region] of CN_REGIONS) {
    for (const k of keys) {
      if (name.includes(k)) return region;
    }
  }
  const tokens = name.toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean);
  for (const t of tokens) {
    if (CODE_REGIONS[t]) return CODE_REGIONS[t];
  }
  return '其他';
}

const PROTO_LABEL: Record<string, string> = {
  ss: 'Shadowsocks', ssr: 'SSR', vmess: 'VMess', vless: 'VLESS', trojan: 'Trojan',
  hysteria: 'Hysteria', hysteria2: 'Hysteria2', hy2: 'Hysteria2', tuic: 'TUIC',
  socks: 'SOCKS5', socks5: 'SOCKS5', http: 'HTTP', https: 'HTTP', wireguard: 'WireGuard', wg: 'WireGuard',
  anytls: 'AnyTLS', snell: 'Snell', juicity: 'Juicity',
};

function decodeBase64(input: string): string | null {
  try {
    const cleaned = input.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
    const pad = cleaned.length % 4 === 0 ? '' : '='.repeat(4 - (cleaned.length % 4));
    const bin = atob(cleaned + pad);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder('utf-8').decode(bytes);
  } catch {
    return null;
  }
}

function safeDecodeURI(s: string): string {
  try { return decodeURIComponent(s); } catch { return s; }
}

export interface ParsedNodes {
  count: number;
  protocols: Record<string, number>;
  regions: Record<string, number>;
}

/** Parse a base64 (or plain) v2ray-style subscription body. */
export function parseSubscriptionTxt(body: string): ParsedNodes {
  let text = body.trim();
  if (!text.includes('://')) {
    const decoded = decodeBase64(text);
    if (decoded) text = decoded;
  }
  const protocols: Record<string, number> = {};
  const regions: Record<string, number> = {};
  let count = 0;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.includes('://') === false) continue;
    const sep = line.indexOf('://');
    const scheme = line.slice(0, sep).toLowerCase();
    let name = '';
    const hashAt = line.indexOf('#');
    if (scheme === 'vmess') {
      const payload = line.slice(sep + 3);
      const json = decodeBase64(payload.split('#')[0]);
      if (json) {
        try {
          const obj = JSON.parse(json);
          name = String(obj.ps || obj.add || '');
        } catch { /* ignore */ }
      }
    } else if (hashAt >= 0) {
      name = safeDecodeURI(line.slice(hashAt + 1));
    }
    const proto = PROTO_LABEL[scheme] || scheme.toUpperCase();
    protocols[proto] = (protocols[proto] || 0) + 1;
    const region = detectRegion(name);
    regions[region] = (regions[region] || 0) + 1;
    count++;
  }
  return { count, protocols: sortRecord(protocols), regions: sortRecord(regions) };
}

function sortRecord(rec: Record<string, number>): Record<string, number> {
  return Object.fromEntries(Object.entries(rec).sort((a, b) => b[1] - a[1]));
}

export function sourceUrls(day: string): { txt: string; yaml: string } {
  const y = day.slice(0, 4);
  const m = day.slice(5, 7);
  const compact = day.replace(/-/g, '');
  return {
    txt: `https://static.v2rayshare.net/${y}/${m}/${compact}.txt`,
    yaml: `https://static.v2rayshare.net/${y}/${m}/${compact}.yaml`,
  };
}

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: '*/*' },
      signal: AbortSignal.timeout(15000),
      cf: { cacheTtl: 300, cacheEverything: true },
    });
    if (!res.ok) return null;
    const text = await res.text();
    return text && text.trim().length > 20 ? text : null;
  } catch {
    return null;
  }
}

async function storeDay(env: Env, day: string): Promise<{ day: string; ok: boolean; nodes?: number }> {
  const urls = sourceUrls(day);
  const [txt, yaml] = await Promise.all([fetchText(urls.txt), fetchText(urls.yaml)]);
  if (!txt && !yaml) return { day, ok: false };
  const parsed = parseSubscriptionTxt(txt || '');
  const nowIso = new Date().toISOString();
  const sources: string[] = [];
  if (txt) sources.push(urls.txt);
  if (yaml) sources.push(urls.yaml);

  await env.DB.prepare(
    `INSERT INTO snapshots (day, fetched_at, node_count, protocol_count, region_count, protocols, regions, sources)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
     ON CONFLICT(day) DO UPDATE SET fetched_at=?2, node_count=?3, protocol_count=?4, region_count=?5, protocols=?6, regions=?7, sources=?8`
  ).bind(
    day, nowIso, parsed.count, Object.keys(parsed.protocols).length, Object.keys(parsed.regions).length,
    JSON.stringify(parsed.protocols), JSON.stringify(parsed.regions), JSON.stringify(sources)
  ).run();

  for (const [kind, content] of [['txt', txt], ['yaml', yaml]] as const) {
    if (!content) continue;
    await env.DB.prepare(
      `INSERT INTO subscriptions (day, kind, content, bytes, updated_at) VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT(day, kind) DO UPDATE SET content=?3, bytes=?4, updated_at=?5`
    ).bind(day, kind, content, content.length, nowIso).run();
    // Keep the hot copy in KV for fast edge reads.
    await env.SUB.put(`sub:${day}:${kind}`, content);
  }
  return { day, ok: true, nodes: parsed.count };
}

export async function collectDays(env: Env, opts: { backfill?: number; days?: string[] } = {}) {
  const today = shanghaiDay();
  const results: { day: string; ok: boolean; nodes?: number }[] = [];
  if (opts.days && opts.days.length) {
    for (const d of opts.days) results.push(await storeDay(env, d));
  } else if (opts.backfill && opts.backfill > 0) {
    for (let i = 0; i < opts.backfill; i++) {
      const r = await storeDay(env, shiftDay(today, -i));
      results.push(r);
      if (!r.ok && i >= 3) break;
    }
  } else {
    for (const delta of [0, -1, -2]) results.push(await storeDay(env, shiftDay(today, delta)));
  }
  return { today, results };
}

export async function getSnapshot(env: Env, day: string): Promise<{
  day: string; fetched_at: string; node_count: number; protocol_count: number; region_count: number;
  protocols: Record<string, number>; regions: Record<string, number>; sources: string[];
} | null> {
  const row = await env.DB.prepare('SELECT * FROM snapshots WHERE day = ?1').bind(day).first<any>();
  if (!row) return null;
  return {
    day: row.day, fetched_at: row.fetched_at, node_count: row.node_count,
    protocol_count: row.protocol_count, region_count: row.region_count,
    protocols: JSON.parse(row.protocols || '{}'), regions: JSON.parse(row.regions || '{}'),
    sources: JSON.parse(row.sources || '[]'),
  };
}

export async function listSnapshots(env: Env, limit = 60, offset = 0) {
  const res = await env.DB.prepare('SELECT * FROM snapshots ORDER BY day DESC LIMIT ?1 OFFSET ?2').bind(limit, offset).all<any>();
  return (res.results || []).map((row: any) => ({
    day: row.day as string, fetched_at: row.fetched_at as string, node_count: row.node_count as number,
    protocol_count: row.protocol_count as number, region_count: row.region_count as number,
    protocols: JSON.parse(row.protocols || '{}') as Record<string, number>,
    regions: JSON.parse(row.regions || '{}') as Record<string, number>,
  }));
}

export async function getSubscription(env: Env, day: string, kind: 'txt' | 'yaml'): Promise<string | null> {
  const kv = await env.SUB.get(`sub:${day}:${kind}`);
  if (kv) return kv;
  const row = await env.DB.prepare('SELECT content FROM subscriptions WHERE day=?1 AND kind=?2').bind(day, kind).first<any>();
  return row ? (row.content as string) : null;
}
