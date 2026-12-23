/* Bingo chạy khi mất mạng. Trang: lấy bản mới trên mạng, quá 4 giây hoặc mất mạng thì dùng bản đã lưu.
   Tiếng: đã nghe một lần là có sẵn trên máy. Muốn gỡ hẳn: đăng tệp sw.js chỉ gồm phần GỠ ghi trong DOC.md. */
const V = 'bingo-trang-1', T = 'bingo-tieng-1', TOI_DA = 6000, CU = 30 * 864e5;
const NEN = ['./', 'manifest.webmanifest', 'icon-192.png', 'apple-touch-icon.png', 'favicon.png', 'vui.html', 'vox/index.json'];
const goc = new URL('./', self.location).href;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => Promise.all(NEN.map(u => fetch(u, { cache: 'no-cache' }).then(r => r.ok && c.put(new URL(u, goc).href, r)).catch(() => {}))))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^bingo-/.test(k) && k !== V && k !== T).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
/* Trang, danh sách tiếng: mạng trước, có hạn giờ */
async function mangTruoc(req, khoa, han) {
  const c = await caches.open(V), cu = c.match(khoa);
  const m = fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok && !r.redirected) c.put(khoa, r.clone()).catch(() => {}); return r; });
  const co = await cu; if (!co) return m;
  m.catch(() => {});
  return Promise.race([m.then(r => r.ok ? r : co, () => co), new Promise(r => setTimeout(() => r(co), han))]);
}
/* Hình, tệp nền: có sẵn thì dùng, rồi âm thầm lấy bản mới */
async function sanTruoc(req, khoa) {
  const c = await caches.open(V), co = await c.match(khoa);
  const m = fetch(req).then(r => { if (r.ok) c.put(khoa, r.clone()).catch(() => {}); return r; });
  if (co) { m.catch(() => {}); return co; } return m;
}
/* iPhone, iPad xin từng khúc của tệp tiếng: cắt từ bản đủ đã lưu */
async function khuc(req, r) {
  const h = req.headers.get('range'), m = h && /^bytes=(\d*)-(\d*)$/.exec(h); if (!m || (!m[1] && !m[2])) return r;
  const b = await r.arrayBuffer(), n = b.byteLength; let a = m[1] ? +m[1] : Math.max(0, n - +m[2]), z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (a >= n || a > z) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mp4', 'Content-Range': `bytes ${a}-${z}/${n}`, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
}
let dem = 0;
async function don(c) { if (++dem % 200) return; const k = await c.keys(); if (k.length > TOI_DA) await Promise.all(k.slice(0, k.length - TOI_DA + 300).map(x => c.delete(x))); }
async function tieng(req, khoa, ev) {
  const c = await caches.open(T), co = await c.match(khoa);
  const lay = () => fetch(khoa).then(async r => { if (r.status === 200) { await c.put(khoa, r.clone()).catch(() => {}); await don(c).catch(() => {}); } return r; });
  if (co) { const d = Date.parse(co.headers.get('date') || ''); if (d && Date.now() - d > CU) ev.waitUntil(lay().catch(() => {})); return khuc(req, co); }
  const r = await lay(); return r.status === 200 ? khuc(req, r) : r;
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url); if (!u.href.startsWith(goc)) return;
  const khoa = u.origin + u.pathname, ten = khoa.slice(goc.length);
  if (/^vox\/[0-9a-f]{16}\.m4a$/.test(ten)) return e.respondWith(tieng(req, khoa, e));
  if (ten === 'vox/index.json') return e.respondWith(mangTruoc(req, khoa, 4000));
  if (req.mode === 'navigate') { if (ten === '' || ten === 'index.html') e.respondWith(mangTruoc(new Request(goc), goc, 4000)); return; }
  if (NEN.includes(ten)) e.respondWith(sanTruoc(req, khoa));
});
