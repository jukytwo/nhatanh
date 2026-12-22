/* ===== Toán bằng tay: các loại hoạt động (phần 2: chục và đơn vị, hình, đo, giờ, mua hàng) ===== */
/* 10. Bó chục que tính */
BTX.bo = {
  ten: 'Bó chục que tính', ic: () => `<g transform="translate(-12 0)">${BTA.bundle(46, 18)}</g><g transform="translate(9 0)">${BTA.stick(46, 6)}</g><g transform="translate(19 0)">${BTA.stick(46, 6)}</g>`,
  gen: s => { if (s.gom) { const n = rnd(12, 17); return { gom: 1, n, have: rnd(6, 7), t: 1, u: n - 10 }; } let t, u; do { t = rnd(s.lo, s.hi); u = rnd(1, 9); } while (t + u > 10); return { n: t * 10 + u, t, u }; },
  start(R, d) {
    if (d.gom) {
      const T = R.stage(330, 'ban'), Z = T.zone({ id: 'vong', ...btZ(82, 14, 196, 138), r: 60, lab: 'Vòng dây', art: `${btTray(82, 14, 196, 138, 'rgba(255,255,255,.7)')}<rect x="92" y="72" width="176" height="24" rx="12" fill="none" stroke="#E5484D" stroke-width="5" stroke-dasharray="10 7"/>`, slots: n => Array.from({ length: n }, (_, i) => [180 + (i - (n - 1) / 2) * 15.5, 83]) });
      T.zone({ id: 'kh', ...btZ(10, 184, 340, 132), lab: 'Khay', art: btTray(10, 184, 340, 132), slots: n => Array.from({ length: n }, (_, i) => [180 + (i - (n - 1) / 2) * Math.min(34, 316 / n), 250]) });
      for (let i = 0; i < d.n; i++) { const it = T.item({ z: i < d.have ? 'vong' : 'kh', w: 14, h: 104, art: BTA.stick(100, 9), lab: 'Que tính' }); if (i < d.have) T.fix(it); }
      const k = () => T.in('vong').length; R.ask('bo10'); R.nx = () => ({ it: T.in('kh')[0], z: Z });
      T.onput = it => { T.fix(it); btSay(k()); if (k() < 10) return; T.lock = true; setTimeout(() => { T.in('vong').forEach(T.rm); T.draw(`<g class="btpop" style="transform-origin:180px 83px"><g transform="translate(180 83)">${BTA.bundle(116, 46)}</g></g>`, 1); T.in('kh').forEach(i => i.in.classList.add('btglow')); R.win(btEq(1, 'chục', 'và', d.u, 'đơn vị', 'là', d.n), [1, BTW.chuc, BTW.va, d.u, BTW.dv, BTW.la, d.n]); }, 700); }; return;
    }
    const T = R.stage(394, 'ban'), five = (cx, cy, cw, ch) => n => Array.from({ length: n }, (_, i) => { const r = Math.floor(i / 5), rows = Math.ceil(n / 5), c = Math.min(5, n - r * 5); return [cx + (i % 5 - (c - 1) / 2) * cw, cy + (r - (rows - 1) / 2) * ch]; });
    const col = (id, x, t, c) => T.zone({ id, ...btZ(x, 10, 164, 200), r: 20, lab: 'Cột ' + t, art: btTray(x, 10, 164, 200, '#fff') + `<path d="M${x} 30a20 20 0 0 1 20-20h124a20 20 0 0 1 20 20v10H${x}Z" fill="${c}"/>${btTxt(x + 82, 32, t, 18, '#fff')}`, slots: five(x + 82, 127, 31, 82), can: i => (i.ch ? 'ch' : 'dv') === id ? true : 'cotsai' });
    const A = col('ch', 10, 'chục', '#E5484D'), B = col('dv', 186, 'đơn vị', '#2D7FF9'), nt = Math.min(10, d.t + 2), nu = Math.min(10, d.u + 2);
    T.zone({ id: 'k1', ...btZ(10, 222, 340, 82), lab: 'Khay bó chục', art: btTray(10, 222, 340, 164), slots: n => Array.from({ length: n }, (_, i) => [180 + (i - (n - 1) / 2) * 33, 264]), can: i => i.ch ? true : '' });
    T.zone({ id: 'k2', ...btZ(10, 304, 340, 82), lab: 'Khay que lẻ', slots: n => Array.from({ length: n }, (_, i) => [180 + (i - (n - 1) / 2) * 33, 344]), can: i => !i.ch ? true : '' });
    for (let i = 0; i < nt; i++) T.item({ z: 'k1', ch: 1, w: 26, h: 74, art: BTA.bundle(72, 22), lab: 'Bó chục' }); for (let i = 0; i < nu; i++) T.item({ z: 'k2', w: 20, h: 74, art: BTA.stick(72, 9), lab: 'Que lẻ' });
    const c = z => T.in(z).length; R.ask('boxep', d.n);
    R.nx = () => c('ch') < d.t ? { it: T.in('k1')[0], z: A } : c('ch') > d.t ? { it: T.in('ch').pop(), z: T.z('k1') } : c('dv') < d.u ? { it: T.in('k2')[0], z: B } : c('dv') > d.u ? { it: T.in('dv').pop(), z: T.z('k2') } : { btn: '#btdone' };
    T.onput = (i, z) => { if (z === A) btSay(c('ch') * 10); else if (z === B) btSay(c('dv')); };
    R.done('Xong rồi', () => c('ch') !== d.t ? R.bad('chucsai') : c('dv') !== d.u ? R.bad('dvsai') : R.win(btEq(d.t, 'chục', 'và', d.u, 'đơn vị', 'là', d.n), [d.t, BTW.chuc, BTW.va, d.u, BTW.dv, BTW.la, d.n]));
  },
  why: () => ({ q: BTT.w_bo, o: btO('w_bo1', 'w_bo2'), x: BTT.w_box })
};

