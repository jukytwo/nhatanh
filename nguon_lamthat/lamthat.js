/* Làm thật: P.E. và Wellbeing. Bé làm bằng cơ thể hay lời nói, bố mẹ xác nhận. Cách đếm sao, lưu tiến độ dùng nguyên finishSession. */
CAMS.pe.units.concat(CAMS.well.units).forEach(u => {
  const g = LT[u.id]; if (!g) return;
  const lc = o => ({ e: o[0], en: o[1], vi: o[2] }), du = c => ({ q: { en: c[0], vi: c[1] }, o: c[2].map(lc), a: 0, why: { en: c[3], vi: c[4] } });
  u.quiz = u.quiz.map((q, i) => { const s = g.sua[i]; return !s ? q : s.length === 3 ? Object.assign({}, q, { o: q.o.concat([lc(s)]) }) : du(s); }).concat(g.them.map(du))
    .map((q, i) => { const o = q.o.slice(), d = o.splice(q.a, 1)[0], a = +g.vt[i]; o.splice(a, 0, d); return Object.assign({}, q, { o, a }); });
  u.lam = g.lam;
});
MODE_NAME.that = 'Do it for real';
BM_BO.add('that');   /* bố mẹ xác nhận, không phải câu đúng sai */
function runThat(u, subj) {
  const L = u.lam, n = L.length, cfg = { subj, it: u, mode: 'that' };
  const st = { i: 0, done: 0, res: [], k: 0, tk: 0, noi: null, ready: false, lock: false };
  CUR = { L: 'en', cfg };
  const con = my => CUR && CUR.cfg === cfg && st.i === my;
  const cau = (v, w) => { const x = u.words.find(y => y.w === w); return [v.mau[0].replace('_', x.w), v.mau[1].replace('_', x.vi)]; };
  const doc = () => { const v = L[st.i], p = [{ t: v.en, lang: 'en' }, { t: v.vi, lang: 'vi' }]; if (v.noi) p.push({ t: v.noi[0], lang: 'en' }); return Speech.say(p); };
  function ve() {
    const v = L[st.i], my = st.i;
    st.k = 0; st.ready = st.lock = false; st.noi = v.noi || (v.tu ? cau(v, v.tu[0]) : null);
    app.innerHTML = playTop(n, st.i, st.res, st.done) + `<div class="wrap ltwrap"><div class="qcard mvcard ltcard">
      <button class="mvic emo" data-act="replay" aria-label="Nghe lại">${v.e}</button>
      <div class="qtext">${esc(v.en)}<small>${esc(v.vi)}</small></div>
      ${st.noi ? `<button class="ltnoi" data-act="ltnoi"><i>Say · Bé nói</i><b id="ltn">${esc(st.noi[0])}</b><small id="ltv">${esc(st.noi[1])}</small></button>` : ''}
      ${v.tu ? `<div class="lttu n${v.tu.length}">${v.tu.map((w, k) => { const x = u.words.find(y => y.w === w); return `<button class="${k ? '' : 'on'}" data-act="lttu" data-w="${esc(w)}"><span class="emo">${x.e}</span>${esc(w)}</button>`; }).join('')}</div>` : ''}
    </div>
    <div class="ltnut cho">
      ${v.n ? `<button class="ltdem" data-act="ltdem" aria-label="Đếm một lần"><b id="ltk">0</b><span>/ ${v.n}</span><small id="ltc">${v.chan ? 'Chân thứ nhất. ' : ''}Bố mẹ chạm để đếm cùng bé</small></button>` : ''}
      <button class="btn block ltok" data-act="ltok"><span class="emo">✅</span><span>Bé làm được rồi<small>Bố mẹ bấm khi bé làm xong</small></span></button>
      <div class="ltnhac" id="fb" role="status"></div>
      <button class="btn soft block sm" data-act="ltbo">Bỏ qua</button>
      ${v.bm ? `<p class="ltbm"><b>Bố mẹ:</b> ${esc(v.bm)}</p>` : ''}
    </div></div>`;
    window.scrollTo(0, 0);
    const mo = () => { if (con(my) && !st.ready) { st.ready = true; const e = $('.ltnut'); if (e) { e.classList.remove('cho'); $('#fb').textContent = ''; } } };
    setTimeout(() => { if (!con(my)) return; const t0 = Date.now(); Promise.resolve(doc()).then(() => setTimeout(mo, Math.max(300, 4000 - (Date.now() - t0)))); setTimeout(mo, 15000); }, 250);
  }
  const tiep = () => { st.i++; if (st.i >= n) return finishSession(cfg, st.done, n); ve(); };
  ACT.replay = doc;
  ACT.ltnoi = () => { if (st.noi) Speech.say([{ t: st.noi[0], lang: 'en' }]); };
  ACT.lttu = el => { st.noi = cau(L[st.i], el.dataset.w); $$('.lttu button').forEach(b => b.classList.toggle('on', b === el)); $('#ltn').textContent = st.noi[0]; $('#ltv').textContent = st.noi[1]; ACT.ltnoi(); };
  ACT.ltdem = () => {
    const v = L[st.i], now = Date.now(), het = v.n * (v.chan ? 2 : 1); if (st.lock || st.k >= het || now - st.tk < 350) return;
    st.tk = now; st.k++; const so = (st.k - 1) % v.n + 1; $('#ltk').textContent = so; Speech.say([{ t: String(so), lang: 'en' }]);
    if (v.chan && st.k === v.n) $('#ltc').textContent = 'Đổi chân rồi đếm lại từ đầu';
    if (v.chan && st.k === v.n + 1) $('#ltc').textContent = 'Chân thứ hai. Bố mẹ chạm để đếm cùng bé';
    if (st.k >= het) { Sfx.ok(); $('.ltdem').classList.add('du'); $('.ltok').classList.add('moi'); }
  };
  ACT.ltok = () => {
    if (st.lock) return;
    if (!st.ready) { $('#fb').textContent = 'Bé nghe rồi làm đã nhé.'; return; }
    st.lock = true; const my = st.i, pr = pick(PRAISE.en); st.res[my] = true; st.done++;
    Sfx.ok(); $('#fb').textContent = pr + ' ⭐'; Speech.say([{ t: pr, lang: 'en' }]);
    setTimeout(() => { if (con(my)) tiep(); }, 1300);
  };
  ACT.ltbo = () => { if (st.lock) return; Speech.stop(); st.res[st.i] = false; tiep(); };
  ve();
}
startPlay = (f => function (s, it, mode) { if (mode === 'that' && it.lam) { BTR = null; app.className = 's-' + s + ' play'; return runThat(it, s); } return f.apply(this, arguments); })(startPlay);
lessonCam = (f => function (s, u) {
  const r = f.apply(this, arguments);
  if (u.lam) { const a = $(`.act[data-to="p/${s}/${u.id}/quiz"]`); if (a) a.closest('.acts').insertAdjacentHTML('afterbegin', actBtn(s, u.id, 'that', '🌟', 'Do it for real', 'Làm thật cùng bố mẹ', true)); }
  return r;
})(lessonCam);
finishSession = (f => function (cfg, c, n) {
  const r = f.apply(this, arguments);
  if (cfg.mode === 'that') { const ov = $$('.overlay').pop(), p = ov && $('.result p', ov); if (p) p.textContent = `Bé làm được ${c}/${n} việc. Bé có tất cả ${prof().stars} ngôi sao.`; const a = ov && $('[data-act="again"]', ov); if (a) a.innerHTML = '<span class="emo">🔁</span> Làm lại'; }
  return r;
})(finishSession);
