/* ===== BM · Góc bố mẹ: "Tối nay 5 phút" (đầu tab Kế hoạch) ===== */
/* kĩ năng của Luyện mỗi ngày, bậc của Toán vững: trò nào trong BTN (đồ trong nhà) khớp với chỗ vướng */
const BM_TRO = { m_dem: ['gio', 'khung'], m_so: ['tau', 'khung'], m_ss: ['noi', 'dau'], m_tg: ['dia', 'khung'], m_cong: ['gop', 'ech'], m_tru: ['cat', 'ech'], m_hinh: ['loai', 'hinh'], m_cd20: ['bo'], m_c20: ['bo', 'cot'], m_qua10: ['khung', 'ech'], m_loi20: ['cat', 'gop'] };
const BM_VUNG = { a: ['gio', 'khung'], b: ['khung', 'gio'], c: ['noi', 'dau'], d: ['gop', 'khung'], e: ['cat', 'ech'], f: ['cat', 'gop'], g: ['gop', 'cat'], h: ['ech', 'tau'], i: ['dia', 'khung'], j: ['dia', 'khung'] };
/* các lượt không chấm đúng sai theo câu */
const BM_BO = new Set(['breathe', 'move', 'kelai', 'to']);
const bmTenTro = k => { const e = Object.entries(BTX).find(([n, x]) => (x.nha || n) === k); return e ? e[1].ten : 'Chơi với đồ trong nhà'; };
const bmTiLe = (c, n) => `đúng ngay ${c} trên ${n} câu`;
/* Gom mọi lượt chấm được trong 7 ngày: { khoá: { ten, k: cách tìm trò, d: { ngày: [đúng ngay, tổng] } } } */
function bmGom(p) {
  const wk = luWeekKeys(), S7 = new Set(wk), G = {}, L = vaObj(p.luyen) ? p.luyen : {};
  const cong = (kh, ten, k, d, c, n) => { c = +c || 0; n = +n || 0; if (n <= 0) return; const g = G[kh] || (G[kh] = { ten, k, d: {} }), x = g.d[d] || (g.d[d] = [0, 0]); x[0] += Math.min(c, n); x[1] += n; };
  Object.entries(vaObj(L.sk) ? L.sk : {}).forEach(([k, s]) => { if (LSK[k] && s && vaObj(s.d)) wk.forEach(d => { const x = s.d[d]; if (Array.isArray(x)) cong('sk|' + k, LSK[k].ten, { sk: k }, d, x[0], x[1]); }); });
  (p.log || []).forEach(l => {
    if (!l || !l.t || BM_BO.has(l.m) || l.s === 'luyen' || l.s === 'chan') return; const d = dayOf(l.t); if (!S7.has(d)) return;
    if (l.s === 'ot') return cong('ot', 'Ôn từ tiếng Anh', { ot: 1 }, d, l.c, l.n);
    if (l.s === 'vung') { const i = VL.findIndex(x => 'vung-' + x.id === l.id); return i < 0 ? 0 : cong(l.id, `Toán vững, bậc ${i + 1}: ${VL[i].ten}`, { vung: VL[i].id }, d, l.c, l.n); }
    const it = IDX[l.id]; if (!it || !SUBJ[l.s]) return;
    cong(l.id + '|' + l.m, l.s === 'gv' ? `${it.ten} (${modeName(l.m)})` : `${SUBJ[l.s].name}, ${itemTitle(l.s, it)} (${modeName(l.m)})`, { s: l.s, it }, d, l.c, l.n);
  });
  return { G, wk };
}
/* Chi tiết dễ nhớ: phép tính, từ bé hay nhầm */
function bmHayNham(p, v) {
  const L = vaObj(p.luyen) && vaObj(p.luyen.it) ? p.luyen.it : {};
  const tu = () => Object.entries(otXem(p).w).filter(([k, x]) => otHopLe(x) && x.no > 0 && x.h <= 1 && dayNo() - Math.round(dayOnly(new Date(x.t)).getTime() / 864e5) < 7 && otTim(k)).sort((a, b) => b[1].t - a[1].t).slice(0, 3).map(([k]) => otTim(k).w);
  if (v.k.ot) return tu();
  if (!v.k.sk) return [];
  const it = Object.entries(L).filter(([, x]) => x && x.s === v.k.sk && x.w > 0).sort((a, b) => a[1].b - b[1].b || b[1].w - a[1].w).map(([k]) => String(k.split('|')[1] || ''));
  if (v.k.sk === 'e_tu' || v.k.sk === 'e_nghe') return uniq(it.map(w => EN_ALL.find(x => x.w === w)).filter(Boolean).map(x => x.w)).slice(0, 3);
  if (['m_cong', 'm_tru', 'm_c20', 'm_qua10'].includes(v.k.sk)) return uniq(it.filter(f => /^\d+[-+]\d+$/.test(f)).map(f => f.replace('-', '\u00a0−\u00a0').replace('+', '\u00a0+\u00a0'))).slice(0, 3);
  return [];
}
/* Trả về { nay, tuan: chữ, v: chỗ vướng để tìm trò (hoặc null), du: đủ dữ liệu chưa } */
function bmVuong(p) {
  const { G, wk } = bmGom(p), nay = todayKey(), L = Object.values(G);
  const tong = (g, ds) => ds.reduce((a, d) => { const x = g.d[d]; if (x) { a[0] += x[0]; a[1] += x[1]; a[2]++; } return a; }, [0, 0, 0]);
  const xep = (ds, it) => L.map(g => ({ g, s: tong(g, ds) })).filter(x => x.s[1] >= it && x.s[0] / x.s[1] < .7).sort((a, b) => (b.s[1] - b.s[0]) - (a.s[1] - a.s[0]) || a.s[0] / a.s[1] - b.s[0] / b.s[1])[0];
  const cong = ds => L.reduce((a, g) => { const s = tong(g, ds); return [a[0] + s[0], a[1] + s[1]]; }, [0, 0]);
  const hn = cong([nay]), tu = cong(wk), vn = xep([nay], 4), vt = xep(wk, 5), ct = g => { const x = bmHayNham(p, g); return x.length ? ` Hay nhầm: ${x.join(', ')}.` : ''; };
  const T1 = !hn[1] ? 'Hôm nay bé chưa làm câu nào.' : vn ? `Hôm nay bé vướng ở ${vn.g.ten}: ${bmTiLe(vn.s[0], vn.s[1])}.${ct(vn.g)}` : hn[1] < 5 ? `Hôm nay bé mới làm ${hn[1]} câu, chưa đủ để biết bé vướng gì.` : `Hôm nay bé làm ổn, ${bmTiLe(hn[0], hn[1])}, chưa thấy chỗ nào vướng rõ.`;
  let T2;
  const log = p.log || [], cat = log.length >= 80 && log[log.length - 1] && dayOf(log[log.length - 1].t) > wk[0] ? ` (nhật ký các bài chỉ còn từ ${dm(new Date(log[log.length - 1].t))})` : '';
  if (tu[1] < 10) T2 = tu[1] ? `Bảy ngày qua bé mới làm ${tu[1]} câu, chưa đủ để nói bé vướng ở đâu.` : 'Bảy ngày qua chưa có bài nào, nên chưa biết bé vướng ở đâu.';
  else if (vt) {
    const ng = wk.filter(d => vt.g.d[d]), cu = ng[ng.length - 1], ngay = `${cu.slice(8)}/${cu.slice(5, 7)}`;
    T2 = vn && vn.g === vt.g ? (ng.length > 1 ? `Cả bảy ngày qua cũng vướng chỗ này: ${bmTiLe(vt.s[0], vt.s[1])}, trong ${ng.length} ngày${cat}.` : `Bảy ngày qua chỉ hôm nay bé làm phần này, nên chưa biết có vướng lâu không.`)
      : `Bảy ngày qua bé vướng nhất ở ${vt.g.ten}: ${bmTiLe(vt.s[0], vt.s[1])}, lần gần nhất ${cu === nay ? 'hôm nay' : 'ngày ' + ngay}${cat}.${ct(vt.g)}`;
  } else T2 = `Bảy ngày qua chưa thấy chỗ nào vướng rõ, ${bmTiLe(tu[0], tu[1])}${cat}.`;
  return { nay: T1, tuan: T2, v: vn ? vn.g : vt ? vt.g : null, du: tu[1] >= 10 };
}
/* Danh sách trò: khớp chỗ vướng đứng trước, rồi các trò của tuần này */
function bmTroDs(v) {
  const o = [], co = new Set(), them = (ten, t) => { t = String(t || '').trim(); if (t && !co.has(t)) { co.add(t); o.push({ ten, t }); } }, btn = ks => ks.forEach(k => { if (BTN[k]) them(bmTenTro(k), BTN[k]); });
  const bai = (s, it) => { if (s === 'toan') { const ks = uniq((BTL[it.id] || []).map(x => { const e = BTX[x[0]]; return e && e.nha || x[0]; })); btn(ks); them(it.ten, it.choi); } else if (s === 'tv') them(it.ten, it.choi); else if (s === 'maths') them('Maths, ' + it.en, it.choi); else if (s === 'gv') { const c = GV_CH[it._i]; if (c) them('Ghép âm', c.st.bm); } else them(`${SUBJ[s].name}, Unit ${it._i + 1}. ${it.en}`, it.game); };
  let kh = 0;
  if (v) { const k = v.k; if (k.sk) { btn(BM_TRO[k.sk] || []); them(LSK[k.sk].ten, LU_TIP[k.sk]); } else if (k.vung) btn(BM_VUNG[k.vung] || []); else if (k.ot) them('Thẻ hình quanh nhà', LU_TIP.e_tu); else if (k.it) bai(k.s, k.it); kh = o.length; }
  const P = weekPlan(curWeek()); P.to.forEach(b => bai('toan', b)); P.tv.forEach(u => bai('tv', u)); if (P.en) bai('eng', P.en); P.ml.forEach(l => bai('maths', l));
  if (!o.length) { const b = suggest('toan', curWeek()).item; if (b) bai('toan', b); if (!o.length) btn(['gio']); }
  return { ds: o, kh };
}
/* Một câu tiếng Anh tối nay: mẫu câu của unit đang học, ưu tiên câu có từ bé hay quên, còn lại mỗi ngày một câu */
function bmCau(p) {
  const w = curWeek(), u = ENG.units.find(x => inWeek(x, w)) || ENG.units.filter(x => x._w[0] <= w).pop() || ENG.units[0], ph = u.phrases, W = otXem(p).w;
  const q = Object.entries(W).filter(([, x]) => otHopLe(x) && x.no > 0 && x.h <= 1).map(([k]) => k), co = ph.filter(x => q.some(k => otCoTu(x.en, k)));
  const L = co.length ? co : ph; return L[((dayNo() % L.length) + L.length) % L.length];
}
let bmI = 0, bmNg = '';
function bmThe() {
  const p = prof(); if (!p) return ''; const nay = todayKey() + p.id; if (bmNg !== nay) { bmNg = nay; bmI = 0; }
  const v = bmVuong(p), { ds, kh } = bmTroDs(v.v), i = bmI % ds.length, tr = ds[i], c = bmCau(p), cau = sentences(tr.t).map(x => x.trim()), dau = cau.slice(0, 2).join(' '), con = cau.slice(2).join(' ');
  return `<div class="sec ptext bm-the" id="bmthe"><h2><span class="emo">🌙</span>Tối nay 5 phút cùng ${esc(p.name)}</h2>
    <div class="bm-d"><span class="emo">🔎</span><div><h3>Bé đang vướng gì</h3><p>${esc(v.nay)}</p><p>${esc(v.tuan)}</p></div></div>
    <div class="bm-d"><span class="emo">🏠</span><div><h3>${i < kh ? 'Trò khớp với chỗ vướng' : 'Trò của tuần này'}: ${esc(tr.ten)}</h3><p>${esc(dau)}</p>${con ? `<details><summary>Đọc tiếp</summary><p>${esc(con)}</p></details>` : ''}${ds.length > 1 ? '<button class="btn soft sm bm-nut" data-act="bmdoi">Đổi trò khác</button>' : ''}</div></div>
    <div class="bm-d"><span class="emo">💬</span><div><h3>Nói với con một câu tiếng Anh</h3><p class="bm-en" lang="en">${esc(c.en)}</p><p>${esc(c.vi)}</p><button class="btn soft sm bm-nut" ${sayAttr(c.en, 'en')}><span class="emo">🔊</span> Nghe câu này</button></div></div></div>`;
}
ACT.bmdoi = () => { bmI++; Sfx.tap(); const e = $('#bmthe'); if (e) e.outerHTML = bmThe(); };
parentPlan = (f => function () { const h = f.apply(this, arguments); let b = ''; try { b = bmThe(); } catch (e) {} return b + h; })(parentPlan);