/* 11. Đặt tính theo cột, không nhớ */
BTX.cot = {
  ten: 'Đặt tính bằng que', ic: () => `${btTxt(6, -6, 32, 22)}${btTxt(12, 14, 5, 22)}${btTxt(-16, 5, '+', 20, '#F2603A')}<path d="M-20 19H22" stroke="#1B2350" stroke-width="3" stroke-linecap="round"/>`,
  gen: s => {
    let t1, u1, t2, u2;
    if (s.op === '+') do { t1 = rnd(1, 6); u1 = rnd(1, 6); t2 = s.one ? 0 : rnd(1, 3); u2 = rnd(1, 5); } while (t1 + t2 > 9 || u1 + u2 > 9 || t2 === u2 || (s.one && t1 === u1));
    else do { t1 = rnd(s.one ? 1 : 3, 7); u1 = rnd(3, 9); t2 = s.one ? 0 : rnd(1, 3); u2 = rnd(1, 5); } while (u2 >= u1 || (!s.one && t2 >= t1) || t2 === u2);
    const a = t1 * 10 + u1, b = t2 * 10 + u2, n = s.op === '+' ? a + b : a - b; return { op: s.op, a, b, n, t1, u1, t2, u2, t: Math.floor(n / 10), u: n % 10, dat: !!s.dat };
  },
  start(R, d) {
    const add = d.op === '+', T = R.stage(346, 'giay'), cX = [64, 180], dX = [280, 324], sum = add;
    const five = cx => (n, l) => { const ch = l && l[0] && l[0].ch; return Array.from({ length: n }, (_, i) => { const r = Math.floor(i / 5), c = Math.min(5, n - r * 5); return [cx + (i % 5 - (c - 1) / 2) * 22, 76 + r * 72 + (n <= 5 ? 32 : 0)]; }); };
    ['ch', 'dv'].forEach((id, k) => T.zone({ id, ...btZ(k * 116 + 7, 8, 112, 194), r: 16, lab: k ? 'Cột đơn vị' : 'Cột chục', art: `<rect x="${k * 116 + 7}" y="8" width="112" height="194" rx="16" fill="#fff"/><path d="M${k * 116 + 7} 24a16 16 0 0 1 16-16h80a16 16 0 0 1 16 16v10H${k * 116 + 7}Z" fill="${k ? '#2D7FF9' : '#E5484D'}"/>${btTxt(k * 116 + 63, 27, k ? 'đơn vị' : 'chục', 16, '#fff')}`, slots: five(k * 116 + 63), can: i => (i.ch ? 'ch' : 'dv') === id ? true : i.far ? '' : 'cotsai' }));
    T.draw(`<rect x="242" y="8" width="112" height="194" rx="16" fill="#fff"/>` + btTxt(dX[0], 62, d.t1, 34) + btTxt(dX[1], 62, d.u1, 34) + btTxt(254, 84, add ? '+' : '−', 28, '#F2603A') + '<path d="M254 122H346" stroke="#1B2350" stroke-width="3.5" stroke-linecap="round"/>');
    const two = () => T.draw((d.t2 ? btTxt(dX[0], 110, d.t2, 34) : '') + btTxt(dX[1], 110, d.u2, 34));
    const bl = (ch, z, c, lock) => { const it = T.item({ z, ch, w: ch ? 24 : 18, h: 66, art: ch ? BTA.bundle(64, 19) : BTA.stick(64, 7), lab: ch ? 'Bó chục' : 'Que lẻ', sc: 1 }); if (lock) T.fix(it); return it; };
    for (let i = 0; i < d.t1; i++) bl(1, 'ch', 0, add || d.dat); for (let i = 0; i < d.u1; i++) bl(0, 'dv', 0, add || d.dat);
    const tray = (h, off, s, art) => T.zone({ id: 'kh', ...btZ(8, 216, 344, 118), off, lab: 'Khay', art: art || btTray(8, 216, 344, 118), slots: s });
    const fin = () => R.win(btEq(d.a, add ? '+' : '−', d.b, '=', d.n), [d.a, add ? BTW.cong : BTW.tru, d.b, BTW.bang, d.n]);
    const holeAt = (id, x, y, v, bad) => T.zone({ id, ...btZ(x - 20, y - 24, 40, 48), r: 10, v, lab: 'Ô trống', art: `<rect x="${x - 19}" y="${y - 23}" width="38" height="46" rx="10" fill="#FFF3C4" stroke="#E59E00" stroke-width="2.6" stroke-dasharray="5 4"/>`, slots: () => [[x, y]], sc: .74, can: i => i.v === v ? true : bad });
    /* viết kết quả: đơn vị trước, chục sau */
    const res = () => {
      T.close(); T.rmz('kh'); tray(118, true, btGrid(8, 216, 344, 118, 4, 80, 62)); const nd = uniq([d.t, d.u]), ds = nd.concat(sample([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => !nd.includes(x) && Math.min(Math.abs(x - d.u), Math.abs(x - d.t)) < 4), 2)); if (d.t === d.u) ds.push(d.u);
      const hu = holeAt('rdv', dX[1], 154, d.u, 'dvsai'); shuffle(ds).forEach(v => T.item({ z: 'kh', v, w: 56, h: 56, art: BTA.card(v, 54, 54) })); T.lay(T.z('kh')); R.fdone = null; R.bar(R.bulb()); let h = hu;
      R.nx = () => ({ it: T.in('kh').find(i => i.v === h.v), z: h }); R.ask('cotdv');
      T.onput = it => { T.fix(it); h.off = true; if (h !== hu) return fin(); h = holeAt('rch', dX[0], 154, d.t, 'chucsai'); R.ask('cotch'); };
    };
    const extra = () => { T.close(); for (let i = 0; i < d.t2; i++) bl(1, 'ch', 0, 1); for (let i = 0; i < d.u2; i++) bl(0, 'dv', 0, 1); T.lay(T.z('ch')); T.lay(T.z('dv')); };
    const cross = () => { T.close(); [['ch', d.t2], ['dv', d.u2]].forEach(([z, k]) => T.in(z).slice(-k || 99).forEach(i => i.in.classList.add('btoff'))); };
    if (d.dat) {
      tray(118, true, btGrid(8, 216, 344, 118, 4, 100, 62)); const sai = 'datsai'; holeAt('p1', dX[0], 98, d.t2 || -1, sai); holeAt('p2', dX[1], 98, d.u2, sai);
      (d.t2 ? [d.t2, d.u2] : [d.u2]).forEach(v => T.item({ z: 'kh', v, w: 56, h: 56, art: BTA.card(v, 54, 54) })); R.ask('cotdat', d.b);
      R.nx = () => { const it = T.in('kh')[0]; return it && { it, z: T.z(it.v === d.u2 ? 'p2' : 'p1') }; };
      T.onput = it => { T.fix(it); if (T.in('kh').length) return; T.lock = true; setTimeout(() => { T.rmz('p1'); T.rmz('p2'); two(); add ? extra() : cross(); T.lock = false; res(); }, 600); }; return;
    }
    two();
    if (add) {
      tray(118, false, (n, l) => l.map((_, k) => [180 + (k - (n - 1) / 2) * 38, 275])); T.z('kh').can = () => '';
      shuffle(Array(d.t2).fill(1).concat(Array(d.u2).fill(0))).forEach(c => bl(c, 'kh'));
      R.ask('cotcong', [d.a, BTW.cong, d.b], `<b>${d.a} + ${d.b}</b>`); R.nx = () => { const it = T.in('kh')[0]; return it && { it, z: T.z(it.ch ? 'ch' : 'dv') }; };
      T.onput = it => { T.fix(it); if (!T.in('kh').length) { T.lock = true; setTimeout(() => { T.lock = false; res(); }, 500); } };
    } else {
      const K = tray(118, false, (n, l) => l.map((_, k) => [204 + (k - (n - 1) / 2) * 30, 280]), btTray(8, 216, 344, 118, '#FFE9D2') + btTxt(46, 281, 'Cất đi', 17, '#A85F17')); const c = ch => T.in('kh').filter(i => !!i.ch === ch).length;
      K.can = i => i.ch ? (c(true) < d.t2 ? true : 'catdu') : c(false) < d.u2 ? true : 'catdu'; T.z('ch').can = T.z('dv').can = () => '';
      R.ask('cottru', d.b, `<b>${d.a} − ${d.b}</b>`); R.nx = () => c(false) < d.u2 ? { it: T.in('dv').pop(), z: K } : { it: T.in('ch').pop(), z: K };
      T.onput = it => { T.fix(it); btSay(it.ch ? c(true) * 10 : c(false)); if (c(true) === d.t2 && c(false) === d.u2) { T.lock = true; setTimeout(() => { T.lock = false; res(); }, 900); } };
    }
  },
  why: () => ({ q: BTT.w_cot, o: btO('w_cot1', 'w_cot2') })
};

