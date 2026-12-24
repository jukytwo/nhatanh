/* ===== ST · Luyện thi Starters: khung chung (màn đầu, luyện, thi thử, kết quả, giọng đọc, lưu) =====
HỢP ĐỒNG CHO TỪNG PHẦN THI
  ST.phan({ id:'nghe1', ky:'nghe'|'doc'|'noi', so:1, ten:'Nối tên với người', cau:5, mo(h, c), lai:true? , tuCham:true? })
    lai: phần này biết làm lại riêng câu sai khi c.lai là mảng số thứ tự câu. Không khai thì khung mời làm lại cả phần.
    tuCham: bố mẹ hoặc bé tự đánh dấu (mặc định đúng với noi2, noi3, noi4). Làm hết là đủ sao, không trừ khi "cần tập thêm".
  mo vẽ vào h. c gồm:
    c.thi            true khi thi thử
    c.lai            null, hoặc [i,...] các câu cần làm lại (chỉ khi luyện)
    c.noi(ds, f)     đọc lần lượt [{v:'k'|'a'|'b'|'vi', t}]; Promise trả true nếu đọc hết, false nếu bị ngắt. f(j) gọi khi tới dòng j
    c.dung()         ngừng đọc
    c.ghi(i, dung, traLoi, dapAn, giaiThich)  luyện: chỉ giữ lần đầu; thi: gọi lại thì thay (bé được đổi ý).
                     Khi thi, trước c.xong() phải ghi đủ mọi câu, câu bỏ trống thì traLoi = ''. giaiThich: tiếng Việt, một câu ngắn.
    c.luu(x), c.cu   trạng thái làm dở khi thi (dữ liệu JSON thuần, gọn). Luyện: c.luu không làm gì, c.cu là null
    c.xong()         xong phần
    c.nut(ten, fn, chinh)  trả về phần tử nút; c.loa(fn, nhan) trả về nút loa tròn
    c.de(vi, en, loi)      trả về khung đề bài có vẹt; chạm vẹt thì đọc vi (hoặc loi)
    c.song()         còn đang ở màn này không (kiểm sau mỗi await, setTimeout)
    c.roi(fn)        việc phải dọn khi rời màn (khung tự ngừng đọc và bỏ bản ghi âm KLR, KLA)
  ST.H.<ten>(x, y, co, mau)  hình SVG dùng chung, (x, y) là tâm, co là cạnh khung vuông bao quanh, mau là tên tiếng Anh ('red') hoặc mã màu
  ST.M, ST.MV                bảng màu theo tên tiếng Anh, và tên màu tiếng Việt (ở st_tranh_nghe.js)
  ST.nguoi(x, y, cao, {ao, quan, vay, da, toc, kieu, mu, kinh, tay:[[x,y],[x,y]], chan:[[x,y],[x,y]], ngoi, nhin})
                             vẽ một bạn nhỏ, (x, y) là chỗ đứng, cao là chiều cao; dùng chung để mọi tranh cùng một tay vẽ
  ST.cau.push({v, t})        câu cố định cần thu tiếng của phần A; phần B tự lập danh sách riêng
Tên toàn cục trong tệp của A đều bắt đầu bằng ST, st rồi chữ hoa; tệp B nên bọc trong (() => { ... })() để khỏi trùng. */
const ST = {
  P: {}, H: {}, cau: [], C: null, tk: 0,
  ky: { nghe: ['Nghe', 'Listening'], doc: ['Đọc và viết', 'Reading and Writing'], noi: ['Nói', 'Speaking'] },
  phan(o) {
    if (o.tuCham == null) o.tuCham = o.ky === 'noi' && o.so > 1;
    this.P[o.id] = o; const id = 'st-' + o.id;
    IDX[id] = { id, _i: 0, _s: 'st', _w: [0, 0], ten: `Starters ${this.ky[o.ky][0]} ${o.so}: ${o.ten}`, en: o.ten, vi: o.ten, words: [] };
  },
  ds(ky) { return Object.values(this.P).filter(x => !ky || x.ky === ky).sort((a, b) => a.so - b.so); }
};
if (!SUBJ.st) Object.defineProperty(SUBJ, 'st', { value: { name: 'English', ic: '🎓' }, enumerable: false });
MODE_NAME['st-luyen'] = 'Luyện từng phần'; MODE_NAME['st-thi'] = 'Thi thử';
['nghe', 'doc'].forEach(k => { const id = 'st-thi-' + k; IDX[id] = { id, _i: 0, _s: 'st', _w: [0, 0], ten: `Starters phần ${ST.ky[k][0]}`, en: '', vi: '', words: [] }; });
const STV = {
  ten: 'Luyện thi Starters',
  mo: 'Mình luyện thi Starters nhé! Bé chọn một phần.',
  thi: 'Mình làm thử một bài thi nhé. Bé nghe hai lần rồi trả lời.',
  tiep: 'Bài thi của bé vẫn còn đây. Mình làm tiếp nhé!',
  nghi: 'Bé làm xong phần Nghe rồi! Bé nghỉ một chút, uống nước rồi làm tiếp nhé.',
  het: 'Bé làm xong bài thi rồi! Mình cùng xem lại nhé.',
  tot: 'Bé làm giỏi lắm!', co: 'Bé đã cố gắng rồi!', lai: 'Bé làm lại xong rồi. Giỏi lắm!',
  noi: 'Bé nói xong phần này rồi. Giỏi lắm!',
  note: 'Bài luyện tự soạn theo cấu trúc Pre A1 Starters, không phải đề của Cambridge',
  khien: 'Số khiên là ước lượng của app. Cambridge không công bố cách đổi số câu đúng ra khiên.'
};
['mo', 'thi', 'tiep', 'nghi', 'het', 'tot', 'co', 'lai', 'noi'].forEach(k => ST.cau.push({ v: 'vi', t: STV[k] }));

