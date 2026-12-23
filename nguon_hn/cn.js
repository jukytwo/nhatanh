/* ===== CN · Cầu nối: luyện sai nhiều thì mời làm bằng tay, và xếp bài đó vào chặng Toán hôm sau ===== */
const CN_MO = 'Mình thử làm bằng tay nhé!';
/* kiểu câu của bộ sinh ứng với kiểu chơi trong Toán bằng tay */
const CN_KIEU = { dem: ['gio', 'khung'], sosanh: ['dau', 'noi'], thutu: ['tau'], tachgop: ['dia'], cong: ['gop', 'khung', 'ech'], tru: ['cat', 'cho'], congtru: ['cho', 'ech'], toan_loi: ['gop', 'cat'], hinhphang: ['hinh', 'loai'], hinhkhoi: ['loai', 'xepkhoi'], vitri: ['vitri'], chucdv: ['bo'], so100: ['bang', 'bo'], cong100: ['cot'], tru100: ['cot'], dodai: ['dai', 'do', 'thuoc'], dongho: ['dongho'], lich: ['tuan', 'lich'], mau: ['mau'] };
function cnBai(cfg) {
  if (cfg.subj === 'toan') return BTL[cfg.it.id] ? cfg.it.id : null;
  if (cfg.subj !== 'maths') return null;
  const w = curWeek(), ks = /^g-/.test(cfg.mode || '') ? [cfg.mode.slice(2)] : uniq(lessonGens(cfg.it).map(g => g.k));
  for (const k of ks) for (const x of CN_KIEU[k] || []) {
    const L = TOAN_L.filter(b => BTL[b.id] && btSub(b)[0] === x); if (!L.length) continue;
    const da = L.filter(b => b._w[0] <= w); return (da.length ? da[da.length - 1] : L[0]).id;
  }
  return null;
}
finishSession = (f => function (cfg, c, n, ex) {
  const r = f.apply(this, arguments), p = prof();
  try {
    if (p && cfg.subj === 'toan' && cfg.mode === 'bt' && p.cn && p.cn.id === cfg.it.id && !p.cn.xong) { p.cn = Object.assign({}, p.cn, { xong: 1 }); save(); }
    if (p && n && c / n < .6 && cfg.mode !== 'bt' && cfg.mode !== 'match') {
      const id = cnBai(cfg), ov = $$('.overlay').pop(), row = ov && $('.result .row', ov);
      if (id && row) {
        p.cn = { id, d: todayKey() }; save();
        const b = IDX[id]; $$('.btn', row).forEach(x => { if (!/\b(soft|white)\b/.test(x.className)) x.classList.add('soft'); });
        row.insertAdjacentHTML('beforebegin', `<button class="cnmoi" data-act="go" data-to="p/toan/${id}/bt">${btIc(btSub(b)[0], 64)}<span><b>Làm bằng tay</b><small>${esc(btName(b))}</small></span></button>`);
        /* đọc lời kết của app xong thì mời */
        setTimeout(() => { const t = Speech.token, xem = setInterval(() => { if (!document.body.contains(ov) || Speech.token !== t) return clearInterval(xem); if (!app.classList.contains('speaking')) { clearInterval(xem); Speech.say([{ t: CN_MO, lang: 'vi' }]); const m = $('.cnmoi', ov); if (m) m.classList.add('goi'); } }, 400); }, 900);
      }
    }
  } catch (e) {}
  return r;
})(finishSession);