/* 12. Ếch nhảy trên tia số, nhảy đi rồi nhảy về */
BTX.ech = {
  ten: 'Ếch nhảy trên tia số', ic: () => `<path d="M-26 20H26" stroke="#27367A" stroke-width="3"/><path d="M-18 12Q0 -26 18 12" fill="none" stroke="#F2603A" stroke-width="2.6" stroke-dasharray="4 4"/><g transform="translate(-10 0)">${BTA.frog(30)}</g>`,
  gen: s => { let a, b; do { a = rnd(0, 10); b = rnd(s.lo, s.hi); } while (s.op === '-' ? a - b < 1 : a < 1 || a + b > 10); return { op: s.op, a, b, n: s.op === '-' ? a - b : a + b }; },
  start(R, d) {
    const T = R.stage(300, 'ho'), X = i => 22 + i * 31.6, Y = i => i % 2 ? 212 : 188;
    T.draw(`<rect x="0" y="120" width="360" height="180" fill="#9BD6FF"/><path d="M0 120q30 12 60 0t60 0t60 0t60 0t60 0t60 0V112H0Z" fill="#BFE8B4"/><path d="M${X(0)} ${Y(0) + 14}` + Array.from({ length: 10 }, (_, i) => `L${btN(X(i + 1))} ${Y(i + 1) + 14}`).join('') + `" fill="none" stroke="#7DBBE8" stroke-width="4"/>`);
    let at = d.a, from = d.a, to = d.n, sg = d.op === '-' ? -1 : 1, leg = 0;
    const arcs = T.draw('<g></g>').firstElementChild, pips = T.draw('<g></g>').firstElementChild;
    const arc = (a, b, c) => { let s = ''; const g = Math.sign(b - a); for (let i = a; i !== b; i += g) { const x1 = X(i), x2 = X(i + g), y = Math.min(Y(i), Y(i + g)) - 20; s += `<path d="M${btN(x1)} ${Y(i) - 18}Q${btN((x1 + x2) / 2)} ${y - 42} ${btN(x2)} ${Y(i + g) - 18}" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>`; } return s; };
    const show = p => { const k = Math.abs(p - from), c = leg ? '#13A15A' : '#F2603A'; arcs.innerHTML = (leg ? arc(d.a, d.n, '#F7B9A5') : '') + ((p - from) * sg > 0 ? arc(from, p, c) : ''); pips.innerHTML = Array.from({ length: d.b }, (_, i) => `<circle cx="${180 + (i - (d.b - 1) / 2) * 40}" cy="38" r="16" fill="${(p - from) * sg > i ? c : '#fff'}" stroke="${c}" stroke-width="3"/>${btTxt(180 + (i - (d.b - 1) / 2) * 40, 45, i + 1, 19, (p - from) * sg > i ? '#fff' : '#1B2350')}`).join(''); };
    for (let i = 0; i <= 10; i++) T.zone({ id: 's' + i, ...btZ(X(i) - 15.5, 130, 31, 128), r: 12, n: i, lab: 'Số ' + i, art: `<ellipse cx="${X(i)}" cy="${Y(i) + 20}" rx="15.5" ry="13" fill="#5BA862"/><ellipse cx="${X(i)}" cy="${Y(i) + 17}" rx="15.5" ry="13" fill="#8BD07E"/>${btTxt(X(i), Y(i) + 24, i, 19)}`, slots: () => [[X(i), Y(i) - 9]], can: () => { const k = (i - from) * sg; return k < 0 || (i - at) * sg < 0 && k < 0 ? (sg < 0 ? 'echsai' : 'echsai2') : k > d.b ? 'echqua' : true; } });
    const F = T.item({ z: 's' + d.a, w: 40, h: 44, art: BTA.frog(40), lab: 'Con ếch' }); show(at);
    T.ondrag = (i, x, y) => { const z = T.at([x, y]); if (z) show(z.n); };
    const drop = T.drop; T.drop = (it, z) => { const ok = drop(it, z); show(F.z.n); return ok; };
    R.nx = () => ({ it: F, z: T.z('s' + to) });
    T.onput = (i, z) => {
      at = z.n; show(at); const k = Math.abs(at - from); btSay(k); if (at !== to) return;
      if (!leg) { leg = 1; from = d.n; to = d.a; sg = -sg; T.lock = true; Sfx.ok(); setTimeout(() => { T.lock = false; show(at); R.ask(sg < 0 ? 'echvelui' : 'echvetoi', d.b); }, 900); return; }
      const e = d.op === '-' ? [[d.a, '−', d.b, d.n], [d.n, '+', d.b, d.a]] : [[d.a, '+', d.b, d.n], [d.n, '−', d.b, d.a]], w = { '+': BTW.cong, '−': BTW.tru };
      R.win(e.map(x => btEq(x[0], x[1], x[2], '=', x[3])).join('<br>'), e.flatMap((x, i) => [x[0], w[x[1]], x[2], BTW.bang, i ? x[3] : x[3] + '.']));
    };
    R.ask(sg < 0 ? 'echlui' : 'echtoi', d.b);
  },
  why: d => { const m = d.op === '-'; return { q: `${d.a} ${m ? '−' : '+'} ${d.b} = ${d.n}. Vậy ${d.n} ${m ? '+' : '−'} ${d.b} bằng mấy?`, s: [d.a, m ? BTW.tru : BTW.cong, d.b, BTW.bang, d.n + '.', BTT.w_vay, d.n, m ? BTW.cong : BTW.tru, d.b, BTT.w_maymay], o: btNumO(d.a, 0, 10) }; }
};

/* 13. Ghép hình phẳng vào tranh: mỗi mảnh [loại, tâm x, tâm y, rộng, cao, xoay] */
const BTG = [
  { t: 'ngôi nhà', p: [['tri', 170, 62, 150, 72], ['square', 170, 150, 100, 100], ['circle', 306, 46, 52, 52], ['rect', 170, 213, 176, 22]] },
  { t: 'con cá', p: [['circle', 188, 118, 112, 112], ['tri', 94, 118, 78, 70, 90], ['tri', 188, 38, 56, 42], ['circle', 304, 66, 34, 34]] },
  { t: 'cây kem', p: [['circle', 180, 60, 88, 88], ['tri', 180, 160, 86, 104, 180], ['rect', 300, 150, 30, 96], ['circle', 300, 78, 40, 40]] },
  { t: 'con thuyền', k: 2, p: [['tri', 128, 106, 100, 116], ['tri', 232, 122, 74, 84], ['rect', 180, 186, 216, 40], ['circle', 318, 42, 48, 48], ['square', 40, 48, 36, 36]] },
  { t: 'chiếc xe tải', k: 2, p: [['rect', 128, 110, 156, 92], ['square', 246, 124, 64, 64], ['circle', 98, 184, 46, 46], ['circle', 236, 184, 46, 46], ['circle', 316, 36, 40, 40]] },
  { t: 'cái cây', k: 2, p: [['tri', 150, 38, 74, 52], ['tri', 150, 94, 104, 56], ['tri', 150, 154, 136, 60], ['rect', 150, 206, 26, 42], ['circle', 296, 52, 52, 52]] },
  { t: 'tên lửa', k: 3, p: [['tri', 180, 34, 72, 52], ['rect', 180, 116, 72, 110], ['tri', 122, 146, 40, 50], ['tri', 238, 146, 40, 50], ['tri', 180, 200, 50, 52, 180], ['circle', 304, 52, 52, 52], ['circle', 50, 66, 30, 30]] },
  { t: 'bạn rô-bốt', k: 3, p: [['square', 180, 38, 58, 58], ['rect', 180, 114, 76, 90], ['rect', 120, 110, 22, 68], ['rect', 240, 110, 22, 68], ['square', 158, 184, 38, 38], ['square', 202, 184, 38, 38], ['circle', 316, 60, 44, 44]] },
  { t: 'ngôi nhà và cái cây', k: 3, p: [['tri', 82, 62, 78, 58], ['tri', 82, 124, 106, 62], ['rect', 82, 180, 26, 48], ['tri', 246, 72, 140, 62], ['square', 246, 152, 94, 94], ['circle', 330, 28, 40, 40], ['rect', 246, 210, 150, 20]] }
];
BTX.hinh = {
  ten: 'Ghép tranh bằng hình', ic: () => `<g transform="translate(0 9)">${btShape('square', 30, 30, '#FFB020')}</g><g transform="translate(0 -15)">${btShape('tri', 44, 20, '#F2603A')}</g>`,
  gen: s => { const g = pick(BTG.filter(x => (x.k || 1) === s.k)), cs = shuffle(btC); return { g, c: g.p.map((_, i) => cs[i % 7]) }; },
  start(R, d) {
    const T = R.stage(396, 'giay'), P = d.g.p, same = (a, b) => a[0] === b[0] && a[3] === b[3] && a[4] === b[4] && (a[5] || 0) === (b[5] || 0), sz = p => p[5] === 90 ? [p[4], p[3]] : [p[3], p[4]];
    T.draw('<rect x="6" y="4" width="348" height="228" rx="18" fill="#fff" opacity=".8"/>');
    P.forEach((p, i) => { const [w, h] = sz(p); T.zone({ id: 'h' + i, ...btZ(p[1] - w / 2, p[2] - h / 2, w, h), r: 6, v: i, lab: 'Chỗ ghép ' + (i + 1), art: `<g transform="translate(${p[1]} ${p[2]})" class="btghost">${btShape(p[0], p[3], p[4], 'none', p[5])}</g>`, slots: () => [[p[1], p[2]]], can: it => T.in('h' + i).length ? '' : same(P[it.v], p) ? true : P[it.v][0] === p[0] ? 'hinhco' : 'hinhsai' }); });
    const per = P.length > 5 ? 4 : 3; T.zone({ id: 'the', ...btZ(6, 240, 348, 150), off: true, sc: .55, art: btTray(6, 240, 348, 150), slots: btGrid(6, 240, 348, 150, per, 348 / per - 4, 72) });
    shuffle(P.map((_, i) => i)).forEach(i => { const [w, h] = sz(P[i]); T.item({ z: 'the', v: i, w, h, art: btShape(P[i][0], P[i][3], P[i][4], d.c[i], P[i][5]), lab: BTW[P[i][0]] }); });
    R.nx = () => { const it = T.in('the')[0]; return it && { it, z: T.zones.find(z => z.v != null && !T.in(z.id).length && same(P[z.v], P[it.v])) }; };
    T.onput = it => { T.fix(it); btSay(BTW[P[it.v][0]]); if (T.in('the').length) return; T.lock = true; const c = {}; P.forEach(p => { c[p[0]] = (c[p[0]] || 0) + 1; }); const l = ['square', 'rect', 'tri', 'circle'].filter(k => c[k]); setTimeout(() => R.win(`<small>Bé ghép được ${d.g.t}</small><br>` + l.map(k => `<b>${c[k]}</b><svg class="bteqs" viewBox="-20 -20 40 40" role="img" aria-label="${BTW[k]}">${btShape(k, k === 'rect' ? 36 : 28, k === 'rect' ? 20 : 28, '#2D7FF9')}</svg>`).join(''), [BTT.hinhket].concat(l.flatMap(k => [c[k], BTW[k]]))), 700); };
    R.ask('hinh');
  },
  why: d => { const c = {}; d.g.p.forEach(p => { c[p[0]] = (c[p[0]] || 0) + 1; }); const k = Object.keys(c).sort((a, b) => c[b] - c[a])[0]; const cs = d.c; return { q: BTT.w_hinh, s: [BTT.w_hinh, BTW[k]], pic: `<svg class="btmini" viewBox="0 0 360 234" aria-hidden="true">${d.g.p.map((p, i) => `<g transform="translate(${p[1]} ${p[2]})">${btShape(p[0], p[3], p[4], cs[i], p[5])}</g>`).join('')}</svg><em>${BTW[k]}</em>`, o: btNumO(c[k], 1, 8) }; }
};