/* ----- Giọng đọc ----- */
ST.key = t => { const s = 'enb|' + vnorm(t); return fnv(s, 0x811c9dc5) + fnv(s, 0x9747b28c); };
ST.tach = t => (String(t).match(/.*?[.!?…]+(?=\s|$)|.+$/gs) || []).map(x => x.trim()).filter(Boolean);
/* giọng máy cho bé: chọn giọng Anh khác với giọng người lớn, không có thì đọc cao hơn */
ST.giongB = () => {
  const a = Speech.pick('en'), L = Speech.list('en').filter(v => a && v.voiceURI !== a.voiceURI && !/Grand|Bad News|Bells|Bubbles|Cellos|Whisper|Zarvox|Trinoids|Albert|Jester|Organ|Superstar|Wobble|Bahh|Boing|Hysterical|Ralph|Fred/i.test(v.name || ''));
  const g = L.filter(v => /en[-_]GB/i.test(v.lang)), v = g.find(x => !/Daniel|George|Ryan|Male/i.test(x.name)) || g[0];
  return v ? { v, p: 1.3 } : { v: a, p: 1.6 };
};
ST.docB = t => new Promise(res => {   /* một câu giọng bé: tệp thu trước, giọng máy sau */
  const my = ++Speech.token, song = () => my === Speech.token, k = ST.key(t);
  const may = () => {
    if (!song()) return res(); VOX.miss[k] = 'enb|' + t; if (!Speech.ok) return res();
    let u; try { u = new SpeechSynthesisUtterance(t); } catch (e) { return res(); }
    const g = ST.giongB(); if (g.v) u.voice = g.v; u.lang = g.v ? g.v.lang : 'en-GB'; u.pitch = g.p; u.rate = clamp(+S.set.rate || .85, .5, 1.3) * .95;
    u.onstart = () => { if (song()) setTalk(true); }; u.onend = u.onerror = () => { if (song()) setTalk(false); res(); };
    setTimeout(res, 3500 + t.length * 140); try { speechSynthesis.speak(u); } catch (e) { res(); }
  };
  try { if (VOX.el) { VOX.el.onended = VOX.el.onerror = null; VOX.el.pause(); } } catch (e) {}
  if (Speech.ok) try { speechSynthesis.cancel(); } catch (e) {}
  if (!VOX.has[k]) return may();
  setTalk(true); vaPhat(k, song, kq => { if (song()) setTalk(false); kq === 'loi' ? may() : res(); });
});
/* Đọc cả đoạn. Bị câu khác chen vào hay Speech.stop() thì trả về false ngay */
ST.noi = async (ds, f) => {
  const my = ++ST.tk; Speech.stop();
  for (let j = 0; j < ds.length; j++) {
    const d = ds[j]; if (!d || !d.t) continue; if (f) f(j);
    for (const t of d.v === 'b' ? ST.tach(d.t) : [d.t]) {
      if (my !== ST.tk) return false;
      const p = d.v === 'b' ? ST.docB(t) : Speech.say([{ t, lang: d.v === 'vi' ? 'vi' : 'en' }]), tk = Speech.token;
      const ok = await new Promise(res => { const iv = setInterval(() => { if (Speech.token !== tk || my !== ST.tk) { clearInterval(iv); res(false); } }, 90); p.then(() => { clearInterval(iv); res(Speech.token === tk && my === ST.tk); }); });
      if (!ok) return false;
    }
    if (j < ds.length - 1) { const tk = Speech.token; await new Promise(r => setTimeout(r, d.v === 'vi' ? 350 : 420)); if (my !== ST.tk || tk !== Speech.token) return false; }
  }
  return my === ST.tk;
};
ST.dung = () => { ST.tk++; Speech.stop(); };

