/* ----- Ôn từ tiếng Anh: màn hình ----- */
const OTV = {
  ten: 'Ôn từ tiếng Anh',
  mo: 'Mình ôn từ tiếng Anh nhé!',
  het: 'Hôm nay bé ôn xong rồi. Mai mình ôn tiếp nhé!',
  hinh: 'Bé nghe tiếng Anh rồi chạm vào hình đúng nhé.',
  noi: 'Bé nghe mẫu rồi nói theo nhé.',
  chon: 'Bé nghe rồi chọn từ đúng nhé.',
  lai: 'Bé nghe lại rồi chọn tiếp nhé.'
};
IDX.ot = { id: 'ot', _i: 0, _s: 'ot', _w: [0, 0], ten: OTV.ten, en: OTV.ten, vi: OTV.ten, words: [] };
MODE_NAME['ot-the'] = 'Thẻ từ';
if (!SUBJ.ot) Object.defineProperty(SUBJ, 'ot', { value: { name: 'English', ic: '🗂️' }, enumerable: false });

/* ----- Chọn hình và chữ gây nhiễu ----- */
const otLan = (a, b) => a.k === b.k || a.e === b.e || (a.gv && b.gv && gvClash(a.gv, b.gv)) || OT_LAN.some(g => g.includes(a.k) && g.includes(b.k)) || (COL[a.k] && ['circle', 'square', 'triangle', 'star'].includes(b.k)) || (COL[b.k] && ['circle', 'square', 'triangle', 'star'].includes(a.k));
const otLoc = (t, ds, n, them) => { const o = []; for (const x of ds) { if (o.length >= n) break; if (enPick(t, [x], 1, o).length && !otLan(t, x) && !o.some(y => otLan(x, y)) && (!them || them(x, o))) o.push(x); } return o; };
function otHo(t) {   /* ứng viên: cùng bài, rồi các bài đã học, rồi cả kho; cùng kiểu tranh với đáp án */
  const A = [...otKho().values()].filter(x => x.hinh && !!x.gv === !!t.gv && x !== t), w = curWeek();
  const g1 = A.filter(x => x.u === t.u), g2 = A.filter(x => x.u !== t.u && x.u._w[0] <= w), g3 = A.filter(x => x.u !== t.u && x.u._w[0] > w);
  return shuffle(g1).concat(shuffle(g2), shuffle(g3));
}
const otNhieu = (t, n, cau, tranh) => { const ok = x => !cau || !otCoTu(cau, x.w), H = otHo(t).filter(ok), a = otLoc(t, H.filter(x => !(tranh || []).includes(x.k)), n); return a.length >= n ? a : otLoc(t, H, n); };