/* 14. Phân loại hình phẳng, hình khối */
const btSolid = (k, c, w) => k === 'milk' || k === 'juice' ? '' : `<g transform="scale(${w / 100}) translate(-46 -54)">${solidSVG(k, c)}</g>`;
const BTK = {
  cube: [c => btSolid('cube', c, 78), () => `<g transform="scale(.78) translate(-50 -51)">${solidSVG('cube', '#FFFFFF')}<circle cx="41" cy="59" r="5.5" fill="#E5484D"/><circle cx="51" cy="28" r="3" fill="#27367A"/><circle cx="60" cy="32" r="3" fill="#27367A"/><circle cx="68" cy="42" r="3" fill="#27367A"/><circle cx="71" cy="52" r="3" fill="#27367A"/><circle cx="74" cy="62" r="3" fill="#27367A"/></g>`],
  cuboid: [c => btSolid('cuboid', c, 82), () => `<g transform="scale(.82) translate(-46 -54)">${solidSVG('cuboid', '#C8643C')}<path d="M6 63H68" stroke="rgba(255,255,255,.55)" stroke-width="2"/></g>`],
  khac: [c => btSolid('sphere', c, 76), c => `<g transform="scale(.74) translate(-50 -51)">${solidSVG('cylinder', c)}</g>`]
};
BTX.loai = {
  ten: 'Phân loại vào giỏ', ic: () => `<g transform="translate(-15 -8)">${btShape('circle', 20, 20, '#F2603A')}</g><g transform="translate(13 -9)">${btShape('square', 19, 19, '#2D7FF9')}</g><rect x="-27" y="8" width="24" height="16" rx="4" fill="#E3A765"/><rect x="3" y="8" width="24" height="16" rx="4" fill="#E3A765"/>`,
  gen: s => { const ks = s.ks, n = s.n; const kk = shuffle(ks), l = Array.from({ length: n }, (_, i) => i < 2 * ks.length || Math.random() < .5 ? kk[i % ks.length] : pick(ks)); return { ks, khoi: !!s.khoi, l: shuffle(l).map((k, i) => ({ k, c: btC[(i * 3 + rnd(0, 6)) % 7], z: pick([.8, 1, 1]), r: k === 'circle' ? 0 : s.nghieng ? pick([0, 15, -15, 45]) : 0, o: s.vat && Math.random() < .6 ? rnd(0, 9) : -1 })) }; },
  start(R, d) {
    const T = R.stage(388, d.khoi ? 'phong' : 'ban'), m = d.ks.length, w = 348 / m - 6;
    const lb = k => d.khoi ? (k === 'khac' ? `<g transform="translate(-13 0) scale(.42)">${BTK.khac[0]('#B9C7DD')}</g><g transform="translate(14 0) scale(.42)">${BTK.khac[1]('#B9C7DD')}</g>` : `<g transform="scale(.5)">${BTK[k][0]('#B9C7DD')}</g>`) : btShape(k, k === 'rect' ? 36 : 26, k === 'rect' ? 18 : 26, '#FFFFFF');
    const nm = { square: ['vuông'], rect: ['chữ nhật'], tri: ['tam giác'], circle: ['tròn'], cube: ['lập phương'], cuboid: ['hộp chữ nhật'], khac: ['khối khác'] };
    d.ks.forEach((k, i) => { const x = 9 + i * (w + 6), cx = x + w / 2; T.zone({ id: k, ...btZ(x, 206, w, 174), r: 16, sc: m > 3 ? .42 : .5, lab: 'Giỏ ' + BTW[k], art: `<rect x="${x}" y="210" width="${w}" height="172" rx="16" fill="#B9783F"/><rect x="${x}" y="206" width="${w}" height="172" rx="16" fill="#E3A765"/><rect x="${x + 6}" y="212" width="${w - 12}" height="98" rx="11" fill="#FFF6E6"/><g transform="translate(${cx} 334)">${lb(k)}</g>${btTxt(cx, 368, nm[k], m > 3 ? 13.5 : 15.5, '#5B3413')}`, slots: btGrid(x + 6, 212, w - 12, 98, m > 3 ? 2 : m > 2 ? 3 : 4, m > 3 ? 34 : 35, 30), can: it => it.k === k ? true : 'l' + it.k }); });
    T.zone({ id: 'the', ...btZ(6, 8, 348, 188), off: true, art: btTray(6, 8, 348, 188), slots: btGrid(6, 8, 348, 188, 4, 84, 88) });
    d.l.forEach(x => { let a; if (d.khoi) a = BTK[x.k][x.o >= 0 || x.k === 'khac' ? (x.o < 0 ? x.c.charCodeAt(2) % 2 : x.o % 2) : 0](x.c); else if (x.o >= 0) a = `<g transform="rotate(${x.r === 45 ? 15 : x.r})">${BTO[x.k][x.o % BTO[x.k].length](56)}</g>`; else a = btShape(x.k, (x.k === 'rect' ? 74 : x.k === 'square' ? 52 : 60) * x.z, (x.k === 'rect' ? 38 : x.k === 'tri' ? 54 : x.k === 'square' ? 52 : 60) * x.z, x.c, x.r); T.item({ z: 'the', k: x.k, w: 70, h: 66, art: a, lab: BTW[x.k] }); });
    R.nx = () => { const it = T.in('the')[0]; return it && { it, z: T.z(it.k) }; };
    T.onput = it => { T.fix(it); btSay(BTW[it.k]); if (T.in('the').length) return; T.lock = true; const l = d.ks.map(k => [k, d.l.filter(x => x.k === k).length]); setTimeout(() => R.win(l.map(([k, n]) => `<span class="btp"><b>${n}</b><small>${nm[k]}</small></span>`).join(''), l.flatMap(([k, n]) => [n, BTW[k]])), 700); };
    R.ask(d.khoi ? 'loaik' : 'loai');
  },
  why: d => d.khoi ? { q: BTT.w_xx, o: btO('w_xx1', 'w_xx2') } : { q: BTT.w_xoay, o: btO('w_xoay1', 'w_xoay2'), x: BTT.w_xoayx, pic: `<svg class="btmini s" viewBox="-60 -30 120 60" aria-hidden="true"><g transform="translate(-30 0)">${btShape('square', 36, 36, '#2D7FF9')}</g><g transform="translate(30 0)">${btShape('square', 36, 36, '#2D7FF9', 30)}</g></svg>` }
};