/* ----- Lưu: p.st = { l:{phần:{c,g,k,t}}, thi:{id,b,i,a,cu,tg,t}, gan:{id,t,a,tg}, cao:{nghe,doc}, bo } ----- */
const stD = () => { const p = prof(); if (!vaObj(p.st)) p.st = {}; if (!vaObj(p.st.l)) p.st.l = {}; if (!vaObj(p.st.cao)) p.st.cao = {}; return p.st; };
const stThiDo = d => vaObj(d.thi) && d.thi.id > Math.max(+d.bo || 0, d.gan && +d.gan.id || 0) ? d.thi : null;
/* Gộp hai máy: điểm cao nhất lấy số lớn, còn lại lấy bên mới hơn, bài thi đã nộp hay đã bỏ thì không sống lại */
function stGop(a, b) {
  a = vaObj(a) ? a : {}; b = vaObj(b) ? b : {};
  const moi = (x, y, k) => !vaObj(x) ? y : !vaObj(y) ? x : (+y[k] || 0) > (+x[k] || 0) ? y : x, l = {}, cao = {};
  for (const k of new Set(Object.keys(a.l || {}).concat(Object.keys(b.l || {})))) { const x = (a.l || {})[k], y = (b.l || {})[k], m = moi(x, y, 't'); if (vaObj(m)) l[k] = Object.assign({}, m, { c: Math.max(x && +x.c || 0, y && +y.c || 0), k: Math.max(x && +x.k || 0, y && +y.k || 0) }); }
  for (const k of ['nghe', 'doc']) { const m = Math.max(+(a.cao || {})[k] || 0, +(b.cao || {})[k] || 0), co = (a.cao || {})[k] != null || (b.cao || {})[k] != null; if (co) cao[k] = m; }
  const r = { l, cao }, g = moi(a.gan, b.gan, 'id'), t = moi(a.thi, b.thi, 't'), bo = Math.max(+a.bo || 0, +b.bo || 0);
  if (g) r.gan = g; if (bo) r.bo = bo; if (t) { r.thi = t; if (!stThiDo(r)) delete r.thi; }
  return r;
}
vaGopBe = (f => function (a, b) {
  const xa = +a.xoaLuc || 0, xb = +b.xoaLuc || 0, cu = x => x ? JSON.parse(JSON.stringify(x)) : null, sa = xb > xa ? null : cu(a.st), sb = xa > xb ? null : cu(b.st), r = f.apply(this, arguments);
  if (sa || sb) a.st = stGop(sa, sb); else delete a.st;
  return r;
})(vaGopBe);
ACT.preset = (f => el => { const p = findP(el.dataset.id), x = p && p.xoaLuc; f(el); if (p && p.xoaLuc !== x && p.st) { delete p.st; save(); } })(ACT.preset);

/* ----- Bối cảnh của phần đang mở ----- */
ST.roi = () => { const C = ST.C; ST.C = null; clearInterval(ST.dh); if (!C) return; C.het = true; ST.tk++; C.don.forEach(f => { try { f(); } catch (e) {} }); try { KLA.stop(); if (KLR.cur) KLR.stop(true); } catch (e) {} if (C.thi) Store.save(S); };
window.addEventListener('hashchange', () => { if (ST.C && ST.C.o !== location.hash) ST.roi(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && ST.C) { ST.tk++; if (ST.C.thi) Store.save(S); } });
const stGio = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const stEl = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
const ST_LOA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L13 19V5L7.6 9.5z" fill="currentColor"/><path d="M16 9a4.4 4.4 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
function stCtx(P, thi, lai) {
  const C = { P, thi, o: location.hash, don: [], het: false, ghi: {} }; ST.C = C; const song = () => ST.C === C && !C.het;
  const a = () => { const t = stD().thi; if (!t) return []; t.a = t.a || {}; return t.a[P.id] || (t.a[P.id] = []); };
  const c = {
    thi, lai: lai || null, song, cu: thi ? ((stD().thi.cu || {})[P.id] || null) : null,
    noi: (ds, f) => song() ? ST.noi(ds, f) : Promise.resolve(false), dung: () => ST.dung(),
    ghi(i, dung, tl, da, gt) {
      if (!song()) return; const x = [dung ? 1 : 0, String(tl == null ? '' : tl), String(da == null ? '' : da), String(gt || '')];
      if (thi) { a()[i] = x; stD().thi.t = Date.now(); save(); } else if (!C.ghi[i]) C.ghi[i] = x;
    },
    luu(x) { if (!thi || !song()) return; const t = stD().thi; t.cu = t.cu || {}; t.cu[P.id] = x; t.t = Date.now(); save(); },
    xong() { if (!song() || C.nop) return; C.nop = true; thi ? stThiTiep(P) : stLuyenXong(P, C, lai); },
    nut(ten, fn, chinh) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (chinh ? '' : ' soft'); b.innerHTML = /</.test(ten) ? ten : esc(ten); b.onclick = e => { Sfx.tap(); fn(e); }; return b; },
    loa(fn, nhan) { const b = document.createElement('button'); b.type = 'button'; b.className = 'st-loa'; b.setAttribute('aria-label', nhan || 'Nghe'); b.innerHTML = ST_LOA; b.onclick = fn; return b; },
    de(vi, en, loi) {
      const d = stEl(`<div class="st-de"><button type="button" class="parrot emo" aria-label="Nghe đề bài">🦜</button><div><b>${esc(vi)}</b>${en ? `<small lang="en">${esc(en)}</small>` : ''}</div></div>`);
      d.firstElementChild.onclick = () => c.noi([{ v: 'vi', t: loi || vi }]); return d;
    },
    roi: f => C.don.push(f)
  };
  C.c = c; return c;
}
function stMoPhan(P, thi, lai) {
  ST.roi(); const kn = ST.ky[P.ky][0]; CUR = { L: 'en', st: 1 }; app.className = 's-eng st';
  const D = thi && stD().thi;
  app.innerHTML = topbar(`${thi ? 'Thi thử · ' : ''}${kn} ${P.so}`, lai ? 'Làm lại câu sai' : P.ten, thi ? { right: `<span class="chip-star st-gio" aria-label="Bé đã làm">${stGio(D.tg[P.ky] || 0)}</span>` } : {}) + `<div class="wrap st-wrap"><div class="st-san" data-phan="${P.id}"></div></div>`;
  const c = stCtx(P, thi, lai), C = ST.C;
  if (thi) { let n = 0; ST.dh = setInterval(() => { if (ST.C !== C) return clearInterval(ST.dh); const t = stD().thi; if (document.hidden || !t) return; t.tg[P.ky] = (t.tg[P.ky] || 0) + 1; const g = $('.st-gio'); if (g) g.textContent = stGio(t.tg[P.ky]); if (++n % 20 === 0) { t.t = Date.now(); Store.save(S); } }, 1000); }
  P.mo($('.st-san'), c); window.scrollTo(0, 0);
}

