/* --- Nhìn nhanh: #/nhinnhanh (tiếng Việt, ở Toán) và #/nhinnhanh/maths (tiếng Anh, từ bài m1-01b) --- */
const KN_IT = IDX.nhinnhanh = { id: 'nhinnhanh', _i: 0, _s: 'toan', _w: [0, 0], ten: 'Nhìn nhanh', en: 'Quick look', vi: 'Nhìn nhanh' };
MODE_NAME.kn = 'chấm, ngón tay, khung mười';
/* ms: thời gian hiện hình; k: các kiểu hình kèm khoảng số */
const KN_BAC = [
  { ten: '1 đến 3', ms: 2000, k: { xx: [1, 3], tay: [1, 3] } },
  { ten: '1 đến 5', ms: 2000, k: { xx: [2, 5], tay: [2, 5], k5: [2, 5] } },
  { ten: '3 đến 6', ms: 1700, k: { xx: [3, 6], k5: [3, 5], tay: [3, 6] } },
  { ten: '5 đến 7', ms: 1800, k: { k10: [5, 7], tay: [5, 7], xx: [4, 6] } },
  { ten: '6 đến 10', ms: 1700, k: { k10: [6, 10], tay: [6, 10] } },
  { ten: 'hai nhóm', ms: 2000, k: { nhom: [4, 9], k10: [6, 10] } },
  { ten: 'thật nhanh', ms: 1200, k: { k10: [5, 10], tay: [5, 10], nhom: [5, 10] } }
];
const KN_N = 8, KN_NHANH = 3000;
/* p.kn: b bậc hiện tại (từ 1), cao bậc cao nhất, g năm lần gần nhất (1 là đúng ngay và nhanh), s số lần sai liền */
function knDL(p) { const k = p.kn = Object.assign({ b: 1, cao: 1, g: [], s: 0 }, p.kn); k.b = clamp(Math.round(+k.b) || 1, 1, KN_BAC.length); k.cao = Math.max(k.b, +k.cao || 1); if (!Array.isArray(k.g)) k.g = []; return k; }
/* trả về 1 lên bậc, -1 xuống bậc, 0 giữ nguyên */
function knGhi(k, dung, nhanh) {
  k.g = k.g.concat(dung && nhanh ? 1 : 0).slice(-5); k.s = dung ? 0 : (+k.s || 0) + 1; let d = 0;
  if (k.g.reduce((a, x) => a + x, 0) >= 4 && k.b < KN_BAC.length) d = 1; else if (k.s >= 2 && k.b > 1) d = -1;
  if (d) { k.b += d; k.g = []; k.s = 0; k.cao = Math.max(k.cao, k.b); } else if (k.s >= 2) k.s = 0;
  return d;
}
const KN_LOI = {
  cham: T('Có mấy chấm?', 'How many dots?'), ngon: T('Bàn tay giơ mấy ngón?', 'How many fingers?'), dau: T('Có mấy chấm? Nhìn thôi, không đếm nhé!', 'How many dots? Just look!'),
  dem: T('Chưa đúng rồi. Mình cùng đếm lại nhé.', 'Not quite. Count them all together.'), xem: T('Bé xem lại', 'Look again'), cho: T('Bé nhìn hình trước đã nhé 👀', 'Look first 👀 · Bé nhìn hình trước đã nhé')
};
function runNhin(mon) {
  const p = prof(), L = mon === 'maths' ? 'en' : 'vi', k = knDL(p), cfg = { subj: mon, it: KN_IT, mode: 'kn', L };
  const st = { i: 0, c: 0, res: [], fast: 0, cu: '' };
  app.className = 's-' + mon + ' play knplay'; CUR = { L, cfg, onAns };
  const song = () => CUR && CUR.cfg === cfg;
  const noi = s => Speech.say([{ t: s[L], lang: L }]);
  function moi() {
    if (st.i >= KN_N) { save(); return finishSession(cfg, st.c, KN_N, { fast: st.fast }); }
    const b = KN_BAC[k.b - 1]; let kieu, n, g = 0;
    do { kieu = pick(Object.keys(b.k)); n = rnd(...b.k[kieu]); } while (st.cu.split(' ')[1] === String(n) && g++ < 20);
    st.cu = kieu + ' ' + n; st.q = { kieu, n, ms: b.ms, h: knVe(kieu, n), t: kieu === 'tay' ? KN_LOI.ngon : st.i ? KN_LOI.cham : KN_LOI.dau, o: knSo(n, 0, 10, k.b >= 5 ? 4 : 3) };
    st.sai = 0; st.lai = false; st.mo = false; st.khoa = false; ve();
  }
  function ve() {
    const q = st.q, my = q;
    app.innerHTML = playTop(KN_N, st.i, st.res, st.c) + `<div class="wrap"><div class="qcard"><div class="qhead"><button class="parrot emo" data-act="replay" aria-label="${L === 'en' ? 'Listen again' : 'Nghe lại'}" style="border:0">🦜</button><div class="qtext">${esc(q.t[L])}<small class="knb">${L === 'en' ? 'Level' : 'Bậc'} ${k.b} <i>${KN_BAC.map((_, i) => `<u class="${i < k.b ? 'c' : ''}"></u>`).join('')}</i></small></div></div>
      <div class="qvis">${knThe(q.h)}</div><div class="qtools"><button class="btn soft sm" data-act="knxem" id="knxem" disabled><span class="emo">👀</span> ${KN_LOI.xem[L]}</button></div></div>
      <div class="feedback" id="fb" role="status"></div><div class="opts ${q.o.length === 4 ? 'n4' : ''}">${q.o.map((o, i) => `<button class="opt" data-act="ans" data-i="${i}">${o.h}</button>`).join('')}</div></div>`;
    app.classList.add('qwait');
    let da = false; const hien = () => { if (da || !song() || st.q !== my) return; da = true; setTimeout(() => { if (song() && st.q === my) chop(); }, 200); };
    setTimeout(() => { if (song() && st.q === my) noi(q.t).then(hien); }, 250); setTimeout(hien, 9000);
  }
  function chop() {
    const q = st.q; st.mo = false; app.classList.add('qwait'); $('#knxem').disabled = true;
    return knChop(q.ms).then(() => { if (!song() || st.q !== q || st.sai) return; st.mo = true; st.t = Date.now(); app.classList.remove('qwait'); $('#knxem').disabled = st.lai; });
  }
  ACT.replay = () => { if (st.mo && !st.khoa) noi(st.q.t); };
  ACT.knxem = () => { if (!st.mo || st.lai || st.khoa || st.sai) return; st.lai = true; Speech.stop(); chop(); };
  function moHinh(tay) { const q = $('.qvis .knq'); knTok++; q.dataset.dem = tay ? 'tay' : '1'; q.classList.add('mo'); return q; }
  function onAns(el) {
    const q = st.q, fb = $('#fb'); if (st.khoa || el.classList.contains('wrong')) return;
    if (!st.mo) { if (!fb.textContent) { fb.className = 'feedback'; fb.textContent = KN_LOI.cho[L]; } return; }
    const o = q.o[+el.dataset.i], dt = Date.now() - st.t; if (!o) return; fb.className = 'feedback';
    if (o.v === q.n) {
      st.khoa = true; let len = 0; if (!st.sai) { st.res[st.i] = true; st.c++; len = knGhi(k, true, dt < KN_NHANH && !st.lai); save(); }
      moHinh(); $('#knxem').disabled = true; el.classList.remove('hintme'); el.classList.add('right'); Sfx.ok(); const pr = pick(PRAISE[L]);
      fb.textContent = len > 0 ? (L === 'en' ? `${pr} Level ${k.b} 🎉` : `${pr} Bé lên bậc ${k.b} 🎉`) : pr + ' ⭐'; Speech.say([{ t: pr, lang: L }]);
      setTimeout(() => { if (song() && st.q === q) { st.i++; moi(); } }, 1500); return;
    }
    if (dt < 400) st.fast++;
    el.classList.add('wrong'); Sfx.no(); fb.className = 'feedback bad'; st.sai++;
    if (st.sai > 1) { fb.textContent = L === 'en' ? 'Not quite.' : 'Chưa đúng rồi.'; noi(T('Chưa đúng rồi.', 'Not quite.')); $$('.opt', app)[q.o.findIndex(x => x.v === q.n)].classList.add('hintme'); return; }
    st.res[st.i] = false; knGhi(k, false); save(); st.khoa = true; app.classList.add('qwait'); $('#knxem').disabled = true; fb.textContent = KN_LOI.dem[L];
    /* mở lại hình, Bingo đếm từng cái cùng bé rồi mới cho chọn lại */
    const h = moHinh(), ds = $$('.knd,.fnum', h), hienSo = i => { for (let j = 0; j <= i; j++) if (ds[j] && !ds[j].classList.contains('on')) { ds[j].classList.add('on'); (ds[j].matches('text') ? ds[j] : $('text', ds[j])).textContent = j + 1; } };
    Speech.say([{ t: KN_LOI.dem[L], lang: L }].concat(ds.map((_, i) => ({ t: String(i + 1), lang: L, i }))), { onPart: i => { if (i >= 0) hienSo(i); } }).then(() => { if (!song() || st.q !== q) return; hienSo(ds.length); st.khoa = false; app.classList.remove('qwait'); fb.className = 'feedback'; fb.textContent = L === 'en' ? `${q.n}! Now touch ${q.n}.` : `Có ${q.n}. Bé chọn số ${q.n} nhé.`; });
  }
  moi();
}
const knCard = mon => { const p = prof(), k = p ? knDL(Object.assign({}, p)) : { b: 1 }, en = mon === 'maths'; return `<button class="kncard" data-act="go" data-to="nhinnhanh${en ? '/maths' : ''}"><span class="knci">${knXuc(5, KN_MAU.red)}</span><span class="t"><b>${en ? 'Quick look · Nhìn nhanh' : 'Nhìn nhanh'}</b><small>${en ? 'Look, then tell how many' : 'Hình hiện rồi trốn, bé nói ngay có mấy'} · ${en ? 'Level' : 'Bậc'} ${k.b}</small></span><span class="go">${en ? 'Play' : 'Chơi'}</span></button>`; };
renderHome = (f => function () { const r = route(); if (r[0] === 'nhinnhanh') return runNhin(r[1] === 'maths' ? 'maths' : 'toan'); return f.apply(this, arguments); })(renderHome);
back = (f => function () { const r = route(); if (r[0] === 'nhinnhanh') return go(r[1] === 'maths' ? 'l/maths/m1-01b' : 's/toan'); return f.apply(this, arguments); })(back);
renderList = (f => function (s) { const r = f.apply(this, arguments); if (s === 'toan') { const v = $('.wrap .btcard') || $('.wrap .vhome'); if (v) v.insertAdjacentHTML('afterend', knCard('toan')); } return r; })(renderList);
lessonMaths = (f => function (l) { const r = f.apply(this, arguments); if (l && l.id === 'm1-01b') { const m = $('.wrap .mascot'); if (m) m.insertAdjacentHTML('afterend', knCard('maths')); } return r; })(lessonMaths);
/* Góc bố mẹ: một dòng cho biết bé đang ở bậc nào */
parentBao = (f => function () {
  const h = f.apply(this, arguments), p = prof(); if (!p || !p.kn) return h; const k = knDL(Object.assign({}, p)), ds = (p.log || []).filter(x => x.m === 'kn').slice(0, 5);
  return h + `<div class="sec ptext"><h2><span class="emo">👀</span> Nhìn nhanh</h2><p>Con đang ở <b>bậc ${k.b}/${KN_BAC.length}</b> (${esc(KN_BAC[k.b - 1].ten)}).${ds.length ? ` Các lượt gần đây đúng ngay: ${ds.map(x => `${x.c}/${x.n}`).join(', ')}.` : ''}</p><p class="small">Nhận ra số lượng mà không đếm từng chấm giúp con cộng trừ nhanh hơn về sau. Ở nhà, bố mẹ giơ nhanh mấy ngón tay rồi hỏi con.</p></div>`;
})(parentBao);
