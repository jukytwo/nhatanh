/* ===== ST2 · Luyện thi Starters, đề số 2: khung =====
Dùng lại máy của đề 1 (ST.noi, stCtx, stManThi, stDiem, stGop, STB.chay...), chỉ viết riêng phần đọc và ghi tiến độ vì đề 2 lưu ở p.st2, đề 1 lưu ở p.st.
Mã phần thi (nghe1, doc3, noi2...) giống đề 1 nên kiểu dáng và biểu tượng dùng chung. Tuyến: #/st2, #/st2/p/<phần>, #/st2/thi, #/st2/kq. */
const ST2 = {
  P: {}, NG: {}, Q: {}, D: {}, cau: [],
  phan(o) {
    if (o.tuCham == null) o.tuCham = o.ky === 'noi' && o.so > 1;
    this.P[o.id] = o; const id = 'st2-' + o.id;
    IDX[id] = { id, _i: 0, _s: 'st2', _w: [0, 0], ten: `Starters đề 2, ${ST.ky[o.ky][0]} ${o.so}: ${o.ten}`, en: o.ten, vi: o.ten, words: [] };
  },
  ds(ky) { return Object.values(this.P).filter(x => !ky || x.ky === ky).sort((a, b) => a.so - b.so); },
  /* khai câu cần đọc và trả về dạng [{v, t}] để đưa vào c.noi */
  tu(v, t) { const r = ST.tach(t).map(x => ({ v, t: x })); r.forEach(x => { if (!ST2.cau.some(y => y.v === x.v && y.t === x.t)) ST2.cau.push(x); }); return r; }
};
if (!SUBJ.st2) Object.defineProperty(SUBJ, 'st2', { value: { name: 'English', ic: '🎓' }, enumerable: false });
['nghe', 'doc'].forEach(k => { const id = 'st2-thi-' + k; IDX[id] = { id, _i: 0, _s: 'st2', _w: [0, 0], ten: `Starters đề 2, phần ${ST.ky[k][0]}`, en: '', vi: '', words: [] }; });

/* ----- Lưu: p.st2 cùng khuôn với p.st ----- */
const st2D = () => { const p = prof(); if (!vaObj(p.st2)) p.st2 = {}; if (!vaObj(p.st2.l)) p.st2.l = {}; if (!vaObj(p.st2.cao)) p.st2.cao = {}; return p.st2; };
const st2Xem = p => p && vaObj(p.st2) ? p.st2 : {};   /* chỉ đọc, không tạo mới */
vaGopBe = (f => function (a, b) {
  const xa = +a.xoaLuc || 0, xb = +b.xoaLuc || 0, cu = x => x ? JSON.parse(JSON.stringify(x)) : null, sa = xb > xa ? null : cu(a.st2), sb = xa > xb ? null : cu(b.st2), r = f.apply(this, arguments);
  if (sa || sb) a.st2 = stGop(sa, sb); else delete a.st2;
  return r;
})(vaGopBe);
ACT.preset = (f => el => { const p = findP(el.dataset.id), x = p && p.xoaLuc; f(el); if (p && p.xoaLuc !== x && p.st2) { delete p.st2; save(); } })(ACT.preset);
function st2GhiLog(p, id, m, st, c, n) { p.log.unshift({ id, s: 'st2', m, st, c, n, t: Date.now() }); p.log = p.log.slice(0, 80); }