/* 15. Đặt đồ vật, xếp khối đúng vị trí */
BTX.vitri = {
  ten: 'Đặt đúng chỗ', ic: () => `<g transform="translate(0 10) scale(.3)">${BTA.table()}</g><g transform="translate(0 -17)">${btPic('teddy', 24)}</g>`,
  gen: s => ({ st: shuffle(s.st).slice(0, s.n || 9), it: sample(['teddy', 'ball', 'cat', 'duck', 'book', 'hat'], 3) }),
  start(R, d) {
    const hop = d.st.some(s => /vtruoc|vsau|vgiua/.test(s)), T = R.stage(372, hop ? 'san' : 'phong'); let i = 0;
    const Z = hop ? { vsau: [40, 66, 110, 84, 95, 118], vtruoc: [40, 196, 110, 74, 95, 238], vgiua: [212, 160, 82, 100, 253, 216] } : { vtren: [104, 46, 152, 86, 180, 101], vduoi: [122, 156, 116, 88, 180, 206], vtrai: [6, 130, 86, 118, 49, 206], vphai: [268, 130, 86, 118, 311, 206] };
    if (hop) T.draw(`<g transform="translate(188 262)">${`<g transform="scale(1.08)">${TA.A.tree()}</g>`}</g><g transform="translate(318 262)"><g transform="scale(1.08)">${TA.A.tree()}</g></g>`); else T.draw(`<g transform="translate(180 196) scale(1.06)">${BTA.table()}</g>`);
    const hint = k => ({ vtren: 'vcao', vduoi: 'vcao', vtrai: 'vtay', vphai: 'vtay', vtruoc: 'vche', vsau: 'vche', vgiua: 'vgiuasai' })[k];
    Object.keys(Z).forEach(k => { const z = Z[k]; T.zone({ id: k, ...btZ(z[0], z[1], z[2], z[3]), r: 20, lab: 'Một chỗ trong tranh', slots: () => [[z[4], z[5]]], can: () => k === d.st[i] ? true : hint(d.st[i]) }); });
    /* cái hộp phải nằm trên món đồ đặt phía sau và nằm dưới món đồ đặt phía trước */
    let box = null; if (hop) { const m = T.svg.querySelector('.btm'); m.insertAdjacentHTML('beforeend', `<g pointer-events="none" transform="translate(95 210) scale(1.35)">${TA.A.box()}</g>`); box = m.lastElementChild; }
    T.zone({ id: 'the', ...btZ(120, 284, 120, 80), off: true, art: btTray(120, 284, 120, 80), slots: () => [[180, 324]] });
    const next = () => { const it = T.item({ z: 'the', w: 62, h: 62, art: btPic(d.it[i % 3], 60), lab: 'Món đồ' }); T.lay(T.z('the')); it.in.classList.add('snap'); R.ask(d.st[i]); };
    R.nx = () => ({ it: T.in('the')[0], z: T.z(d.st[i]) });
    T.onput = (it, z) => { T.fix(it); z.off = true; if (z.id === 'vsau' && box) box.parentNode.insertBefore(it.el, box); i++; Sfx.ok(); if (i < d.st.length) return setTimeout(next, 700); T.lock = true; const nm = { vtren: 'trên bàn', vduoi: 'dưới gầm bàn', vtrai: 'bên trái cái bàn', vphai: 'bên phải cái bàn', vtruoc: 'phía trước cái hộp', vsau: 'phía sau cái hộp', vgiua: 'giữa hai cái cây' }; setTimeout(() => R.win(`<span class="btdy">${d.st.map(k => `<b>${nm[k]}</b>`).join('')}</span>`, [BTT.vtket]), 700); };
    next();
  },
  why: () => ({ q: BTT.w_che, o: btO('w_che1', 'w_che2') })
};
BTX.xepkhoi = {
  ten: 'Xếp khối theo lời', ic: () => `<g transform="translate(0 12) scale(.5)">${BTK.cuboid[0]('#2D7FF9')}</g><g transform="translate(-3 -13) scale(.38)">${BTK.cube[0]('#F2603A')}</g>`,
  gen: s => { const ps = sample(['tren', 'trai', 'phai'], s.n); let ks; do ks = ps.map(() => pick(['cube', 'cuboid'])); while (s.n > 2 && uniq(ks).length < 2); return { st: ps.map((p, i) => [ks[i], p]) }; },
  start(R, d) {
    const T = R.stage(372, 'phong'); let i = 0; const Z = { tren: [112, 62, 136, 92, 180, 127], trai: [4, 118, 98, 112, 54, 176], phai: [258, 118, 98, 112, 306, 176] };
    T.draw(`<rect y="168" width="360" height="204" fill="#EBC79C"/><rect y="168" width="360" height="7" fill="#fff"/><g transform="translate(180 164) scale(1.66)">${BTK.cuboid[0]('#2D7FF9')}</g>`);
    Object.keys(Z).forEach(k => { const z = Z[k]; T.zone({ id: k, ...btZ(...z.slice(0, 4)), lab: 'Một chỗ cạnh khối xanh', slots: () => [[z[4], z[5]]], can: it => it.k !== d.st[i][0] ? (it.k === 'cube' || d.st[i][0] === 'cube' ? 'ksai' : 'kvt') : k !== d.st[i][1] ? 'kvt' : true }); });
    T.zone({ id: 'the', ...btZ(8, 252, 344, 110), off: true, sc: .74, art: btTray(8, 252, 344, 110), slots: btGrid(8, 252, 344, 110, 6, 56, 60) });
    const cs = ['#F2603A', '#13A15A', '#8B47EA', '#FFB020', '#E8436B', '#14B8C4'];
    shuffle(['cube', 'cube', 'cube', 'cuboid', 'cuboid', 'cuboid']).forEach((k, j) => T.item({ z: 'the', k, w: 72, h: 66, art: BTK[k][0](cs[j]), lab: BTW[k] }));
    const ask = () => { T.lock = false; R.ask('k' + d.st[i][0] + d.st[i][1]); }; R.nx = () => ({ it: T.in('the').find(x => x.k === d.st[i][0]), z: T.z(d.st[i][1]) });
    T.onput = (it, z) => { T.fix(it); z.off = true; i++; Sfx.ok(); T.lock = true; if (i < d.st.length) return setTimeout(ask, 700); const nm = { tren: 'ở trên', trai: 'bên trái', phai: 'bên phải' }; setTimeout(() => R.win(`<span class="btdy">${d.st.map(([k, p]) => `<b>${BTW[k]}<small>${nm[p]}</small></b>`).join('')}</span>`, [BTT.vtket]), 700); }; ask();
  },
  why: () => ({ q: BTT.w_xep, o: btO('w_xep1', 'w_xep2') })
};