/* ----- Xong một phần luyện ----- */
const stCham = a => a.filter(x => x && x[0]).length;
const stDong = (x, i) => `<li class="${x && x[0] ? 'ok' : 'no'}"><i>${x && x[0] ? '✓' : '✗'}</i><div><b>Câu ${i + 1}.</b> ${x && x[0] ? `<span lang="en">${esc(x[2] || x[1])}</span>` : `${x && x[1] ? `Bé trả lời <span lang="en" class="st-sai">${esc(x[1])}</span>.` : 'Bé chưa trả lời.'}${x && x[2] ? ` Đáp án là <span lang="en">${esc(x[2])}</span>.` : ''}`}${x && x[3] ? `<small>${esc(x[3])}</small>` : ''}</div>${x && x[3] ? `<button class="st-loa nho" ${sayAttr(x[3])} aria-label="Nghe giải thích">${ST_LOA}</button>` : ''}</li>`;
function stGhiLog(p, id, m, st, c, n) { p.log.unshift({ id, s: 'st', m, st, c, n, t: Date.now() }); p.log = p.log.slice(0, 80); }
function stLuyenXong(P, C, lai) {
  const p = prof(), n = P.cau, a = Array.from({ length: n }, (_, i) => C.ghi[i] || null), c = stCham(a), D = stD(), sai = a.map((x, i) => x && x[0] ? -1 : i).filter(i => i >= 0);
  let st = 0, gain = 0; const tr = stickerCount(p);
  if (!lai) {
    st = P.tuCham ? (a.every(Boolean) ? 3 : a.filter(Boolean).length * 2 >= n ? 2 : 1) : starsOf(c / n); gain = gainStars(p, `st-${P.id}|luyen`, st);
    const o = D.l[P.id] || {}; D.l[P.id] = { c: Math.max(+o.c || 0, c), g: c, k: (+o.k || 0) + 1, t: Date.now() }; stGhiLog(p, 'st-' + P.id, 'st-luyen', st, c, n); save();
  }
  ST.roi(); CUR = null; const all = ST.ds(P.ky), nx = all[all.indexOf(P) + 1], sau = stickerCount(p), stk = sau > tr ? STICKERS[sau - 1] : null, giua = lai ? STV.lai : P.tuCham ? STV.noi : c / n >= .7 ? STV.tot : STV.co;
  const ov = document.createElement('div'); ov.className = 'overlay s-eng';
  ov.innerHTML = `<div class="result st-kq" role="dialog" aria-label="Kết quả">${resPic()}<h2>${esc(giua)}</h2>
    ${lai ? '' : `<div class="stars emo">${[1, 2, 3].map(k => `<span class="${k <= st ? '' : 'off'}">⭐</span>`).join('')}</div><p>${P.tuCham ? `Bé nói được ${c}/${n} câu.` : `Bé đúng ngay ${c}/${n} câu.`}</p>${stk ? `<span class="stk emo">${stk}</span><p><b>Nhãn dán mới cho bé!</b></p>` : ''}`}
    ${!lai && sai.length && !P.tuCham ? `<ul class="st-ds">${sai.map(i => stDong(a[i], i)).join('')}</ul>` : ''}<div class="row"></div></div>`;
  const row = $('.row', ov), nut = (t, k, f) => { const b = document.createElement('button'); b.className = 'btn block' + k; b.textContent = t; b.onclick = () => { Sfx.tap(); ov.remove(); f(); }; row.appendChild(b); };
  const lamLai = !lai && sai.length > 0;
  if (lamLai) nut(P.lai ? (P.tuCham ? `Tập thêm ${sai.length} câu` : `Làm lại ${sai.length} câu sai`) : 'Làm lại phần này', '', () => stMoPhan(P, false, P.lai ? sai : null));
  if (nx) nut(`Sang ${ST.ky[P.ky][0]} ${nx.so}`, lamLai ? ' soft' : '', () => go('st/p/' + nx.id));
  if (!lamLai) nut('Làm lại từ đầu', ' soft', () => stMoPhan(P, false, null));
  nut('Về Luyện thi Starters', ' white', () => go('st'));
  document.body.appendChild(ov); if (st || lai) { confetti(); Sfx.win(); }
  setTimeout(() => { if (document.body.contains(ov)) Speech.say([{ t: giua, lang: 'vi' }]); }, 250);
}