/* ----- Mở một phần: lấy bối cảnh luyện của đề 1 rồi thay các chỗ ghi tiến độ ----- */
function st2Ctx(P, thi, lai) {
  const c = stCtx(P, false, lai), C = ST.C; C.de = 2; C.thi = c.thi = thi;
  if (thi) {
    c.cu = (st2D().thi.cu || {})[P.id] || null;
    c.ghi = (i, dung, tl, da, gt) => { const t = st2D().thi; if (!c.song() || !t) return; t.a = t.a || {}; (t.a[P.id] || (t.a[P.id] = []))[i] = [dung ? 1 : 0, String(tl == null ? '' : tl), String(da == null ? '' : da), String(gt || '')]; t.t = Date.now(); save(); };
    c.luu = x => { const t = st2D().thi; if (!c.song() || !t) return; t.cu = t.cu || {}; t.cu[P.id] = x; t.t = Date.now(); save(); };
  }
  c.xong = () => { if (!c.song() || C.nop) return; C.nop = true; thi ? st2ThiTiep(P) : st2LuyenXong(P, C, lai); };
  return c;
}
function st2MoPhan(P, thi, lai) {
  ST.roi(); CUR = { L: 'en', st: 1 }; app.className = 's-eng st'; const D = thi && st2D().thi;
  app.innerHTML = topbar(`${thi ? 'Thi thử · ' : ''}${ST.ky[P.ky][0]} ${P.so}`, 'Đề 2 · ' + (lai ? 'Làm lại câu sai' : P.ten), thi ? { right: `<span class="chip-star st-gio" aria-label="Bé đã làm">${stGio(D.tg[P.ky] || 0)}</span>` } : {}) + `<div class="wrap st-wrap"><div class="st-san" data-de="2" data-phan="${P.id}"></div></div>`;
  const c = st2Ctx(P, thi, lai), C = ST.C;
  if (thi) { let n = 0; ST.dh = setInterval(() => { if (ST.C !== C) return clearInterval(ST.dh); const t = st2D().thi; if (document.hidden || !t) return; t.tg[P.ky] = (t.tg[P.ky] || 0) + 1; const g = $('.st-gio'); if (g) g.textContent = stGio(t.tg[P.ky]); if (++n % 20 === 0) { t.t = Date.now(); Store.save(S); } }, 1000); }
  P.mo($('.st-san'), c); window.scrollTo(0, 0);
}

/* ----- Xong một phần luyện ----- */
function st2LuyenXong(P, C, lai) {
  const p = prof(), n = P.cau, a = Array.from({ length: n }, (_, i) => C.ghi[i] || null), c = stCham(a), D = st2D(), sai = a.map((x, i) => x && x[0] ? -1 : i).filter(i => i >= 0), tr = stickerCount(p);
  let st = 0;
  if (!lai) {
    st = P.tuCham ? (a.every(Boolean) ? 3 : a.filter(Boolean).length * 2 >= n ? 2 : 1) : starsOf(c / n); gainStars(p, `st2-${P.id}|luyen`, st);
    const o = D.l[P.id] || {}; D.l[P.id] = { c: Math.max(+o.c || 0, c), g: c, k: (+o.k || 0) + 1, t: Date.now() }; st2GhiLog(p, 'st2-' + P.id, 'st-luyen', st, c, n); save();
  }
  ST.roi(); CUR = null; const all = ST2.ds(P.ky), nx = all[all.indexOf(P) + 1], sau = stickerCount(p), stk = sau > tr ? STICKERS[sau - 1] : null, giua = lai ? STV.lai : P.tuCham ? STV.noi : c / n >= .7 ? STV.tot : STV.co;
  const ov = document.createElement('div'); ov.className = 'overlay s-eng';
  ov.innerHTML = `<div class="result st-kq" role="dialog" aria-label="Kết quả">${resPic()}<h2>${esc(giua)}</h2>
    ${lai ? '' : `<div class="stars emo">${[1, 2, 3].map(k => `<span class="${k <= st ? '' : 'off'}">⭐</span>`).join('')}</div><p>${P.tuCham ? `Bé nói được ${c}/${n} câu.` : `Bé đúng ngay ${c}/${n} câu.`}</p>${stk ? `<span class="stk emo">${stk}</span><p><b>Nhãn dán mới cho bé!</b></p>` : ''}`}
    ${!lai && sai.length && !P.tuCham ? `<ul class="st-ds">${sai.map(i => stDong(a[i], i)).join('')}</ul>` : ''}<div class="row"></div></div>`;
  const row = $('.row', ov), nut = (t, k, f) => { const b = document.createElement('button'); b.className = 'btn block' + k; b.textContent = t; b.onclick = () => { Sfx.tap(); ov.remove(); f(); }; row.appendChild(b); };
  const lamLai = !lai && sai.length > 0;
  if (lamLai) nut(P.tuCham ? `Tập thêm ${sai.length} câu` : `Làm lại ${sai.length} câu sai`, '', () => st2MoPhan(P, false, sai));
  if (nx) nut(`Sang ${ST.ky[P.ky][0]} ${nx.so}`, lamLai ? ' soft' : '', () => go('st2/p/' + nx.id));
  if (!lamLai) nut('Làm lại từ đầu', ' soft', () => st2MoPhan(P, false, null));
  nut('Về đề số 2', ' white', () => go('st2'));
  document.body.appendChild(ov); if (st || lai) { confetti(); Sfx.win(); }
  setTimeout(() => { if (document.body.contains(ov)) Speech.say([{ t: giua, lang: 'vi' }]); }, 250);
}

