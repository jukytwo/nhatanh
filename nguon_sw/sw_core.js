/* ===== SW · Dùng khi mất mạng: đăng kí sw.js, nút tải sẵn tiếng của tuần trong Góc bố mẹ ===== */
const swCo = () => { try { return 'serviceWorker' in navigator && window.self === window.top && (/^\/nhatanh\//.test(location.pathname) || /^(127\.0\.0\.1|localhost)$/.test(location.hostname)); } catch (e) { return false; } };
if (swCo()) window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
const SW_KHO = 'bingo-tieng-1';
/* Mọi câu của tuần: chạy thử các bộ sinh đề của bài trong tuần rồi gom câu đọc, tách câu đúng như Speech.say */
function swCau() {   /* hạt ngẫu nhiên cố định để lần nào cũng ra đúng một danh sách */
  const r0 = Math.random; let h = 20261223; Math.random = () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
  try { return swGom(); } finally { Math.random = r0; }
}
function swGom() {
  const w = curWeek(), P = weekPlan(w), K = new Set(), them = (t, l) => { if (!t) return; (String(t).match(/.*?[.!?…]+(?=\s|$)|.+$/gs) || []).forEach(c => { c = c.trim(); if (!c) return; const k = vkey(l, c); if (VOX.has[k]) return K.add(k); (VOX.pieces(l, c) || []).forEach(x => K.add(x)); }); };
  const hai = (t, L) => { if (!t) return; if (typeof t === 'string') return them(t, L); them(t.vi, 'vi'); if (t.en) them(t.en, 'en'); };
  const cau = (q, L) => { if (!q) return; (q.speak || []).forEach(x => them(x.t, x.lang || L)); hai(q.t, L); hai(q.s, L); hai(q.hint, L); (q.opts || []).forEach(o => o.say ? hai(o.say, L) : them(String(o.v), L)); };
  /* Duyệt mọi chuỗi trong dữ liệu bài: có tiếng thu ở thứ tiếng nào thì lấy ở thứ tiếng đó */
  const duyet = (x, s) => { if (s > 8 || x == null) return; if (typeof x === 'string') { them(x, 'vi'); them(x, 'en'); } else if (typeof x === 'object') for (const k in x) if (k[0] !== '_') duyet(x[k], s + 1); };
  P.tv.forEach(u => { duyet(u, 0); u.tieng.concat(typeof ghepTargets === 'function' ? ghepTargets(u) : []).forEach(t => { const s = splitSyl(t); them(t, 'vi'); if (s) { them(amSay(s[0]), 'vi'); them(s[1], 'vi'); } }); });
  if (P.en) duyet(P.en, 0); P.cam.forEach(x => duyet(x[1], 0));
  P.to.concat(P.ml).forEach(b => { duyet(b, 0); const L = b._s === 'maths' ? 'en' : 'vi'; lessonGens(b).forEach(g => { for (let i = 0; i < 150; i++) try { cau(G[g.k](g, { L, i, lesson: b }), L); } catch (e) {} }); });
  TDV_ST.forEach((s, i) => { if (P.tv.some(u => u.id === s.u) || i === tdvNext()) duyet(s, 0); });
  TR_ST.forEach(s => { if (P.en && s.u === P.en.id) duyet(s, 0); }); duyet(GV_CH[gvNow()], 0);
  [typeof PRAISE !== 'undefined' && PRAISE, typeof OOPS !== 'undefined' && OOPS, typeof HN_LOI !== 'undefined' && HN_LOI, BTT, BTW, BTD, TDV_LOI].forEach(x => x && duyet(x, 0));
  /* các câu dẫn viết thẳng trong mã: Tìm từ, Ghép tiếng, Nghe lại nhé... */
  $$('script').forEach(x => { for (const m of x.textContent.matchAll(/(?:\bt: |sayVi\(|sayEn\(|\bT\()'([^'\\\n]{2,160})'/g)) { them(m[1], 'vi'); them(m[1], 'en'); } });
  for (let i = 0; i <= 100; i++) { them(String(i), 'vi'); them(String(i), 'en'); }
  return [...K];
}
async function swThieu() { const c = await caches.open(SW_KHO), co = new Set((await c.keys()).map(r => r.url.split('/').pop().slice(0, 16))), K = swCau(); return { K, con: K.filter(k => !co.has(k)) }; }
const swTheo = { chay: false, dung: false };
function swThe() {
  if (!swCo()) return '';
  return `<div class="sec ptext swthe"><h2>Dùng khi không có mạng</h2><p>Trang đã mở một lần thì lần sau mất mạng vẫn mở được, câu nào bé đã nghe cũng có sẵn. Trước khi đi xa, bố mẹ tải sẵn tiếng của tuần này.</p><p class="swtt" role="status">Đang xem trên máy đã có những gì…</p><div class="pbar"><i style="width:0"></i></div><button class="btn block mt" data-act="swtai" disabled>Tải tiếng của tuần này</button></div>`;
}
function swVe(t, r, nut) { const h = $('.swthe'); if (!h) return; $('.swtt', h).textContent = t; $('.pbar i', h).style.width = Math.round(r * 100) + '%'; const b = $('.btn', h); b.disabled = !nut; if (nut) b.textContent = nut; }
const swMB = n => { const m = n * .027; return m < 1 ? 'chưa tới 1 MB' : `khoảng ${Math.round(m)} MB`; };
async function swXem() { if (swTheo.chay) return; try { if (!VOX.ready) return swVe('Chưa đọc được danh sách tiếng. Bố mẹ mở lại khi có mạng nhé.', 0, ''); const { K, con } = await swThieu(); con.length ? swVe(`Trên máy đã có ${K.length - con.length} trong ${K.length} câu. Còn ${con.length} câu, ${swMB(con.length)}.`, 1 - con.length / K.length, 'Tải tiếng của tuần này') : swVe(`Đã đủ ${K.length} câu của tuần này. Mất mạng bé vẫn học được.`, 1, ''); } catch (e) { swVe('Trình duyệt này không cho lưu tiếng trên máy.', 0, ''); } }
ACT.swtai = async () => {
  if (swTheo.chay) { swTheo.dung = true; return; }
  swTheo.chay = true; swTheo.dung = false; let loi = 0, xong = 0;
  try {
    const { K, con } = await swThieu(), c = await caches.open(SW_KHO), hang = con.slice(), da = K.length - con.length;
    const tho = async () => { while (hang.length && !swTheo.dung && loi < 25) { const k = hang.shift(), u = new URL(VOX.base + k + '.m4a', location.href); u.hash = u.search = ''; try { const r = await fetch(u.href); if (r.status !== 200) throw 0; await c.put(u.href, r); xong++; } catch (e) { loi++; } if (xong % 10 === 0) swVe(`Đang tải ${da + xong} trong ${K.length} câu…`, (da + xong) / K.length, 'Dừng lại'); } };
    swVe(`Đang tải ${da} trong ${K.length} câu…`, da / K.length, 'Dừng lại');
    await Promise.all(Array.from({ length: 6 }, tho));
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  } catch (e) { loi++; }
  swTheo.chay = false; await swXem(); if (loi) { const t = $('.swtt'); if (t) t.textContent += ` Có ${loi} câu chưa tải được, bố mẹ thử lại sau.`; }
};
parentSettings = (f => function () { const h = f.apply(this, arguments); setTimeout(swXem, 60); return swThe() + h; })(parentSettings);