/* ----- Thi thử ----- */
function stThiTiep(P) {
  const D = stD(), t = D.thi, L = ST.ds(P.ky), p = prof(); t.a = t.a || {}; const A = t.a[P.id] || (t.a[P.id] = []);
  for (let i = 0; i < P.cau; i++) if (!A[i]) A[i] = [0, '', '', ''];
  if (t.cu) delete t.cu[P.id]; t.i++; t.t = Date.now();
  if (t.i < L.length) { save(); return stMoPhan(L[t.i], true); }
  const c = L.reduce((s, x) => s + stCham(t.a[x.id] || []), 0), n = L.reduce((s, x) => s + x.cau, 0), st = starsOf(c / n);
  gainStars(p, 'st-thi-' + P.ky, st); stGhiLog(p, 'st-thi-' + P.ky, 'st-thi', st, c, n); D.cao[P.ky] = Math.max(+D.cao[P.ky] || 0, c);
  t.i = 0; if (P.ky === 'nghe' && ST.ds('doc').length) { t.b = 'nghi'; save(); ST.roi(); return stNghi(); }
  D.gan = { id: t.id, t: Date.now(), a: t.a, tg: t.tg }; delete D.thi; save(); ST.roi(); ST.moi = true; go('st/kq');
}
function stThi() {
  const D = stD(), t = stThiDo(D); if (!t) return stSanh();
  if (t.b === 'nghi') return stNghi();
  const L = ST.ds(t.b); if (!L[t.i]) t.i = 0; if (!L.length) return stSanh(); t.tg = t.tg || {}; stMoPhan(L[t.i], true);
}
function stManThi(tieu, loi, giua, nut) {
  app.className = 's-eng st'; app.innerHTML = topbar(tieu, 'Pre A1 Starters') + `<div class="wrap st-dau"><button class="mascot" ${sayAttr(loi)}><span class="parrot sm emo">🦜</span><span class="bubble">${esc(loi)}</span></button>${giua}${nut}</div>${footer()}`;
  if (gestured) { const h = location.hash; setTimeout(() => { if (location.hash === h && !ST.C && !$('.overlay')) sayVi(loi); }, 200); }
}
function stSanh() {
  const n = k => ST.ds(k).reduce((s, x) => s + x.cau, 0), hang = (k, ic, t) => ST.ds(k).length ? `<div class="st-hang"><span class="st-ic">${ic}</span><div><b>${ST.ky[k][0]}</b><small>${n(k)} câu, ${t}</small></div></div>` : '';
  stManThi('Thi thử', STV.thi, `<section class="sec">${hang('nghe', ST.I.nghe, 'mỗi bài nghe hai lần')}${hang('doc', ST.I.doc, 'từ viết sai chính tả là chưa đúng')}</section>
    ${parentBox([['Khi con làm bài', 'Con làm phần Nghe trước, nghỉ, rồi làm Đọc và viết. App không gợi ý và chỉ cho xem đúng sai sau khi xong cả hai phần. Đồng hồ chỉ ghi lại con đã làm bao lâu, không giục con.'], ['Nếu phải dừng', 'Con thoát ra lúc nào cũng được, vào lại sẽ làm tiếp đúng chỗ đang dở.']])}`, `<button class="btn block st-bd" data-act="stthi">Bắt đầu phần Nghe</button>`);
}
function stNghi() {
  if (route()[1] !== 'thi') return go('st/thi');
  stManThi('Nghỉ một chút', STV.nghi, `<div class="st-coc" aria-hidden="true"><svg viewBox="0 0 160 120"><ellipse cx="80" cy="108" rx="62" ry="8" fill="#EADFC8"/><path d="M50 30h60l-6 74q-1 6-8 6H64q-7 0-8-6z" fill="#E8F5FF" stroke="#7FB4E0" stroke-width="3"/><path d="M53 54h54l-4 48q-1 4-6 4H63q-5 0-6-4z" fill="#8CCBF7"/><path d="M53 54q14 7 27 0t27 0" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M92 54 104 12l14-4" fill="none" stroke="#F2603A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`,
    `<button class="btn block st-bd" data-act="stdoc">Làm Đọc và viết</button><button class="btn white block" data-act="go" data-to="st">Để lúc khác</button>`);
}
ACT.stthi = () => { const D = stD(), id = Date.now(); D.thi = { id, b: 'nghe', i: 0, a: {}, cu: {}, tg: { nghe: 0, doc: 0 }, t: id }; save(); Sfx.tap(); stThi(); };
ACT.stdoc = () => { const t = stThiDo(stD()); if (!t) return go('st'); t.b = 'doc'; t.i = 0; t.t = Date.now(); save(); Sfx.tap(); stThi(); };
ACT.stbo = el => { if (!el.dataset.hoi) { el.dataset.hoi = 1; el.textContent = 'Bấm lần nữa để bỏ lượt thi này'; return; } const D = stD(); if (D.thi) D.bo = D.thi.id; delete D.thi; save(); go('st'); };