/* ----- Thi thử ----- */
/* màn sảnh và màn nghỉ của đề 1 không đọc tiến độ, chỉ cần đổi tên đề và chỗ các nút dẫn tới */
function st2Doi() {
  const s = $('.top .sub'); if (s) s.textContent += ' · Đề số 2';
  [['stthi', 'st2thi'], ['stdoc', 'st2doc']].forEach(([a, b]) => { const n = $(`.st-dau [data-act="${a}"]`); if (n) n.dataset.act = b; });
  $$('.st-dau [data-act="go"][data-to="st"]').forEach(n => { n.dataset.to = 'st2'; });
}
const st2Sanh = () => { stSanh(); st2Doi(); };
const st2Nghi = () => { if (route()[1] !== 'thi') return go('st2/thi'); stNghi(); st2Doi(); };
function st2ThiTiep(P) {
  const D = st2D(), t = D.thi, L = ST2.ds(P.ky), p = prof(); t.a = t.a || {}; const A = t.a[P.id] || (t.a[P.id] = []);
  for (let i = 0; i < P.cau; i++) if (!A[i]) A[i] = [0, '', '', ''];
  if (t.cu) delete t.cu[P.id]; t.i++; t.t = Date.now();
  if (t.i < L.length) { save(); return st2MoPhan(L[t.i], true); }
  const c = L.reduce((s, x) => s + stCham(t.a[x.id] || []), 0), n = L.reduce((s, x) => s + x.cau, 0), st = starsOf(c / n);
  gainStars(p, 'st2-thi-' + P.ky, st); st2GhiLog(p, 'st2-thi-' + P.ky, 'st-thi', st, c, n); D.cao[P.ky] = Math.max(+D.cao[P.ky] || 0, c); t.i = 0;
  if (P.ky === 'nghe') { t.b = 'nghi'; save(); ST.roi(); return st2Nghi(); }
  D.gan = { id: t.id, t: Date.now(), a: t.a, tg: t.tg }; delete D.thi; save(); ST.roi(); ST2.moi = true; go('st2/kq');
}
function st2Thi() {
  const t = stThiDo(st2D()); if (!t) return st2Sanh(); if (t.b === 'nghi') return st2Nghi();
  const L = ST2.ds(t.b); if (!L.length) return st2Sanh(); if (!L[t.i]) t.i = 0; t.tg = t.tg || {}; st2MoPhan(L[t.i], true);
}
ACT.st2thi = () => { const D = st2D(), id = Date.now(); D.thi = { id, b: 'nghe', i: 0, a: {}, cu: {}, tg: { nghe: 0, doc: 0 }, t: id }; save(); Sfx.tap(); st2Thi(); };
ACT.st2doc = () => { const t = stThiDo(st2D()); if (!t) return go('st2'); t.b = 'doc'; t.i = 0; t.t = Date.now(); save(); Sfx.tap(); st2Thi(); };
ACT.st2bo = el => { if (!el.dataset.hoi) { el.dataset.hoi = 1; el.textContent = 'Bấm lần nữa để bỏ lượt thi này'; return; } const D = st2D(); if (D.thi) D.bo = D.thi.id; delete D.thi; save(); go('st2'); };
function st2Kq() {
  const g = st2D().gan; if (!g) return go('st2'); const K = ['nghe', 'doc'].map(k => Object.assign({ k }, stDiem(g, k))).filter(x => x.n);
  const kem = K.flatMap(x => x.L).map(x => [x, x.cau - stCham(g.a[x.id])]).sort((a, b) => b[1] - a[1])[0];
  app.className = 's-eng st';
  app.innerHTML = topbar('Kết quả thi thử', `${dm(new Date(g.t))} · Đề số 2`) + `<div class="wrap st-dau"><button class="mascot" ${sayAttr(STV.het)}><span class="parrot sm emo">🦜</span><span class="bubble">${STV.het}</span></button>
    <div class="st-diem">${K.map(x => `<section class="sec"><h2>${ST.ky[x.k][0]}</h2>${stKhien(ST.khien(x.c / x.n))}<p><b>${x.c}/${x.n}</b> câu đúng${g.tg && g.tg[x.k] ? `, làm trong ${stGio(g.tg[x.k])}` : ''}</p></section>`).join('')}</div>
    <p class="st-nho">${STV.khien}</p>
    ${kem && kem[1] ? `<button class="btn block" data-act="go" data-to="st2/p/${kem[0].id}">Luyện lại ${ST.ky[kem[0].ky][0]} ${kem[0].so}</button>` : ''}
    <h2 class="st-h">Xem lại từng câu</h2>${K.flatMap(x => x.L).map(x => { const a = g.a[x.id], c = stCham(a); return `<details class="st-xem"><summary><span class="st-ic">${ST.I[x.id] || ST.I[x.ky]}</span><b>${ST.ky[x.ky][0]} ${x.so}. ${esc(ST2.P[x.id].ten)}</b><i class="${c === x.cau ? 'ok' : ''}">${c}/${x.cau}</i></summary><ul class="st-ds">${a.slice(0, x.cau).map(stDong).join('')}</ul></details>`; }).join('')}
    <button class="btn white block mt" data-act="go" data-to="st2">Về đề số 2</button></div>${footer()}`;
  if (ST2.moi) { ST2.moi = false; confetti(); Sfx.win(); if (gestured) setTimeout(() => { if (route()[0] === 'st2' && route()[1] === 'kq') sayVi(STV.het); }, 400); }
}