/* 16. Đo độ dài */
BTX.dai = {
  ten: 'Xếp ruy băng ngắn, dài', ic: () => [30, 42, 54].map((w, i) => `<g transform="translate(${-28 + w / 2} ${-16 + i * 16}) scale(1 .6)">${BTA.ribbon(w, btC[i])}</g>`).join(''),
  gen: s => { let l; do l = Array.from({ length: s.n }, () => rnd(4, 15) * 20); while (l.slice().sort((a, b) => a - b).some((x, i, a) => i && x - a[i - 1] < s.g)); const c = shuffle(btC); return { l: l.sort((a, b) => a - b).map((w, i) => ({ w, c: c[i] })) }; },
  start(R, d) {
    const n = d.l.length, T = R.stage(48 + n * 98, 'ban'), Y = i => 36 + i * 46;
    T.draw(`<rect x="8" y="8" width="344" height="${n * 46 + 10}" rx="16" fill="#fff" opacity=".85"/><path d="M26 8V${n * 46 + 18}" stroke="#E5484D" stroke-width="4"/>`);
    d.l.forEach((x, i) => T.zone({ id: 'r' + i, ...btZ(26, Y(i) - 21, 322, 42), r: 10, lab: 'Hàng ' + (i + 1), art: `<rect x="30" y="${Y(i) - 17}" width="314" height="34" rx="8" fill="#FFF3C4" stroke="#E5C46A" stroke-width="2" stroke-dasharray="6 5"/>`, slots: (m, l) => l.map(it => [27 + it.w / 2, Y(i)]), can: it => T.in('r' + i).length ? '' : it.v === i ? true : 'daisai' }));
    const y0 = n * 46 + 30, o = shuffle(d.l.map((_, i) => i)); T.zone({ id: 'the', ...btZ(6, y0, 348, n * 48 + 10), off: true, art: btTray(6, y0, 348, n * 48 + 8), slots: (m, l) => l.map(it => [it.x0, it.y0]) });
    o.forEach((v, k) => { const w = d.l[v].w; T.item({ z: 'the', v, w, h: 26, x0: rnd(14 + w / 2, 346 - w / 2), y0: y0 + 28 + k * 48, art: BTA.ribbon(w, d.l[v].c), lab: 'Dải ruy băng' }); });
    R.nx = () => { const it = T.in('the')[0]; return it && { it, z: T.z('r' + it.v) }; }; T.onput = it => { T.fix(it); if (!T.in('the').length) { T.lock = true; setTimeout(() => R.win(`<svg class="btmini" viewBox="0 0 320 ${n * 28}" aria-hidden="true">${d.l.map((x, i) => `<g transform="translate(${x.w / 2 + 6} ${14 + i * 28}) scale(1 .8)">${BTA.ribbon(x.w, x.c)}</g>`).join('')}</svg>`, [BTT.daiket]), 600); } }; R.ask('dai');
  },
  why: () => ({ q: BTT.w_dai, o: btO('w_dai1', 'w_dai2') })
};
const BTM = { kep: { u: 50, h: 30, a: 'clip', w: 'kep', q: 'dokep', o: 'Cây bút' }, que: { u: 84, h: 30, a: 'quetinh', w: 'que', q: 'doque', o: 'Cây bút' }, gang: { u: 100, h: 66, a: 'span', w: 'gang', q: 'dogang', o: 'Cây gậy' } };
BTX.do = {
  ten: 'Đo bằng kẹp giấy, gang tay', ic: () => `<g transform="translate(0 -9) scale(.9)">${BTA.pencil(56, '#F2603A')}</g><g transform="translate(-13 14) scale(.52)">${BTA.clip(50)}</g><g transform="translate(13 14) scale(.52)">${BTA.clip(50)}</g>`,
  gen: s => ({ m: s.m, n: rnd(s.lo, s.hi), doan: !!s.doan, c: pick(btC) }),
  start(R, d) {
    const M = BTM[d.m], L = d.n * M.u, x0 = 180 - L / 2, T = R.stage(d.doan ? 380 : 380, 'ban'), y = 118;
    T.draw(`<rect x="6" y="8" width="348" height="154" rx="18" fill="#fff" opacity=".82"/><g transform="translate(180 54) scale(1 1.3)">${BTA[d.m === 'gang' ? 'rod' : 'pencil'](L, d.c)}</g><path d="M${x0} 34V152M${x0 + L} 34V152" stroke="#E5484D" stroke-width="2.6" stroke-dasharray="5 4"/>`);
    const go = () => {
      const Z = T.zone({ id: 'do', ...btZ(Math.max(2, x0 - 4), 84, Math.min(356, L + 8), 72), r: 12, lab: 'Đường đo', art: `<path d="M${x0} ${y + 24}H${x0 + L}" stroke="#CFDDF5" stroke-width="4"/>`, slots: k => Array.from({ length: k }, (_, i) => [x0 + M.u * (i + .5), y]) });
      T.zone({ id: 'kh', ...btZ(8, 182, 344, 130), lab: 'Khay', art: btTray(8, 182, 344, 130), sc: d.m === 'gang' ? .78 : 1, slots: btGrid(8, 182, 344, 130, d.m === 'kep' ? 5 : d.m === 'gang' ? 4 : 3, d.m === 'gang' ? 84 : M.u + 16, 44) });
      for (let i = 0; i < d.n + (d.m === 'gang' ? 1 : 2); i++) T.item({ z: 'kh', w: M.u, h: Math.max(M.h, 34), art: BTA[M.a](M.u), lab: BTW[M.w] }); T.lay(T.z('kh'));
      R.fdone = null; R.bar(R.bulb()); R.ask(M.q); R.nx = () => ({ it: T.in('kh')[0], z: Z, to: [x0 + M.u * (T.in('do').length + .5), y] });
      T.onput = it => { T.fix(it); const k = T.in('do').length; btSay(k); if (k < d.n) return; T.rmz('kh'); R.cards({ y: 218, toks: ['?'], ans: d.n, opts: btOpts(d.n, 1, 9), bad: 'demlai', ok: () => R.win(`${d.g ? `<small>Bé đoán ${d.g}${d.g === d.n ? ', đúng rồi' : ''}</small><br>` : ''}<small>${M.o} dài</small><b>${d.n}</b><small>${BTW[M.w]}</small>`, (d.g ? [d.g === d.n ? BTT.doandung : BTT.doangan] : []).concat([BTW.dai, d.n, BTW[M.w]])) }); T.draw(btTxt(180 + 86, 230, BTW[M.w], 19, '#55607A')); R.ask('dohoi'); };
    };
    if (!d.doan) return go();
    const g = T.draw(`<g transform="translate(180 240)">${btTray(-100, -40, 200, 80, '#fff')}<g transform="translate(0 0)">${BTA[M.a](M.u)}</g></g>`); T.zone({ id: 'kh0', ...btZ(0, 0, 1, 1), off: true }); T.lock = true;
    R.ask('doan', BTW[M.w]); const o = btOpts(d.n, 1, 9, 3).sort((a, b) => a - b).map(v => ({ h: `<span class="n">${v}</span>`, v, ok: v === d.n }));
    R.choose(o, '', x => { d.g = x.v; g.remove(); T.lock = false; Sfx.tap(); go(); }); R.opts.free = true; R.nx = () => ({ btn: `#btbar [data-i="${o.findIndex(x => x.ok)}"]` });
  },
  why: () => ({ q: BTT.w_ho, o: btO('w_ho1', 'w_ho2'), x: BTT.w_hox })
};
BTX.thuoc = {
  ten: 'Đo bằng thước', ic: () => `<g transform="translate(-4 -10) scale(.8)">${BTA.pencil(56, '#13A15A')}</g><rect x="-28" y="3" width="56" height="18" rx="4" fill="#FFE7A3" stroke="#D9A93A" stroke-width="2"/><path d="M-20 3v8M-10 3v5M0 3v8M10 3v5M20 3v8" stroke="#5B4300" stroke-width="2"/>`,
  gen: s => { const a = rnd(s.lo, s.hi); let b = 0; if (s.hai) do b = rnd(s.lo, s.hi); while (Math.abs(a - b) < 1); const c = sample(btC, 2); return { a, b, c }; },
  start(R, d) {
    const u = 30, x0 = 28, T = R.stage(386, 'ban'), y = 88; let leg = 0;
    let r = `<rect x="6" y="112" width="348" height="58" rx="8" fill="#FFE7A3" stroke="#D9A93A" stroke-width="2.4"/>`; for (let i = 0; i <= 10; i++) r += `<path d="M${x0 + i * u} 112v20" stroke="#5B4300" stroke-width="2.6"/>${btTxt(x0 + i * u, 155, i, 18, '#5B4300')}` + (i < 10 ? `<path d="M${x0 + (i + .5) * u} 112v11" stroke="#5B4300" stroke-width="1.6"/>` : ''); T.draw(r + btTxt(342, 165, 'cm', 11, '#5B4300'));
    const go = () => {
      const L = leg ? d.b : d.a, c = d.c[leg]; let pen;
      const Z = T.zone({ id: 'tr', ...btZ(2, 58, 356, 58), r: 12, lab: 'Trên thước', slots: () => [[x0 + L * u / 2, y]], can: () => Math.abs(pen.x - L * u / 2 - x0) < 24 || pen.tap ? true : 'thuocsai' });
      T.zone({ id: 'kh', ...btZ(8, 192, 344, 96), off: true, art: btTray(8, 192, 344, 96), slots: () => [[clamp(350 - L * u / 2 - 14, 60, 300), 240]] });
      pen = T.item({ z: 'kh', w: L * u, h: 34, art: BTA.pencil(L * u, c), lab: 'Bút chì' }); T.lay(T.z('kh')); R.ask('thuoc'); R.nx = () => ({ it: pen, z: Z, to: [x0 + L * u / 2, y] });
      const dr = T.drop; T.drop = (it, z) => { pen.tap = Math.abs(it.x - (T.z('kh') ? T.z('kh').slots()[0][0] : -99)) < 1; return dr(it, z); };
      T.onput = () => { T.rmz('kh'); T.drop = dr; T.draw(`<path class="btmk" d="M${x0} 60V130M${x0 + L * u} 60V130" stroke="#E5484D" stroke-width="2.6" stroke-dasharray="5 4"/>`); R.cards({ y: 222, toks: ['?'], ans: L, opts: btOpts(L, 1, 10), bad: 'thuocdoc', ok: () => { if (!d.b) return R.win(`<small>Bút dài</small><b>${L}</b><small>cm</small>`, [BTW.dai, L, BTW.cm]); if (!leg) { leg = 1; T.lock = true; btSay([L, BTW.cm]); return setTimeout(() => { T.items.slice().forEach(T.rm); T.zones.slice().forEach(z => T.rmz(z.id)); T.back.querySelectorAll('g').forEach((g, i) => { if (i) g.remove(); }); T.draw(`<g transform="translate(${20 + d.a * 7} 28) scale(.46)">${BTA.pencil(d.a * u, d.c[0])}</g>${btTxt(56 + d.a * 14, 34, d.a + ' cm', 18)}`); T.lock = false; go(); }, 1300); } two(); } }); T.draw(btTxt(236, 233, 'cm', 20, '#55607A')); R.ask('thuochoi'); };
    };
    const two = () => { T.lock = true; const p = (L, c, ok) => ({ h: `<svg class="pn" viewBox="-60 -16 120 32" aria-hidden="true"><g transform="scale(.9)">${BTA.pencil(L * 12, c)}</g></svg><span>${L} cm</span>`, ok, wide: 1 }), o = [p(d.a, d.c[0], d.a > d.b), p(d.b, d.c[1], d.b > d.a)], hi = Math.max(d.a, d.b), lo = Math.min(d.a, d.b); R.nx = () => ({ btn: `#btbar [data-i="${o.findIndex(x => x.ok)}"]` }); R.choose(o, 'thuocsssai', () => R.win(btEq(hi, 'cm', '&gt;', lo, 'cm'), [hi, BTW.lon, lo])); R.ask('thuocss'); };
    go();
  },
  why: () => ({ q: BTT.w_vach, o: btO('w_vach1', 'w_vach2') })
};