/* ----- Kết quả thi: khiên ước lượng ----- */
ST.khien = r => r >= .9 ? 5 : r >= .75 ? 4 : r >= .55 ? 3 : r >= .35 ? 2 : 1;
const stKhien = k => `<span class="st-kh" role="img" aria-label="${k} trên 5 khiên">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 40 46" class="${i <= k ? 'on' : ''}" aria-hidden="true"><path d="M20 2l16 6v13c0 11-7 18-16 23C11 39 4 32 4 21V8z"/><path class="g" d="M20 12l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/></svg>`).join('')}</span>`;
const stDiem = (g, k) => { const L = ST.ds(k).filter(x => g.a && g.a[x.id]); return { L, c: L.reduce((s, x) => s + stCham(g.a[x.id]), 0), n: L.reduce((s, x) => s + x.cau, 0) }; };
function stKq() {
  const g = stD().gan; if (!g) return go('st'); const K = ['nghe', 'doc'].map(k => Object.assign({ k }, stDiem(g, k))).filter(x => x.n);
  const kem = K.flatMap(x => x.L).map(x => [x, x.cau - stCham(g.a[x.id])]).sort((a, b) => b[1] - a[1])[0], d = new Date(g.t);
  app.className = 's-eng st';
  app.innerHTML = topbar('Kết quả thi thử', `${dm(d)} · Pre A1 Starters`) + `<div class="wrap st-dau"><button class="mascot" ${sayAttr(STV.het)}><span class="parrot sm emo">🦜</span><span class="bubble">${STV.het}</span></button>
    <div class="st-diem">${K.map(x => `<section class="sec"><h2>${ST.ky[x.k][0]}</h2>${stKhien(ST.khien(x.c / x.n))}<p><b>${x.c}/${x.n}</b> câu đúng${g.tg && g.tg[x.k] ? `, làm trong ${stGio(g.tg[x.k])}` : ''}</p></section>`).join('')}</div>
    <p class="st-nho">${STV.khien}</p>
    ${kem && kem[1] ? `<button class="btn block" data-act="go" data-to="st/p/${kem[0].id}">Luyện lại ${ST.ky[kem[0].ky][0]} ${kem[0].so}</button>` : ''}
    <h2 class="st-h">Xem lại từng câu</h2>${K.flatMap(x => x.L).map(x => { const a = g.a[x.id], c = stCham(a); return `<details class="st-xem"><summary><span class="st-ic">${ST.I[x.id] || ST.I[x.ky]}</span><b>${ST.ky[x.ky][0]} ${x.so}. ${esc(x.ten)}</b><i class="${c === x.cau ? 'ok' : ''}">${c}/${x.cau}</i></summary><ul class="st-ds">${a.slice(0, x.cau).map(stDong).join('')}</ul></details>`; }).join('')}
    <button class="btn white block mt" data-act="go" data-to="st">Về Luyện thi Starters</button></div>${footer()}`;
  if (ST.moi) { ST.moi = false; confetti(); Sfx.win(); if (gestured) setTimeout(() => { if (route()[1] === 'kq') sayVi(STV.het); }, 400); }
}

/* ----- Màn đầu ----- */
const stIc = s => `<svg viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`, stN = '#27367A';
ST.I = {
  nghe: stIc(`<path d="M9 28v-4a15 15 0 0 1 30 0v4" fill="none" stroke="${stN}" stroke-width="4"/><rect x="5" y="26" width="9" height="15" rx="4.5" fill="#13A15A"/><rect x="34" y="26" width="9" height="15" rx="4.5" fill="#13A15A"/>`),
  doc: stIc(`<path d="M24 13Q15 7 5 10v28q10-3 19 3 9-6 19-3V10q-10-3-19 3z" fill="#fff" stroke="${stN}" stroke-width="3" stroke-linejoin="round"/><path d="M24 13v28M11 18q4-.6 8 1M11 25q4-.6 8 1M29 19q4-1.6 8-1M29 26q4-1.6 8-1" fill="none" stroke="#2D7FF9" stroke-width="2.6" stroke-linecap="round"/>`),
  noi: stIc(`<path d="M6 9h36a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H25l-10 9v-9H6a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3z" fill="#fff" stroke="${stN}" stroke-width="3" stroke-linejoin="round"/><circle cx="14" cy="21" r="3" fill="#F2603A"/><circle cx="24" cy="21" r="3" fill="#FFC233"/><circle cx="34" cy="21" r="3" fill="#13A15A"/>`),
  nghe1: stIc(`<rect x="3" y="5" width="22" height="11" rx="4" fill="#FFC233"/><path d="M14 16 33 27" stroke="${stN}" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="29" r="6" fill="#F7C9A3"/><path d="M24 45q0-10 11-10t11 10z" fill="#2D7FF9"/>`),
  nghe2: stIc(`<rect x="4" y="8" width="18" height="20" rx="4" fill="#DEEBFF" stroke="${stN}" stroke-width="2.5"/><rect x="26" y="8" width="18" height="20" rx="4" fill="#FFE6DC" stroke="${stN}" stroke-width="2.5"/><path d="M9 23l4-10 4 10M10.5 20h5M32 14l4-2v11" fill="none" stroke="${stN}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 38h36" stroke="#13A15A" stroke-width="4" stroke-linecap="round"/>`),
  nghe3: stIc([['#F2603A', 4], ['#2D7FF9', 18], ['#8B47EA', 32]].map(([m, x]) => `<rect x="${x}" y="8" width="12" height="16" rx="3" fill="${m}"/>`).join('') + `<path d="M17 34l5 6 10-11" fill="none" stroke="#13A15A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),
  nghe4: stIc(`<path d="M30 5l12 12-22 22-14 4 4-14z" fill="#F2603A" stroke="${stN}" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 29l9 10-13 4z" fill="#FFE1C4" stroke="${stN}" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 43h16" stroke="#F2603A" stroke-width="4" stroke-linecap="round"/>`),
  doc1: stIc(`<rect x="3" y="12" width="19" height="24" rx="5" fill="#DDF6E7"/><path d="M7 24l4 5 7-9" fill="none" stroke="#13A15A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="26" y="12" width="19" height="24" rx="5" fill="#FFE4E4"/><path d="M31 19l9 10M40 19l-9 10" stroke="#E5484D" stroke-width="4" stroke-linecap="round"/>`),
  doc2: stIc(`<rect x="3" y="6" width="42" height="24" rx="4" fill="#BFE6FF"/><path d="M3 30l12-12 9 8 7-6 14 10z" fill="#5DBB6A"/><rect x="5" y="35" width="17" height="9" rx="4.5" fill="#13A15A"/><rect x="26" y="35" width="17" height="9" rx="4.5" fill="#E5484D"/>`),
  doc3: stIc(`<g font-family="Arial" font-weight="800" font-size="13" text-anchor="middle" fill="#fff"><rect x="3" y="9" width="13" height="15" rx="3" fill="#8B47EA" transform="rotate(-9 9 16)"/><text x="9.5" y="21">t</text><rect x="18" y="6" width="13" height="15" rx="3" fill="#F2603A"/><text x="24.5" y="18">a</text><rect x="33" y="9" width="13" height="15" rx="3" fill="#2D7FF9" transform="rotate(9 39 16)"/><text x="39.5" y="21">c</text></g><path d="M4 39h11M19 39h11M34 39h11" stroke="${stN}" stroke-width="4" stroke-linecap="round"/>`),
  doc4: stIc(`<rect x="6" y="4" width="36" height="40" rx="5" fill="#fff" stroke="${stN}" stroke-width="2.6"/><path d="M12 13h24M12 22h7M34 22h2M12 31h24M12 38h14" stroke="#9AA6CC" stroke-width="3" stroke-linecap="round"/><rect x="21" y="17" width="11" height="9" rx="2.5" fill="#FFC233"/>`),
  doc5: stIc([3, 18, 33].map((x, i) => `<rect x="${x}" y="8" width="13" height="17" rx="3" fill="${['#FFE6DC', '#DEEBFF', '#DDF6E7'][i]}" stroke="${stN}" stroke-width="2"/><circle cx="${x + 6.5}" cy="16" r="3.2" fill="${['#F2603A', '#2D7FF9', '#13A15A'][i]}"/>`).join('') + `<path d="M6 36h22M33 36h9" stroke="${stN}" stroke-width="4" stroke-linecap="round"/>`),
  noi1: stIc(`<path d="M18 26V9a4 4 0 0 1 8 0v13l11 3q4 1 3 6l-2 9q-1 5-6 5H22q-4 0-6-4l-7-11q-1-4 4-4z" fill="#F7C9A3" stroke="${stN}" stroke-width="2.6" stroke-linejoin="round"/>`),
  noi2: stIc(`<rect x="3" y="14" width="26" height="26" rx="4" fill="#BFE6FF"/><path d="M3 34l8-8 6 5 5-4 7 7v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" fill="#5DBB6A"/><path d="M24 5h18a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-8l-5 5v-5h-5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z" fill="#fff" stroke="${stN}" stroke-width="2.5"/><path d="M27 12.5h12" stroke="#F2603A" stroke-width="3" stroke-linecap="round"/>`),
  noi3: stIc(`<rect x="5" y="9" width="20" height="28" rx="4" fill="#FFE6DC" stroke="${stN}" stroke-width="2.5" transform="rotate(-8 15 23)"/><rect x="22" y="10" width="20" height="28" rx="4" fill="#fff" stroke="${stN}" stroke-width="2.5" transform="rotate(7 32 24)"/><circle cx="32" cy="24" r="6" fill="#E5484D"/>`),
  noi4: stIc(`<circle cx="24" cy="22" r="15" fill="#F7C9A3"/><path d="M8 22Q8 5 24 5t16 17q-6-7-13-8-9 5-19 8z" fill="#4A2F1B"/><circle cx="18" cy="24" r="2.2" fill="${stN}"/><circle cx="30" cy="24" r="2.2" fill="${stN}"/><path d="M18 30q6 5 12 0" fill="none" stroke="#C9431F" stroke-width="2.6" stroke-linecap="round"/><path d="M11 46q2-9 13-9t13 9z" fill="#13A15A"/>`)
};
function stDau() {
  const D = stD(), t = stThiDo(D), g = D.gan, loi = t ? STV.tiep : STV.mo; app.className = 's-eng st';
  const dang = t && (t.b === 'nghi' ? 'Xong phần Nghe, còn Đọc và viết' : `Đang làm ${ST.ky[t.b][0]} ${(t.i || 0) + 1}`);
  app.innerHTML = topbar(STV.ten, 'Pre A1 Starters · Đề số 1') + `<div class="wrap st-dau">
    <button class="mascot" ${sayAttr(loi)}><span class="parrot sm emo">🦜</span><span class="bubble">${loi}</span></button>
    <button class="st-thi" data-act="go" data-to="st/thi"><span class="st-ic">${ST.I.nghe}</span><span class="t"><b>${t ? 'Làm tiếp bài thi' : 'Thi thử'}</b><small>${t ? dang : 'Nghe rồi Đọc và viết, như một buổi thi'}</small></span><span class="go">${t ? 'Tiếp' : 'Thi'}</span></button>
    ${t ? '<button class="st-bo" data-act="stbo">Bỏ lượt này, thi lại từ đầu</button>' : ''}
    ${g ? `<button class="st-gan" data-act="go" data-to="st/kq"><b>Lần thi gần nhất</b>${['nghe', 'doc'].map(k => { const x = stDiem(g, k); return x.n ? `<span>${ST.ky[k][0]} <i>${x.c}/${x.n}</i>${stKhien(ST.khien(x.c / x.n))}</span>` : ''; }).join('')}</button>` : ''}
    ${['nghe', 'doc', 'noi'].map(k => { const L = ST.ds(k); return L.length ? `<section class="st-nhom"><h2><span class="st-ic">${ST.I[k]}</span>${ST.ky[k][0]}<small lang="en">${ST.ky[k][1]}</small></h2><div class="st-luoi">${L.map(x => { const o = D.l[x.id]; return `<button class="st-p" data-act="go" data-to="st/p/${x.id}"><span class="st-ic">${ST.I[x.id] || ST.I[k]}</span><span class="t"><small>${ST.ky[k][0]} ${x.so}</small><b>${esc(x.ten)}</b></span>${o ? `<i class="${o.c >= x.cau ? 'ok' : ''}">${o.c}/${x.cau}</i>` : ''}</button>`; }).join('')}</div></section>` : ''; }).join('')}
    ${parentBox([['Starters gồm những gì', 'Nghe 20 câu, Đọc và viết 25 câu, Nói 4 phần. Con không có điểm trượt, mỗi kĩ năng nhận từ 1 đến 5 khiên.'], ['Nên luyện thế nào', 'Mỗi hôm một phần là đủ. Khi con quen cả chín phần Nghe, Đọc và viết thì cho con làm Thi thử một lần. Phần Nói nên có bố mẹ ngồi cùng để khen và nhắc con nói cả câu.']])}
    <p class="st-nho">${STV.note}</p></div>${footer()}`;
  if (gestured) setTimeout(() => { const r = route(); if (r[0] === 'st' && !r[1]) sayVi(loi); }, 150);
}