/* ----- Màn đầu và chỗ chọn đề (hiện ở màn đầu của cả hai đề) ----- */
function st2Chon(de) {
  const p = prof(), M = [['st', 'Đề 1', vaObj(p.st) ? p.st : {}, ST.P], ['st2', 'Đề 2', st2Xem(p), ST2.P]];
  return `<div class="st2-chon" role="group" aria-label="Chọn đề">${M.map(([to, ten, D, P], i) => { const n = Object.keys(D.l || {}).filter(k => P[k]).length, m = Object.keys(P).length; return `<button type="button" class="st2-d${de === i + 1 ? ' on' : ''}" data-act="go" data-to="${to}" aria-pressed="${de === i + 1}"><b>${ten}</b><small>${stThiDo(D) ? 'Đang thi dở' : n ? `Đã luyện ${n}/${m} phần` : 'Chưa luyện'}</small></button>`; }).join('')}</div>`;
}
stDau = (f => function () { f.apply(this, arguments); const m = $('.st-dau .mascot'); if (m) m.insertAdjacentHTML('afterend', st2Chon(1)); })(stDau);
function st2Dau() {
  const D = st2D(), t = stThiDo(D), g = D.gan, loi = t ? STV.tiep : STV.mo; app.className = 's-eng st';
  const dang = t && (t.b === 'nghi' ? 'Xong phần Nghe, còn Đọc và viết' : `Đang làm ${ST.ky[t.b][0]} ${(t.i || 0) + 1}`);
  app.innerHTML = topbar(STV.ten, 'Pre A1 Starters · Đề số 2') + `<div class="wrap st-dau">
    <button class="mascot" ${sayAttr(loi)}><span class="parrot sm emo">🦜</span><span class="bubble">${loi}</span></button>${st2Chon(2)}
    <button class="st-thi" data-act="go" data-to="st2/thi"><span class="st-ic">${ST.I.nghe}</span><span class="t"><b>${t ? 'Làm tiếp bài thi' : 'Thi thử'}</b><small>${t ? dang : 'Nghe rồi Đọc và viết, như một buổi thi'}</small></span><span class="go">${t ? 'Tiếp' : 'Thi'}</span></button>
    ${t ? '<button class="st-bo" data-act="st2bo">Bỏ lượt này, thi lại từ đầu</button>' : ''}
    ${g ? `<button class="st-gan" data-act="go" data-to="st2/kq"><b>Lần thi gần nhất</b>${['nghe', 'doc'].map(k => { const x = stDiem(g, k); return x.n ? `<span>${ST.ky[k][0]} <i>${x.c}/${x.n}</i>${stKhien(ST.khien(x.c / x.n))}</span>` : ''; }).join('')}</button>` : ''}
    ${['nghe', 'doc', 'noi'].map(k => `<section class="st-nhom"><h2><span class="st-ic">${ST.I[k]}</span>${ST.ky[k][0]}<small lang="en">${ST.ky[k][1]}</small></h2><div class="st-luoi">${ST2.ds(k).map(x => { const o = D.l[x.id]; return `<button class="st-p" data-act="go" data-to="st2/p/${x.id}"><span class="st-ic">${ST.I[x.id] || ST.I[k]}</span><span class="t"><small>${ST.ky[k][0]} ${x.so}</small><b>${esc(x.ten)}</b></span>${o ? `<i class="${o.c >= x.cau ? 'ok' : ''}">${o.c}/${x.cau}</i>` : ''}</button>`; }).join('')}</div></section>`).join('')}
    ${parentBox([['Đề số 2 khác gì đề số 1', 'Cùng số câu, cùng cách làm, nhưng tranh, lời nghe và câu hỏi đều mới. Tiến độ hai đề được lưu riêng.'], ['Nên dùng lúc nào', 'Khi con đã quen đề số 1 thì cho con làm Thi thử đề số 2 để xem con nghe và đọc được bài lạ đến đâu.']])}
    <p class="st-nho">${STV.note}</p></div>${footer()}`;
  if (gestured) setTimeout(() => { const r = route(); if (r[0] === 'st2' && !r[1]) sayVi(loi); }, 150);
}