/* 17. Quay kim đồng hồ, giờ đúng */
const BTH = [[6, 'sun', 'Thức dậy'], [7, 'bread', 'Ăn sáng'], [8, 'bag', 'Vào lớp'], [11, 'watermelon', 'Ăn trưa'], [4, 'ben', 'Tan học'], [5, 'ball', 'Chơi bóng'], [9, 'bed', 'Đi ngủ']];
BTX.dongho = {
  ten: 'Quay kim đồng hồ', ic: () => `<g transform="scale(.3) translate(-100 -100)">${clockSVG(3, 0, 200)}</g>`,
  gen: s => { if (s.sau) { const h = rnd(1, 11); return { h: h + 1, from: h, hai: 0, sau: 1 }; } if (s.hai) { const v = pick(BTH); return { h: v[0], v, hai: 1, from: (v[0] + 3) % 12 || 12, m: pick([4, 6, 8]) }; } const h = rnd(1, 12); return { h, from: (h + rnd(3, 8)) % 12 || 12 }; },
  start(R, d) {
    const T = R.stage(350, 'phong'), C = [180, 176], r = 162; let h = d.from, m = d.hai ? d.m : 0, on = 0, ang = null, moved = false;
    const face = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<circle cx="${btN(C[0] + 146 * Math.sin(a))}" cy="${btN(C[1] - 146 * Math.cos(a))}" r="4" fill="#7F92B5"/>` + btTxt(C[0] + 120 * Math.sin(a), C[1] - 120 * Math.cos(a) + 11, i + 1, 31); }).join('');
    T.draw(`<circle cx="180" cy="181" r="${r}" fill="rgba(40,60,110,.2)"/><circle cx="180" cy="176" r="${r}" fill="#27367A"/><circle cx="180" cy="176" r="${r - 10}" fill="#FFFDF6"/>${face}`);
    const g = T.draw('', 1); T.zone({ id: 'x', ...btZ(0, 0, 1, 1), off: true });
    const hand = (deg, len, w, c, sel) => `<g transform="rotate(${deg} 180 176)">${sel ? `<path d="M180 188V${176 - len}" stroke="#FFD34D" stroke-width="${w + 12}" stroke-linecap="round"/>` : ''}<path d="M180 190V${176 - len + 12}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M180 ${176 - len - 6}l${w} 20h${-2 * w}Z" fill="${c}"/></g>`;
    const dr = () => { const H = on === 0 && ang != null ? ang : (h % 12) * 30, M = on === 1 && ang != null ? ang : m * 30; g.innerHTML = hand(M, 104, 8, '#F2603A', d.hai && on === 1) + hand(H, 66, 13, '#27367A', on === 0) + '<circle cx="180" cy="176" r="12" fill="#27367A"/><circle cx="180" cy="176" r="5" fill="#FFD34D"/>'; }; dr();
    const deg = p => (Math.atan2(p[0] - 180, 176 - p[1]) * 180 / Math.PI + 360) % 360, df = (a, b) => Math.abs((a - b + 540) % 360 - 180);
    const bar = () => { R.done('Xong rồi', chk); if (d.hai) $('#btbar').insertAdjacentHTML('afterbegin', `<div class="bthands">${['Kim ngắn', 'Kim dài'].map((t, i) => `<button class="${on === i ? 'on' : ''}" data-act="btkim" data-i="${i}">${t}</button>`).join('')}</div>`); };
    R.kim = i => { on = i; dr(); bar(); };
    const set = a => { const k = Math.round(a / 30) % 12; if (on === 0) h = k || 12; else m = k; };
    T.custom = {
      down(p) { const q = Math.hypot(p[0] - 180, p[1] - 176); if (q > 172) return false; if (d.hai && q > 20) { const a = deg(p), dh = df(a, h % 12 * 30), dm = df(a, m * 30); const n = Math.min(dh, dm) < 22 ? (dh <= dm && q < 90 ? 0 : dm < 22 ? 1 : 0) : on; if (n !== on) { on = n; bar(); } } moved = false; btVib(8); this.p = p; return true; },
      move(p) { if (!moved && Math.hypot(p[0] - this.p[0], p[1] - this.p[1]) < 6) return; moved = true; const o = on ? m : h; ang = deg(p); set(ang); if (o !== (on ? m : h)) { btVib(6); Sfx.tap(); } dr(); },
      up(p) { if (!moved) set(deg(p)); ang = null; dr(); btVib(12); if (on === 0) btSay([h, BTW.gio]); }
    };
    T.svg.setAttribute('tabindex', 0); T.svg.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: 11, ArrowDown: 11 }[e.key]; if (!k || T.lock) return; e.preventDefault(); if (on) m = (m + k) % 12; else h = (h + k - 1) % 12 + 1; dr(); });
    const at = (k, len) => { const a = k * Math.PI / 6; return [180 + len * Math.sin(a), 176 - len * Math.cos(a)]; };
    R.nx = () => h !== d.h ? { xy: [at(h, 50), at(d.h, 50)], kim: 0 } : m ? { xy: [at(m, 100), at(0, 100)], kim: 1 } : { btn: '#btdone' };
    const chk = () => { if (h === d.h && m === 0) return R.win(`<b>${d.h}</b><i>giờ</i>`, [d.h, BTW.gio]); R.bad(m === d.h % 12 && h === 12 && d.h !== 12 ? 'dhdoi' : m ? 'dhdai' : 'dhngan'); };
    R.ask(d.sau ? 'dhsau' : d.hai ? 'dhhai' : 'dhquay', d.sau ? null : [d.h, BTW.gio], d.sau ? null : `<b>${d.h} giờ</b>${d.v ? `<svg class="btthu" viewBox="-22 -22 44 44" aria-hidden="true">${btPic(d.v[1], 40)}</svg><em>${d.v[2]}</em>` : ''}`); bar();
  },
  why: () => ({ q: BTT.w_kim, o: [6, 12, 1].map(v => ({ t: String(v), ok: v === 12 })) })
};
ACT.btkim = el => { if (BTR && BTR.kim && !BTR.T.lock) { Sfx.tap(); BTR.kim(+el.dataset.i); } };

/* 18. Cửa hàng nhỏ */
BTX.cho = {
  ten: 'Cửa hàng nhỏ', ic: () => `<path d="M-26 -12L-20 -26H20L26 -12Z" fill="#E5484D"/><path d="M-14 -26h9l-2 14h-10ZM6 -26h9l3 14h-10Z" fill="#fff"/><rect x="-22" y="-12" width="44" height="36" fill="#FFF3D6"/><g transform="translate(-8 8) scale(.8)">${BTA.coin(11)}</g><g transform="translate(9 11) scale(.7)">${BTA.coin(11)}</g>`,
  gen: s => {
    let a, b; const k = sample(['teddy', 'ball', 'book', 'hat', 'car', 'cake', 'robot', 'balloon'], 2);
    if (s.two) { if (s.con) do { a = rnd(2, 5) * 10 + rnd(2, 6); b = rnd(1, 4) * 10 + rnd(1, 5); } while (a % 10 <= b % 10 || Math.floor(a / 10) <= Math.floor(b / 10) || Math.floor(b / 10) + b % 10 > 7); else do { a = rnd(1, 3) * 10 + rnd(1, 4); b = rnd(1, 3) * 10 + rnd(1, 4); } while (a % 10 + b % 10 > 6 || Math.floor(a / 10) + Math.floor(b / 10) + a % 10 + b % 10 > 9); }
    else if (s.con) { a = rnd(6, 10); b = rnd(2, Math.min(5, a - 1)); } else do { a = rnd(1, 6); b = rnd(1, 6); } while (a + b > s.hi || a + b < s.lo);
    return { a, b, k, two: !!s.two, con: !!s.con, five: !!s.five, n: s.con ? a - b : a + b, pay: s.con ? b : a + b };
  },
  start(R, d) {
    const T = R.stage(398, 'dem'), pr = (x, k, v) => `<rect x="${x - 62}" y="30" width="124" height="96" rx="14" fill="#fff"/><g transform="translate(${x} 68)">${btPic(k, 66)}</g><rect x="${x - 40}" y="103" width="80" height="32" rx="10" fill="#E5484D"/>${btTxt(x, 126, v + ' xu', 21, '#fff')}`;
    T.draw(`<path d="M0 0H360V22H0Z" fill="#E5484D"/>${[...Array(9)].map((_, i) => `<path d="M${i * 40} 0h20v22a10 10 0 0 1-20 0Z" fill="${i % 2 ? '#fff' : '#fff'}"/><path d="M${i * 40 + 20} 0h20v22a10 10 0 0 1-20 0Z" fill="#E5484D"/>`).join('')}` + (d.con ? pr(180, d.k[0], d.b) : pr(98, d.k[0], d.a) + btTxt(180, 90, '+', 36, '#F2603A') + pr(262, d.k[1], d.b)));
    const lay = (y, h) => (n, l) => { const t = l.filter(i => i.val === 10), o = l.filter(i => i.val !== 10); const row = (a, yy, w) => a.forEach((it, k) => { it._p = [180 + (k - (a.length - 1) / 2) * w, yy]; }); if (t.length && o.length) { row(t, y + h * .29, Math.min(60, 330 / t.length)); row(o, y + h * .74, Math.min(46, 330 / o.length)); } else row(l, y + h / 2, t.length ? Math.min(60, 330 / n) : Math.min(46, 330 / n)); return l.map(i => i._p); };
    const Q = T.zone({ id: 'q', ...btZ(10, 146, 340, 96), lab: 'Quầy trả tiền', art: btTray(10, 146, 340, 96, '#FFF6E6'), slots: lay(146, 96) });
    T.zone({ id: 'vi', ...btZ(10, 256, 340, 134), lab: 'Ví của bé', art: `<rect x="10" y="260" width="340" height="130" rx="22" fill="#5B33A0"/><rect x="10" y="256" width="340" height="130" rx="22" fill="#8B47EA"/><rect x="18" y="264" width="324" height="114" rx="16" fill="#EFE4FE"/>`, slots: lay(262, 118) });
    const mk = v => T.item({ z: 'vi', val: v, w: v === 10 ? 58 : 42, h: v === 10 ? 38 : 42, art: v === 10 ? BTA.note(56, 34) : v === 5 ? BTA.coin5(20) : BTA.coin(18), lab: v + ' xu' });
    const wallet = d.con ? d.a : d.two ? d.pay + 11 : 0; if (d.two) { for (let i = 0; i < Math.floor(wallet / 10); i++) mk(10); for (let i = 0; i < wallet % 10; i++) mk(1); } else if (d.con) for (let i = 0; i < d.a; i++) mk(1); else { if (d.five) mk(5); for (let i = 0; i < Math.min(9, d.five ? 5 : d.pay + 2); i++) mk(1); }
    const v = z => T.in(z).reduce((a, i) => a + i.val, 0); T.onput = () => v('q') && btSay(v('q'));
    const bill = `<em>${d.con ? d.b + ' xu' : d.a + ' xu và ' + d.b + ' xu'}</em>`; R.ask(d.con ? 'chomot' : 'chohai', d.con ? [d.b, BTW.xu] : [d.a, BTW.va, d.b], bill);
    R.nx = () => { const k = d.pay - v('q'); if (!k) return { btn: '#btdone' }; const l = T.in(k > 0 ? 'vi' : 'q'), it = [10, 5, 1].map(x => x <= Math.abs(k) && l.find(i => i.val === x)).find(Boolean) || l[l.length - 1]; return { it, z: k > 0 ? Q : T.z('vi') }; };
    R.done('Trả tiền', () => { const k = v('q'); if (k !== d.pay) return R.bad(k < d.pay ? 'tienthieu' : 'tienthua');
      if (!d.con) T.rmz('vi'); else { T.in('q').forEach(T.rm); }
      const S = d.con ? 189 : 296, o = { y: S, toks: [d.a, d.con ? '−' : '+', d.b, '=', '?'].map(String), ans: d.n, opts: btOpts(d.n, 0, 99), bad: d.two ? 'demtienque' : 'demtien', ok: () => R.win(btEq(d.a, d.con ? '−' : '+', d.b, '=', d.n), [d.a, d.con ? BTW.tru : BTW.cong, d.b, BTW.bang, d.n]) };
      if (d.con) { T.rmz('q'); T.zones.forEach(z => { if (z.id === 'vi') { z.slots = lay(296, 90); z.el.style.transform = 'translateY(36px)'; T.lay(z); } }); o.y = 178; } R.cards(o); R.ask(d.con ? 'chocon' : 'chohoi'); });
  },
  why: d => ({ q: d.con ? BTT.w_tieu : BTT.w_mua, o: d.con ? btO('w_tru', 'w_cong') : btO('w_cong', 'w_tru') })
};