/* ----- Nối vào app: tuyến #/st, thẻ ở trang English và Tất cả các môn, báo cáo tuần ----- */
function stMo(r) {
  ST.roi(); const P = r[1] === 'p' && ST.P[r[2]];
  if (P) return stMoPhan(P, false, null);
  return r[1] === 'thi' ? stThi() : r[1] === 'kq' ? stKq() : stDau();
}
function stThe() {
  const D = vaObj(prof().st) ? prof().st : {}, t = stThiDo(D), n = Object.keys(D.l || {}).filter(k => ST.P[k]).length, m = ST.ds().length;
  return `<button class="st-the" data-act="go" data-to="st"><span class="st-dau3" aria-hidden="true">${stKhien(3).replace(/<\/?span[^>]*>/g, '').split('</svg>').slice(0, 3).join('</svg>')}</svg></span><span class="t"><small>ENGLISH · PRE A1</small><b>${STV.ten}</b><small>${t ? 'Bài thi đang làm dở' : n ? `Đã luyện ${n}/${m} phần` : 'Nghe, đọc, viết và nói'}</small></span><span class="go">${t ? 'Tiếp' : 'Vào'}</span></button>`;
}
renderList = (f => function (s) { const r = f.apply(this, arguments); if (s === 'eng' && !$('.st-the')) { const o = $('.egrid .ot-the'), g = $('.egrid'); o ? o.insertAdjacentHTML('afterend', stThe()) : g && g.insertAdjacentHTML('beforebegin', stThe()); } return r; })(renderList);
renderHome = (f => function () {
  const r = route(); if (r[0] === 'st' && prof()) return stMo(r);
  const o = f.apply(this, arguments); if (r[0] === 'tatca' && !$('.st-the')) { const g = $('.gv-home') || $('.trhome'); if (g) g.insertAdjacentHTML('afterend', stThe()); } return o;
})(renderHome);
back = (f => function () { const r = route(); if (r[0] === 'st') return go(r[1] ? 'st' : 's/eng'); return f.apply(this, arguments); })(back);
function stBao(p) {
  const D = vaObj(p.st) ? p.st : {}, wk = new Set(luWeekKeys()), L = (p.log || []).filter(l => l && l.s === 'st' && wk.has(dayOf(l.t))), g = D.gan;
  if (!L.length && !g) return ''; const lu = L.filter(l => l.m === 'st-luyen'), M = {}; lu.forEach(l => { const k = String(l.id).slice(3); if (ST.P[k] && !M[k]) M[k] = l; });
  const yeu = Object.entries(M).filter(([k, l]) => !ST.P[k].tuCham && l.c / l.n < .6).map(([k]) => `${ST.ky[ST.P[k].ky][0]} ${ST.P[k].so} (${lower1(ST.P[k].ten)})`);
  return `<div class="sec ptext s-eng"><h2>${STV.ten}</h2><p>${lu.length ? `Bảy ngày qua con luyện ${lu.length} lượt, qua ${Object.keys(M).length} phần khác nhau.` : 'Bảy ngày qua con chưa luyện phần nào.'}${yeu.length ? ` Nên luyện thêm: ${yeu.join(', ')}.` : ''}</p>${g ? `<p>Lần thi thử gần nhất, ngày ${dm(new Date(g.t))}: ${['nghe', 'doc'].map(k => { const x = stDiem(g, k); return x.n ? `${ST.ky[k][0]} ${x.c}/${x.n} câu, ước chừng ${ST.khien(x.c / x.n)} khiên` : ''; }).filter(Boolean).join('; ')}.</p><p class="small">${STV.khien}</p>` : ''}</div>`;
}
parentBao = (f => function () { const h = f.apply(this, arguments), p = prof(); try { return p ? h + stBao(p) : h; } catch (e) { return h; } })(parentBao);