/* ----- Nối vào app ----- */
function st2Mo(r) {
  ST.roi(); const P = r[1] === 'p' && ST2.P[r[2]]; if (P) return st2MoPhan(P, false, null);
  return r[1] === 'thi' ? st2Thi() : r[1] === 'kq' ? st2Kq() : st2Dau();
}
renderHome = (f => function () { const r = route(); return r[0] === 'st2' && prof() ? st2Mo(r) : f.apply(this, arguments); })(renderHome);
back = (f => function () { const r = route(); return r[0] === 'st2' ? go(r[1] ? 'st2' : 's/eng') : f.apply(this, arguments); })(back);
/* thẻ ở trang English: bài đề 2 đang dở (mà đề 1 không dở) thì dẫn thẳng vào đề 2; đã luyện đề 2 thì ghi số phần của cả hai đề */
stThe = (f => function () {
  const h = f.apply(this, arguments), p = prof(), D1 = vaObj(p.st) ? p.st : {}, D2 = st2Xem(p), dem = D => Object.keys(D.l || {}).filter(k => ST2.P[k]).length; if (stThiDo(D1)) return h;
  const t = stThiDo(D2), n = dem(D2), m = ST2.ds().length; if (!t && !n) return h;
  const s = h.replace(/<small>[^<]*<\/small><\/span><span class="go">[^<]*</, `<small>${t ? 'Đề 2 đang làm dở' : `Đề 1: ${dem(D1)}/${m} phần, đề 2: ${n}/${m} phần`}</small></span><span class="go">${t ? 'Tiếp' : 'Vào'}<`);
  return t ? s.replace('data-to="st"', 'data-to="st2"') : s;
})(stThe);
function st2Bao(p) {
  const wk = new Set(luWeekKeys()), L = (p.log || []).filter(l => l && l.s === 'st2' && l.m === 'st-luyen' && wk.has(dayOf(l.t))), g = st2Xem(p).gan; if (!L.length && !g) return '';
  const M = {}; L.forEach(l => { const k = String(l.id).slice(4); if (ST2.P[k] && !M[k]) M[k] = l; });
  const yeu = Object.entries(M).filter(([k, l]) => !ST2.P[k].tuCham && l.c / l.n < .6).map(([k]) => `${ST.ky[ST2.P[k].ky][0]} ${ST2.P[k].so} (${lower1(ST2.P[k].ten)})`);
  return `<div class="sec ptext s-eng"><h2>${STV.ten}, đề số 2</h2><p>${L.length ? `Bảy ngày qua con luyện ${L.length} lượt, qua ${Object.keys(M).length} phần khác nhau.` : 'Bảy ngày qua con chưa luyện phần nào.'}${yeu.length ? ` Nên luyện thêm: ${yeu.join(', ')}.` : ''}</p>${g ? `<p>Lần thi thử gần nhất, ngày ${dm(new Date(g.t))}: ${['nghe', 'doc'].map(k => { const x = stDiem(g, k); return x.n ? `${ST.ky[k][0]} ${x.c}/${x.n} câu, ước chừng ${ST.khien(x.c / x.n)} khiên` : ''; }).filter(Boolean).join('; ')}.</p><p class="small">${STV.khien}</p>` : ''}</div>`;
}
parentBao = (f => function () { const h = f.apply(this, arguments), p = prof(); try { return p ? h + st2Bao(p) : h; } catch (e) { return h; } })(parentBao);