/* ----- Các dạng câu. Mỗi câu: {d, x, noi: các câu đọc, o: phương án, a: đáp án} ----- */
function otQHinh(x, an, tranh) { return { d: 'hinh', x, noi: [{ t: x.w, lang: 'en', rate: .75 }], o: shuffle([x, ...otNhieu(x, 2, '', tranh)]), a: x.k, an }; }
function otQNghia(x) {   /* từ không có hình rõ: nghe rồi chọn nghĩa, có nút nghe từng nghĩa */
  const kn = v => vnorm(v).toLowerCase(), lan = (a, b) => { a = kn(a); b = kn(b); return a.includes(b) || b.includes(a); };
  const o = []; for (const y of shuffle([...otKho().values()].filter(y => y.u === x.u && y !== x)).concat(shuffle([...otKho().values()].filter(y => y.u !== x.u && y.s === x.s)))) { if (o.length > 1) break; if (otCo('vi', y.vi) && !lan(y.vi, x.vi) && !o.some(z => lan(z.vi, y.vi)) && y.e !== x.e) o.push(y); }
  return { d: 'nghia', x, noi: [{ t: x.w, lang: 'en', rate: .75 }], o: shuffle([x, ...o]), a: x.k };
}
function otQCau(x, tranh) { const c = pick(otCacCau(x)); if (!c) return null; return { d: 'cau', x, cau: c, noi: [{ t: c, lang: 'en' }], o: shuffle([x, ...otNhieu(x, 2, c, tranh)]), a: x.k }; }
/* Tách câu mẫu: "I've got | an apple" để bé chọn cả cụm có mạo từ */
function otTach(x) { const c = OT_CAU[x.k], m = c && /^(This is|I can see|I've got|These are) (?:(an?|some|the) )?(.+)\.$/.exec(c); return m ? { c, dau: m[1], mt: m[2] || '', w: m[3], cum: (m[2] ? m[2] + ' ' : '') + m[3], nhom: m[1] === 'These are' ? 'are' : /^an?$/.test(m[2]) ? 'a' : m[2] || 'khong' } : null; }
function otQGhep(x, n) {
  n = n || 1;
  const s = otTach(x);
  if (x.hinh && s) {
    /* cùng loại (đếm được, không đếm được, số nhiều) để câu nào ghép vào cũng đúng ngữ pháp; hình và tiếng cho biết đáp án */
    const ds = otLoc(x, otHo(x).concat(shuffle([...otKho().values()].filter(y => y.hinh && !!y.gv !== !!x.gv))).filter(y => { const z = otTach(y); return z && z.nhom === s.nhom; }), n);
    if (ds.length) return { d: 'ghep', x, cau: s.c, truoc: s.dau + ' ', sau: '.', noi: [{ t: s.c, lang: 'en' }], o: shuffle([x, ...ds]), a: x.k, chu: y => otTach(y).cum };
  }
  if (s) return null;
  const c = pick(otCacCau(x)); if (!c) return null; const m = otRe(x.w).exec(c); if (!m) return null; const i = m.index + m[1].length;
  const ds = otLoc(x, shuffle([...otKho().values()].filter(y => y.u === x.u && y !== x && (!x.hinh || y.hinh))).filter(y => !otCoTu(c, y.w)), n); if (!ds.length) return null;
  const hoa = i === 0;
  return { d: 'ghep', x, cau: c, truoc: c.slice(0, i), sau: c.slice(i + m[2].length), noi: [{ t: c, lang: 'en' }], o: shuffle([x, ...ds]), a: x.k, chu: y => y === x ? m[2] : hoa ? cap(y.w) : y.w };
}
/* Nhịp ba: mức thấp nghe câu chọn hình, mức cao chọn từ ghép vào câu; không có câu thì nghe lại từ với hai hình khác */
function otQBa(x, h, tranh) {
  const g = () => otQGhep(x, h >= 3 ? 2 : 1), c = () => x.hinh ? otQCau(x, tranh) : null;
  return (h >= 2 || !x.hinh || (h === 1 && Math.random() < .5) ? g() || c() : c() || g()) || (x.hinh ? otQHinh(x, true, tranh) : otQNghia(x));
}

/* ----- Một lượt ôn ----- */
let OTS = null;
const otSong = s => OTS === s && !!s && !!CUR && CUR.ot === s && !!$('.ot-play');
const OT_NHIP = [['👂', 'Nghe'], ['🗣️', 'Nói theo'], ['💬', 'Trong câu']];
function otMo() {
  const p = prof(), T = otChon(p); if (!T.length) return go('ontu');
  const W = otXem(p).w;
  OTS = { p, the: T.map(x => ({ x, h: W[x.k] ? +W[x.k].h || 0 : 0, sai: false })), i: 0, b: 0, c: 0, n: 0, res: [], lai: [], on: [], q: null, nghe: {}, run: 0 };
  CUR = { L: 'en', ot: OTS }; app.className = 's-eng play'; otTiep();
}
function otTiep() {
  const s = OTS, t = s.the[s.i]; s.miss = 0; s.khoa = false; s.run++;
  if (!t) {   /* hết thẻ: hỏi lại từ bé sai, mỗi từ nhiều nhất hai lần */
    const r = s.lai.shift(); if (!r) return otKet();
    s.b = 0; s.q = r.x.hinh ? otQHinh(r.x) : otQNghia(r.x); s.q.lai = r; return otVe();
  }
  if (s.b === 0) { s.q = t.x.hinh ? otQHinh(t.x, t.h >= 2) : otQNghia(t.x); t.tranh = s.q.o.filter(y => y !== t.x).map(y => y.k); }
  else if (s.b === 1) s.q = { d: 'noi', x: t.x, noi: [{ t: t.x.w, lang: 'en', rate: .75 }] };
  else s.q = otQBa(t.x, t.h, t.tranh);
  otVe();
}
function otDoc(dau) {
  const s = OTS, q = s.q; let L = q.noi.slice();
  if (dau) { const v = OTV[{ hinh: 'hinh', cau: 'hinh', nghia: 'chon', ghep: 'chon', noi: 'noi' }[q.d]]; if ((s.nghe[q.d] || 0) < 1) { s.nghe[q.d] = 1; L.unshift({ t: v, lang: 'vi' }); } }
  const k0 = L.length;
  if (q.d === 'nghia') q.o.forEach((o, i) => L.push({ t: o.vi, lang: 'vi', i }));
  if (q.d === 'noi') L.push({ t: q.x.w, lang: 'en', rate: .75 });
  const B = $$('.ot-play .opt');
  return Speech.say(L, k0 < L.length && q.d === 'nghia' ? { onPart: i => B.forEach((b, j) => b.classList.toggle('ot-doc', j === i)) } : {});
}
function otVe() {
  const s = OTS, q = s.q, x = q.x, run = s.run, noi = q.d === 'noi', lai = !!q.lai;
  const de = { hinh: 'Listen and touch the picture.', cau: 'Listen and touch the picture.', nghia: 'Listen and choose.', ghep: 'Listen and choose the word.', noi: 'Listen and say.' }[q.d];
  const phu = lai ? 'Mình gặp lại từ này nhé' : { hinh: 'Nghe từ rồi chạm vào hình', cau: 'Nghe cả câu rồi chạm vào hình', nghia: 'Nghe rồi chọn nghĩa đúng', ghep: 'Nghe rồi chọn từ còn thiếu', noi: 'Bé nghe rồi nói theo' }[q.d];
  let than = '', o = '';
  if (noi) than = `<button class="ot-to" data-act="otlai" aria-label="Nghe lại ${esc(x.w)}">${otHinh(x)}<b lang="en">${esc(x.w)}</b><small>${esc(x.vi)}</small></button>`;
  else if (q.d === 'ghep') than = `<div class="ot-cau">${x.hinh ? otHinh(x) : ''}<p lang="en">${esc(q.truoc)}<span class="ot-trong" id="ottrong">&nbsp;</span>${esc(q.sau)}</p></div><button class="ot-loa nho" data-act="otlai"><span class="emo">🔊</span> Nghe câu</button>`;
  else than = `<button class="ot-loa" data-act="otlai" aria-label="Nghe lại"><span class="emo">🔊</span></button>${q.d === 'cau' ? '<p class="ot-hien" id="othien" lang="en">&nbsp;</p>' : ''}`;
  if (noi) o = `<div class="row ot-nut"><button class="btn soft" data-act="otlai"><span class="emo">🔊</span> Nghe lại</button><button class="btn" data-act="ottiep">Tiếp</button></div>`;
  else if (q.d === 'ghep' || q.d === 'nghia') o = `<div class="opts txt big ot-chu">${q.o.map((y, i) => `<div class="ot-hang"><button class="opt" data-act="otans" data-i="${i}"${q.d === 'ghep' ? ' lang="en"' : ''}><span class="lab">${esc(q.d === 'ghep' ? q.chu(y) : y.vi)}</span></button><button class="ot-nghe" ${q.d === 'ghep' ? sayAttr(y.w, 'en') : sayAttr(y.vi)} aria-label="Nghe ${esc(q.d === 'ghep' ? y.w : y.vi)}"><span class="emo">🔊</span></button></div>`).join('')}</div>`;
  else o = `<div class="opts pic">${q.o.map((y, i) => `<button class="opt col" data-act="otans" data-i="${i}" aria-label="Hình ${i + 1}">${otHinh(y)}${q.d === 'hinh' && !q.an ? `<span class="wl" lang="en">${esc(y.w)}</span>` : ''}</button>`).join('')}</div>`;
  app.className = 's-eng play';
  app.innerHTML = playTop(s.the.length, s.i, s.res, s.c) + `<div class="wrap ot-play" data-d="${q.d}">
    <div class="ot-nhip" aria-hidden="true">${OT_NHIP.map(([e, n], i) => `<span class="${!lai && i === s.b ? 'on' : !lai && i < s.b ? 'ok' : ''}"><i class="emo">${e}</i>${n}</span>`).join('')}</div>
    <div class="qcard"><div class="qhead"><button class="parrot emo" data-act="otlai" style="border:0" aria-label="Nghe lại">🦜</button><div class="qtext"><span lang="en">${de}</span><small>${phu}</small></div></div>${than}</div>
    <div class="feedback" id="fb" role="status"></div>${o}</div>`;
  window.scrollTo(0, 0);
  s.san = false; s.t0 = Date.now(); app.classList.add('qwait');
  const mo = () => { if (otSong(s) && s.run === run && !s.san) { s.san = true; app.classList.remove('qwait'); } };
  setTimeout(() => { if (!otSong(s) || s.run !== run) return; Promise.resolve(otDoc(true)).then(() => setTimeout(mo, 150)); setTimeout(mo, 9000); }, 220);
}
ACT.otlai = () => { if (otSong(OTS) && !OTS.khoa) { Sfx.tap(); otDoc(false); } };
ACT.ottiep = () => { const s = OTS; if (!otSong(s) || s.khoa || s.q.d !== 'noi') return; s.khoa = true; Sfx.tap(); s.b = 2; otTiep(); };
ACT.otans = el => {
  const s = OTS; if (!otSong(s) || s.khoa || el.classList.contains('wrong')) return; const q = s.q, y = q.o[+el.dataset.i], now = Date.now(); if (!y) return;
  if (!s.san || now - s.t0 < WAIT_Q) { const f = $('#fb'); if (f && !f.textContent) f.textContent = 'Bé nghe hết đã nhé 👂'; return; }
  if (now < (s.cho || 0)) return;
  const x = q.x, run = s.run, fb = $('#fb'), t = s.the[s.i];
  if (y.k === q.a) {
    s.khoa = true; el.classList.add('right'); Sfx.ok();
    if (!q.lai) { s.n++; if (!s.miss) s.c++; else t.sai = true; }
    fb.className = 'feedback'; fb.innerHTML = `<span lang="en">${esc(x.w)}</span>: ${esc(x.vi)} ⭐`;
    const tr = $('#ottrong'); if (tr) { tr.textContent = q.chu(x); tr.classList.add('day'); } const hi = $('#othien'); if (hi) hi.textContent = q.cau;
    const di = () => { if (!otSong(s) || s.run !== run || s.dx === run) return; s.dx = run; otXong(q); };
    Speech.say(q.cau && s.miss ? [{ t: q.cau, lang: 'en' }] : [{ t: x.w, lang: 'en' }]).then(() => setTimeout(di, 550)); setTimeout(di, 6000);
  } else {
    s.miss++; s.cho = now + WAIT_BAD; el.classList.add('wrong'); Sfx.no(); fb.className = 'feedback bad'; fb.textContent = OTV.lai;
    Speech.say([{ t: OTV.lai, lang: 'vi' }, ...q.noi]);
    if (s.miss >= 2 || q.o.length < 3) { const b = $$('[data-act="otans"]')[q.o.findIndex(z => z.k === q.a)]; if (b) b.classList.add('hintme'); }
  }
};
function otXong(q) {
  const s = OTS;
  if (q.lai) { if (s.miss && q.lai.lan < 2) { q.lai.lan++; s.lai.push(q.lai); } return otTiep(); }
  if (s.b === 0) { s.b = 1; return otTiep(); }
  const t = s.the[s.i]; otGhi(s.p, t.x, !t.sai); s.on.push([t.x, !t.sai]); s.res.push(!t.sai); if (t.sai) s.lai.push({ x: t.x, lan: 1 });
  save(); s.i++; s.b = 0; otTiep();
}
function otKet() {
  const s = OTS, p = s.p, c = s.c, n = s.n, stars = starsOf(n ? c / n : 0), before = stickerCount(p), gain = gainStars(p, 'ot|ot-the', stars);
  p.log.unshift({ id: 'ot', s: 'ot', m: 'ot-the', st: stars, c, n, t: Date.now() }); p.log = p.log.slice(0, 80); save();
  const after = stickerCount(p), stk = after > before ? STICKERS[after - 1] : null, con = otCan(p); OTS = null; CUR = null;
  const ov = document.createElement('div'); ov.className = 'overlay s-eng';
  ov.innerHTML = `<div class="result ot-ket" role="dialog" aria-label="Kết quả">${resPic()}<h2>${stars === 3 ? 'Tuyệt vời' : stars ? 'Giỏi lắm' : 'Bé đã cố gắng rồi'}, ${esc(p.name)}!</h2>
    <div class="stars emo">${[1, 2, 3].map(k => `<span class="${k <= stars ? '' : 'off'}">⭐</span>`).join('')}</div>
    <p>Bé ôn ${s.on.length} từ, đúng ngay ${c}/${n} câu. Bé có tất cả ${p.stars} ngôi sao.</p>${stars && gain < stars ? '<p class="small" style="margin-top:0">Hôm nay bé đã có sao ở phần này rồi. Sao chỉ cộng thêm khi bé làm tốt hơn.</p>' : ''}
    ${stk ? `<span class="stk emo">${stk}</span><p style="margin-top:0"><b>Nhãn dán mới cho bé!</b></p>` : ''}
    <div class="ot-ds">${s.on.map(([x, ok]) => `<button ${sayAttr(x.w, 'en')} class="${ok ? 'ok' : ''}">${otHinh(x)}<b lang="en">${esc(x.w)}</b><i>${ok ? '✓' : 'Mai gặp lại'}</i></button>`).join('')}</div>
    <div class="row"><button class="btn block" data-act="home"><span class="emo">🏠</span> Trang chủ</button>${con ? '<button class="btn soft block" data-act="go" data-to="ontu/choi">Ôn tiếp</button>' : ''}<button class="btn white block" data-act="go" data-to="s/eng">Trang English</button></div></div>`;
  document.body.appendChild(ov); if (stars) { confetti(); Sfx.win(); }
  setTimeout(() => Speech.say([{ t: stars ? `Giỏi quá, ${p.name}! Bé được ${stars} ngôi sao.` : OTV.het, lang: 'vi' }]), 200);
}

/* ----- Màn mở đầu và lối vào ----- */
function renderOntu() {
  const p = prof(), T = otChon(p), da = otDaOn(p), W = otXem(p).w; OTS = null; app.className = 's-eng';
  const nho = Object.values(W).filter(v => v && v.h >= 4).length, so = Object.values(W).filter(otHopLe).filter(otGap).length, het = !T.length;
  const xem = het ? Object.entries(W).filter(([k, v]) => v && v.t && dayOf(v.t) === todayKey() && otGap(v) && otTim(k)).sort((a, b) => b[1].t - a[1].t).slice(0, OT_MAX).map(([k]) => otTim(k)) : T;
  const loi = het ? OTV.het : OTV.mo;
  app.innerHTML = topbar(OTV.ten, 'Mỗi ngày vài từ') + `<div class="wrap ot-mo">
    <button class="mascot" ${sayAttr(loi)}><span class="parrot sm emo">🦜</span><span class="bubble">${loi}</span></button>
    ${xem.length ? `<section class="sec"><h2><span class="emo">🗂️</span>${het ? 'Từ bé vừa ôn' : da ? `Còn ${T.length} từ nữa` : `Hôm nay có ${T.length} từ`}</h2><div class="wgrid">${xem.map(x => `<button class="wcard ot-w" ${sayAttr(x.w, 'en')}>${otHinh(x)}<b lang="en">${esc(x.w)}</b><small>${esc(x.vi)}</small></button>`).join('')}</div></section>` : ''}
    ${het ? '<button class="btn block" data-act="home"><span class="emo">🏠</span> Trang chủ</button>' : `<button class="btn block ot-bd" data-act="go" data-to="ontu/choi"><span class="emo">▶️</span> Bắt đầu</button>`}
    ${so ? `<p class="ot-so">Sổ của bé có <b>${so}</b> từ đã ôn${nho ? `, <b>${nho}</b> từ nhớ lâu` : ''}.</p>` : ''}
    ${parentBox([['Cách ôn', 'Mỗi ngày nhiều nhất 6 từ, khoảng 4 phút. Từ con đúng ngay thì 1, 3, 7, 14 rồi 30 ngày sau mới hỏi lại. Từ con sai thì hôm sau gặp lại.'], ['Khi con nói theo', 'App không chấm phần này. Con nói nhỏ hay nói chưa rõ cũng khen, rồi bấm Nghe lại và nói cùng con một lần.']])}
  </div>${footer()}`;
  if (gestured) setTimeout(() => { const r = route(); if (r[0] === 'ontu' && !r[1]) sayVi(loi); }, 150);
}
function otThe() {
  const p = prof(), n = otCan(p), da = otDaOn(p), x = otChon(p).filter(y => y.hinh).slice(0, 3);
  return `<button class="ot-the${n ? '' : ' xong'}" data-act="go" data-to="ontu"><span class="ot-ba" aria-hidden="true">${x.length ? x.map(otHinh).join('') : '<span class="emo">🗂️</span>'}</span><span class="t"><small>MỖI NGÀY VÀI PHÚT</small><b>${OTV.ten}</b><small>${n ? `${da ? 'Còn' : 'Hôm nay có'} ${n} từ đang chờ bé` : 'Hôm nay bé ôn xong rồi'}</small></span><span class="go">${n ? 'Chơi' : '✓'}</span></button>`;
}
/* Trang tự cuộn tới unit của tuần: đặt thẻ ngay trên hàng đó để bé thấy cả hai */
function otDatThe() {
  const g = $('.egrid'); if (!g) return; const c = $('.ecard.cur', g); if (!c) return g.insertAdjacentHTML('beforebegin', otThe());
  const y = c.offsetTop, d = $$('.ecard', g).find(e => Math.abs(e.offsetTop - y) < 4) || c; d.insertAdjacentHTML('beforebegin', otThe());
  setTimeout(() => { const t = $('.egrid .ot-the'), h = $('header.top'), b = $('.bstrip'); if (t) window.scrollTo(0, Math.max(0, window.scrollY + t.getBoundingClientRect().top - (h ? h.offsetHeight : 0) - (b ? b.offsetHeight : 0) - 10)); }, 45);
}
renderList = (f => function (s) {
  const r = f.apply(this, arguments);
  if (s === 'eng' && !$('.ot-the')) otDatThe();
  return r;
})(renderList);
renderHome = (f => function () { const r = route(); if (r[0] === 'ontu' && prof()) return r[1] === 'choi' ? otMo() : renderOntu(); return f.apply(this, arguments); })(renderHome);
back = (f => function () { const r = route(); if (r[0] === 'ontu') return go(r[1] ? 'ontu' : 'home'); return f.apply(this, arguments); })(back);

/* ----- Báo cáo tuần: một khối cho sổ từ ----- */
function otBao(p) {
  const wk = new Set(luWeekKeys()), L = (p.log || []).filter(l => l && l.s === 'ot' && wk.has(dayOf(l.t))), W = Object.entries(otXem(p).w).filter(([k, v]) => otHopLe(v) && otTim(k));
  const on = W.filter(([, v]) => otGap(v)), nho = on.filter(([, v]) => v.h >= 4).length, c = L.reduce((a, l) => a + (+l.c || 0), 0), n = L.reduce((a, l) => a + (+l.n || 0), 0);
  const kho = on.filter(([, v]) => v.no > 0 && v.h <= 1).sort((a, b) => b[1].no - a[1].no || b[1].t - a[1].t).slice(0, 8).map(([k]) => otTim(k));
  return `<div class="sec ptext s-eng ot-bao"><h2><span class="emo">🗂️</span> ${OTV.ten}</h2><p>${n ? `Bảy ngày qua con ôn ${uniq(L.map(l => dayOf(l.t))).length} ngày, đúng ngay ${c}/${n} câu (${Math.round(c / n * 100)}%).` : 'Bảy ngày qua con chưa ôn lượt nào.'}${on.length ? ` Sổ từ đã ôn ${on.length} từ, trong đó ${nho} từ nhớ được từ hai tuần trở lên.` : ''}</p>${kho.length ? `<h3>Từ con đang hay quên</h3><div class="luwords">${kho.map(x => `<span>${x.hinh && !x.gv ? `<span class="emo">${x.e}</span> ` : ''}${esc(x.w)}</span>`).join('')}</div>` : ''}</div>`;
}
parentBao = (f => function () { const h = f.apply(this, arguments), p = prof(); try { return p ? h + otBao(p) : h; } catch (e) { return h; } })(parentBao);
