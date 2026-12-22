/* ===== Toán bằng tay: các loại hoạt động (phần 1: số và phép tính) ===== */
const BTX = {};
const btOpts = (a, lo, hi, n = 4) => { const c = [1, -1, 2, -2, 3, -3, 4, -4].map(k => a + k).filter(x => x >= lo && x <= hi); return shuffle([a].concat(sample(c.slice(0, 5), n - 1))); };
const btNumO = (a, lo, hi) => btOpts(a, lo, hi, 3).sort((x, y) => x - y).map(v => ({ t: String(v), ok: v === a }));
const btO = (...ks) => shuffle(ks.map((k, i) => ({ t: BTT[k], ok: i === 0 })));
const btEq = (...a) => a.map(t => /^\d+$/.test(t) ? `<b>${t}</b>` : `<i>${t}</i>`).join('');
const btZ = (x, y, w, h) => ({ x, y, w, h });
const btC = ['#2D7FF9', '#F2603A', '#13A15A', '#8B47EA', '#FFB020', '#E8436B', '#14B8C4'];
const btWn = (d, n, max) => n < max ? { q: BTT.w_them, o: btNumO(n + 1, 0, max + 1), s: [String(n) + '.', BTT.w_them] } : { q: BTT.w_bot, o: btNumO(n - 1, 0, max), s: [String(n) + '.', BTT.w_bot] };

/* 1. Đếm và bỏ vào giỏ */
BTX.gio = {
  ten: 'Bỏ quả vào giỏ', ic: () => BTA.basket(50, 46) + `<g transform="translate(-9 -8)">${btPic('apple', 22)}</g><g transform="translate(11 -9)">${btPic('apple', 22)}</g>`,
  gen: s => { const k = pick(['apple', 'mango', 'apple']); if (s.zero) return { k, n: 0, have: rnd(2, 3), tot: 4 }; const n = rnd(s.lo, s.hi); return { k, n, have: 0, tot: n + rnd(2, 3) }; },
  start(R, d) {
    const T = R.stage(388, 'san');
    T.zone({ id: 'co', ...btZ(12, 12, 336, 150), lab: 'Bãi cỏ', art: btTray(12, 12, 336, 150, 'rgba(255,255,255,.55)'), slots: btGrid(12, 12, 336, 150, 4, 74, 66) });
    T.zone({ id: 'gio', ...btZ(50, 200, 260, 176), lab: 'Giỏ', art: `<g transform="translate(180 300)">${BTA.basket(256, 150)}</g>`, slots: btGrid(64, 252, 232, 118, 4, 56, 54), sc: .92 });
    for (let i = 0; i < d.tot; i++) T.item({ z: i < d.have ? 'gio' : 'co', w: 58, h: 58, art: btPic(d.k, 56), lab: 'Quả' });
    const n = () => T.in('gio').length;
    T.onput = () => { if (n()) btSay(n()); };
    R.nx = () => n() < d.n ? { it: T.in('co')[0], z: T.z('gio') } : n() > d.n ? { it: T.in('gio')[0], z: T.z('co') } : { btn: '#btdone' };
    R.ask(d.n ? 'gio' : 'giohet', d.n || null);
    R.done('Xong rồi', () => { const k = n(); if (k !== d.n) return R.bad(d.n === 0 ? 'conqua' : k < d.n ? 'thieu' : 'thua'); R.win(d.n ? `<b>${d.n}</b><span class="btdots">${`<svg viewBox="-12 -12 24 24">${btPic(d.k, 22)}</svg>`.repeat(d.n)}</span>` : '<b>0</b><small>Giỏ không có quả nào</small>', d.n ? [BTW.co, d.n, BTW.qua] : [BTT.khongqua, 0]); });
  },
  why: d => btWn(d, d.n, 5)
};

/* 2. Khung 10 ô: xếp số 6 đến 10, hoặc thêm cho đầy để thấy phép cộng và phép trừ đi đôi */
BTX.khung = {
  ten: 'Khung 10 ô', ic: () => [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${-27 + i % 4 * 14}" y="${-14 + Math.floor(i / 4) * 14}" width="13" height="13" rx="3" fill="#fff" stroke="#2D7FF9" stroke-width="1.6"/>` + (i < 5 ? `<circle cx="${-20.5 + i % 4 * 14}" cy="${-7.5 + Math.floor(i / 4) * 14}" r="4.6" fill="#E5484D"/>` : '')).join(''),
  gen: s => { if (s.bu) { const to = s.to || 10, a = rnd(s.lo, s.hi); return { to, a, b: to - a, n: to, bu: 1 }; } return { to: 10, a: 0, n: rnd(s.lo, s.hi) }; },
  start(R, d) {
    const T = R.stage(d.bu ? 372 : 330, 'giay'), c = 64, x0 = 20, y0 = 16, P = i => [x0 + c / 2 + i % 5 * c, y0 + c / 2 + Math.floor(i / 5) * c];
    let cells = `<rect x="${x0 - 5}" y="${y0 - 5}" width="${5 * c + 10}" height="${2 * c + 10}" rx="14" fill="#2D7FF9"/>`;
    for (let i = 0; i < 10; i++) cells += `<rect x="${x0 + i % 5 * c + 2}" y="${y0 + Math.floor(i / 5) * c + 2}" width="${c - 4}" height="${c - 4}" rx="9" fill="${i < d.to ? '#fff' : '#8DB8F8'}"/>`;
    const F = T.zone({ id: 'kh', ...btZ(x0, y0, 5 * c, 2 * c), r: 12, lab: 'Khung 10 ô', art: cells, slots: n => Array.from({ length: n }, (_, i) => P(i)), can: () => T.in('kh').length < d.to ? true : 'khungday' });
    T.zone({ id: 'kh2', ...btZ(12, 166, 336, d.bu ? 194 : 150), lab: 'Khay', art: btTray(12, 166, 336, d.bu ? 194 : 150), slots: btGrid(12, 170, 336, 142, 5, 62, 62) });
    for (let i = 0; i < d.a; i++) T.item({ z: 'kh', lock: 1, art: BTA.dot('#E5484D', 23) });
    for (let i = 0; i < 10 - d.a; i++) T.item({ z: 'kh2', w: 48, h: 48, art: BTA.dot(d.bu ? '#FFB020' : '#E5484D', 23), lab: 'Chấm tròn' });
    const n = () => T.in('kh').length;
    if (d.bu) {
      R.ask('khungbu'); R.nx = () => ({ it: T.in('kh2')[0], z: F });
      T.onput = () => {
        btSay(n() - d.a); if (n() < d.to) return;
        T.rmz('kh2'); T.items.forEach(T.fix);
        R.cards({ y: 232, toks: [d.a, '+', '?', '=', d.to].map(String), ans: d.b, opts: btOpts(d.b, 1, 9), bad: 'khungdemthem', ok: () => R.win(`${btEq(d.a, '+', d.b, '=', d.to)}<br>${btEq(d.to, '−', d.b, '=', d.a)}`, [d.a, BTW.cong, d.b, BTW.bang, d.to + '.', d.to, BTW.tru, d.b, BTW.bang, d.a]) });
        R.ask('khunghoi');
      };
      return;
    }
    R.ask('khung', d.n); T.onput = () => n() && btSay(n());
    R.nx = () => n() < d.n ? { it: T.in('kh2')[0], z: F } : n() > d.n ? { it: T.in('kh').pop(), z: T.z('kh2') } : { btn: '#btdone' };
    R.done('Xong rồi', () => n() === d.n ? R.win(d.n === 10 ? btEq(5, 'và', 5, 'là', 10) : btEq(5, 'và', d.n - 5, 'là', d.n), [5, BTW.va, d.n - 5, BTW.la, d.n]) : R.bad(n() < d.n ? (n() < 5 ? 'thieu' : 'khung5') : 'thua'));
  },
  why: d => d.bu ? { q: `${d.b} + ${d.a} = ${d.to}. Vậy ${d.to} − ${d.a} bằng mấy?`, s: [d.b, BTW.cong, d.a, BTW.bang, d.to + '.', BTT.w_vay, d.to, BTW.tru, d.a, BTT.w_maymay], o: btNumO(d.b, 0, 10) } : btWn(d, d.n, 10)
};

/* 3. Nối một với một */
BTX.noi = {
  ten: 'Mỗi bạn một món', ic: () => `<g transform="translate(-14 0)">${BTA.rabbit(44)}</g><g transform="translate(17 4)">${BTA.carrot(36)}</g>`,
  gen: s => { const n = rnd(s.lo, s.hi), k = s.d === 0 ? n : n + pick([-1, 1]) * (s.d || 1); return { n, k: clamp(k, 1, 6), p: pick([['rabbit', 'carrot'], ['cat', 'fish'], ['monkey', 'banana']]) }; },
  start(R, d) {
    const T = R.stage(330, 'san'), w = 352 / d.n, zw = Math.min(w - 4, 92), an = k => (z => BTA[k] ? BTA[k](z) : btPic(k, z)), A = an(d.p[0]), B = an(d.p[1]), as = Math.min(62, w - 4), bs = Math.min(48, w - 8);
    for (let i = 0; i < d.n; i++) { const cx = 4 + w * (i + .5); T.zone({ id: 'c' + i, ...btZ(cx - zw / 2, 10, zw, 156), lab: 'Bạn ' + (i + 1), art: btTray(cx - zw / 2, 10, zw, 156, 'rgba(255,255,255,.66)') + `<g transform="translate(${cx} 52)">${A(as)}</g><circle cx="${cx}" cy="128" r="${bs / 2 + 2}" fill="none" stroke="#8FA3C8" stroke-width="2" stroke-dasharray="5 5"/>`, slots: () => [[cx, 128]], can: () => T.in('c' + i).length ? 'noico' : true }); }
    T.zone({ id: 'kh', ...btZ(12, 196, 336, 122), lab: 'Khay', art: btTray(12, 196, 336, 122), slots: btGrid(12, 196, 336, 122, 6, 55, 58) });
    for (let i = 0; i < d.k; i++) T.item({ z: 'kh', w: 50, h: 50, art: B(48), lab: 'Món ăn' });
    const m = Math.min(d.n, d.k);
    R.ask('noi'); R.nx = () => ({ it: T.in('kh')[0], z: T.zones.find(z => /^c/.test(z.id) && !T.in(z.id).length) });
    T.onput = () => {
      if (d.n - T.zones.filter(z => /^c/.test(z.id) && !T.in(z.id).length).length < m) return;
      T.lock = true; T.in('kh').forEach(i => i.in.classList.add('btglow'));
      T.zones.forEach(z => { if (/^c/.test(z.id) && !T.in(z.id).length) z.el.classList.add('btglow'); });
      const ic = (f, t) => `<svg viewBox="-34 -34 68 68" aria-hidden="true">${f}</svg><span>${t}</span>`, o = [{ h: ic(A(60), 'nhiều hơn'), v: 1 }, { h: ic(btTxt(0, 18, '=', 56, '#2D7FF9'), 'bằng nhau'), v: 0 }, { h: ic(B(56), 'nhiều hơn'), v: -1 }], a = Math.sign(d.n - d.k);
      o.forEach(x => { x.ok = x.v === a; }); R.nx = () => ({ btn: `#btbar [data-i="${o.findIndex(x => x.ok)}"]` });
      const S = f => `<svg class="bteqi" viewBox="-32 -32 64 64" aria-hidden="true">${f}</svg>`;
      R.choose(o, 'noithua', () => { const hi = a >= 0 ? [d.n, A(58)] : [d.k, B(54)], lo = a >= 0 ? [d.k, B(54)] : [d.n, A(58)]; R.win(`<b>${hi[0]}</b>${S(hi[1])}<small>${a ? 'nhiều hơn' : 'bằng'}</small><b>${lo[0]}</b>${S(lo[1])}`, [hi[0], a ? BTW.nhieu : BTW.bang, lo[0]]); });
      R.ask('noihoi');
    };
  },
  why: () => ({ q: BTT.w_noi, o: btO('w_noi1', 'w_noi2') })
};

/* 4. So sánh hai số: cột khối, bó chục và que lẻ, thẻ dấu */
const btSign = (a, b) => a > b ? '>' : a < b ? '<' : '=', btSignW = { '>': BTW.lon, '<': BTW.be, '=': BTW.bang };
function btQue(t, u, cx, y, o) { o = o || {}; const bw = 15, sw = 6, h = 52, rows = Math.max(1, Math.ceil(t / 5)); let s = ''; for (let i = 0; i < t; i++) { const r = Math.floor(i / 5), c = Math.min(5, t - r * 5); s += `<g transform="translate(${btN(cx + (i % 5 - (c - 1) / 2) * 23)} ${y + r * 58})">${BTA.bundle(h, bw)}</g>`; } for (let i = 0; i < u; i++) s += `<g transform="translate(${btN(cx + (i - (u - 1) / 2) * 12.5)} ${y + rows * 58})">${BTA.stick(h, sw)}</g>`; return s; }
BTX.dau = {
  ten: 'Đặt dấu so sánh', ic: () => `<g transform="translate(-20 6)">${[0, 1, 2].map(i => `<g transform="translate(0 ${8 - i * 11})">${BTA.block(16, 11, '#F2603A')}</g>`).join('')}</g>${btTxt(0, 12, '&gt;', 30, '#2D7FF9')}<g transform="translate(20 14)">${BTA.block(16, 11, '#13A15A')}</g>`,
  gen: s => {
    let a, b;
    if (s.two) {
      if (s.build) { a = rnd(2, 4) * 10 + rnd(1, 6); do b = rnd(1, 3) * 10 + rnd(1, 4); while (Math.floor(a / 10) === Math.floor(b / 10)); }
      else { const t = rnd(2, 8); a = t * 10 + rnd(1, 9); do b = t * 10 + rnd(1, 9); while (a === b); }
    } else if (s.build) { a = rnd(2, 5); b = rnd(1, 5); } else { a = rnd(4, 10); b = Math.random() < .2 ? a : clamp(a + pick([-3, -2, -1, 1, 2, 3]), 2, 10); }
    if (s.hole) {
      const lo = s.two ? 11 : 1, hi = s.two ? 98 : 10; a = s.two ? a : rnd(4, 7); const big = Math.random() < .5; /* a > ? hoặc a < ? */
      const near = x => x >= lo && x <= hi, t = Math.floor(a / 10), u = a % 10;
      const less = (s.two ? [a - 10, a - 1, a - 2, (t - 1) * 10 + 9] : [a - 1, a - 2, a - 3]).filter(x => near(x) && x < a), more = (s.two ? [a + 10, a + 1, a + 2, (t + 1) * 10] : [a + 1, a + 2, a + 3]).filter(x => near(x) && x > a);
      const okL = uniq(big ? less : more), no = uniq(big ? more : less).concat(a); b = pick(okL);
      return { a, b, two: !!s.two, hole: 1, sg: btSign(a, b), opts: shuffle([b].concat(sample(no, 2))) };
    }
    return { a, b, two: !!s.two, build: !!s.build, sg: btSign(a, b) };
  },
  start(R, d) {
    const T = R.stage(394, 'giay'), Lx = 78, Rx = 282, by = 196, bh = 17;
    const flag = (x, v, id) => `<rect x="${x - 36}" y="212" width="72" height="50" rx="14" fill="#fff" stroke="#2D7FF9" stroke-width="3"/>${btTxt(x, 248, v, 34)}`;
    const tower = (x, n, c) => Array.from({ length: n }, (_, i) => `<g transform="translate(${x} ${by - 10 - i * bh})">${BTA.block(54, bh, c)}</g>`).join('');
    const side = (x, v, c) => d.two ? btQue(Math.floor(v / 10), v % 10, x, Math.max(34, 150 - Math.ceil(Math.floor(v / 10) / 5) * 58)) : tower(x, v, c);
    T.draw(`<rect x="12" y="8" width="132" height="192" rx="18" fill="#fff" opacity=".75"/><rect x="216" y="8" width="132" height="192" rx="18" fill="#fff" opacity=".75"/>` + side(Lx, d.a, '#F2603A') + flag(Lx, d.a));
    const sgn = () => {
      T.close(); T.draw(flag(Rx, d.b)); const M = { '>': '&gt;', '<': '&lt;', '=': '=' };
      const hole = T.zone({ id: 'dau', ...btZ(148, 208, 64, 58), r: 14, lab: 'Chỗ đặt dấu', art: '<rect x="149" y="209" width="62" height="56" rx="14" fill="#FFF3C4" stroke="#E59E00" stroke-width="3" stroke-dasharray="6 5"/>', slots: () => [[180, 237]], can: i => i.v === d.sg ? true : d.sg === '=' ? 'daubang' : i.v === '=' ? 'daukhac' : 'dausai' });
      T.zone({ id: 'the', ...btZ(40, 300, 280, 80), off: true, slots: btGrid(40, 296, 280, 80, 3, 92, 60) });
      ['>', '=', '<'].forEach(v => T.item({ z: 'the', v, w: 72, h: 62, art: BTA.card(M[v], 72, 60, '#F2603A', 42), lab: { '>': 'Dấu lớn hơn', '<': 'Dấu bé hơn', '=': 'Dấu bằng' }[v] }));
      T.lay(T.z('the')); R.nx = () => ({ it: T.in('the').find(i => i.v === d.sg), z: hole }); R.fdone = null; R.bar(R.bulb());
      T.onput = () => R.win(btEq(d.a, M[d.sg], d.b), [d.a, btSignW[d.sg], d.b]); R.ask('dau');
    };
    if (d.hole) {
      T.draw(btTxt(180, 250, { '>': '&gt;', '<': '&lt;' }[d.sg], 46, '#F2603A'));
      const hole = T.zone({ id: 'dau', ...btZ(246, 208, 72, 58), r: 14, lab: 'Ô trống', art: '<rect x="247" y="209" width="70" height="56" rx="14" fill="#FFF3C4" stroke="#E59E00" stroke-width="3" stroke-dasharray="6 5"/>', slots: () => [[Rx, 237]], can: i => i.v === d.b ? true : 'dauso1' });
      T.zone({ id: 'the', ...btZ(40, 300, 280, 80), off: true, slots: btGrid(40, 296, 280, 80, 3, 92, 60) });
      d.opts.forEach(v => T.item({ z: 'the', v, w: 72, h: 62, art: BTA.card(v, 72, 60) })); R.nx = () => ({ it: T.in('the').find(i => i.v === d.b), z: hole }); R.ask('dauso');
      T.onput = () => { T.draw(side(Rx, d.b, '#13A15A')); R.win(btEq(d.a, { '>': '&gt;', '<': '&lt;' }[d.sg], d.b), [d.a, btSignW[d.sg], d.b]); }; return;
    }
    if (!d.build) { T.draw(side(Rx, d.b, '#13A15A')); return sgn(); }
    T.draw(flag(Rx, d.b)); const t = Math.floor(d.b / 10), u = d.b % 10, one = () => T.in('cot').filter(i => !i.ch).length, ten = () => T.in('cot').filter(i => i.ch).length;
    const Z = T.zone({ id: 'cot', ...btZ(216, 8, 132, 192), lab: 'Cột bên phải', slots: d.two ? (n, l) => { let a = 0, b = 0; const nt = l.filter(i => i.ch).length, nu = n - nt; return l.map(i => i.ch ? [Rx + (a++ - (nt - 1) / 2) * 26, 60] : [Rx + (b++ - (nu - 1) / 2) * 20, 144]); } : n => Array.from({ length: n }, (_, i) => [Rx, by - 10 - i * bh]) });
    T.zone({ id: 'kh', ...btZ(12, 274, 336, 112), lab: 'Khay', art: btTray(12, 274, 336, 112), slots: d.two ? (n, l) => l.map((_, k) => [180 + (k - (n - 1) / 2) * 33, 330]) : btGrid(12, 274, 336, 112, 4, 72, 44) });
    if (d.two) { for (let i = 0; i < t + 1; i++) T.item({ z: 'kh', ch: 1, w: 24, h: 70, art: BTA.bundle(68, 20), lab: 'Bó chục' }); for (let i = 0; i < u + 1; i++) T.item({ z: 'kh', w: 18, h: 70, art: BTA.stick(68, 8), lab: 'Que lẻ' }); }
    else for (let i = 0; i < d.b + 2; i++) T.item({ z: 'kh', w: 60, h: 34, art: BTA.block(54, bh, '#13A15A'), lab: 'Khối' });
    R.nx = () => { const need = d.two ? (ten() < t ? 1 : ten() > t ? 2 : one() < u ? 0 : one() > u ? 3 : -1) : one() < d.b ? 0 : one() > d.b ? 3 : -1; if (need < 0) return { btn: '#btdone' }; const f = i => !!i.ch === (need === 1 || need === 2); return need < 2 ? { it: T.in('kh').find(f), z: Z, to: d.two ? null : [Rx, 150] } : { it: T.in('cot').filter(f).pop(), z: T.z('kh') }; };
    T.onput = i => { if (!d.two && T.in('cot').length) btSay(T.in('cot').length); };
    R.ask(d.two ? 'dauque' : 'dauxep', d.b);
    R.done('Xong rồi', () => { if (d.two) { if (ten() !== t) return R.bad('chucsai'); if (one() !== u) return R.bad('dvsai'); } else if (one() !== d.b) return R.bad(one() < d.b ? 'thieu' : 'thua'); T.items.forEach(T.fix); T.rmz('kh'); sgn(); });
  },
  why: d => d.two ? { q: BTT.w_chuc, o: btO('w_chuc1', 'w_chuc2'), x: BTT.w_chucx } : { q: BTT.w_dau, o: btO('w_dau1', 'w_dau2') }
};

/* 5. Hai đĩa: tách và gộp */
BTX.dia = {
  ten: 'Chia vào hai đĩa', ic: () => `<g transform="translate(-15 8)">${BTA.plate(30, 20, '#8CC6FF')}</g><g transform="translate(16 8)">${BTA.plate(30, 20, '#FFB7C8')}</g><g transform="translate(-15 2)">${btPic('apple', 18)}</g><g transform="translate(10 3)">${btPic('apple', 16)}</g><g transform="translate(22 3)">${btPic('apple', 16)}</g>`,
  gen: s => { const n = rnd(s.lo, s.hi); return { n, ways: s.ways || 1, a: s.ways ? 0 : rnd(1, n - 1), k: pick(['apple', 'mango', 'cake', 'star']) }; },
  start(R, d) {
    const T = R.stage(386, 'ban'), got = [], W = [92, 268];
    T.draw(`<path d="M180 34L110 88M180 34L250 88" stroke="#B9A3E8" stroke-width="5"/><circle cx="180" cy="32" r="25" fill="#fff" stroke="#8B47EA" stroke-width="4"/>${btTxt(180, 43, d.n, 30)}<circle cx="110" cy="86" r="23" fill="#fff" stroke="#2D7FF9" stroke-width="4"/><circle cx="250" cy="86" r="23" fill="#fff" stroke="#E8436B" stroke-width="4"/><text class="btna" x="110" y="96" text-anchor="middle" font-size="28" font-weight="800" fill="#1B2350"></text><text class="btnb" x="250" y="96" text-anchor="middle" font-size="28" font-weight="800" fill="#1B2350"></text>`);
    ['x', 'h'].forEach((id, k) => T.zone({ id, ...btZ(k ? 184 : 6, 118, 170, 186), r: 60, lab: k ? 'Đĩa hồng' : 'Đĩa xanh', art: `<g transform="translate(${W[k]} 212)">${BTA.plate(170, 178, k ? '#FFA9BE' : '#8CC6FF')}</g>`, slots: btGrid(k ? 184 : 6, 122, 170, 178, 3, 43, 41) }));
    for (let i = 0; i < d.n; i++) T.item({ z: 'h', w: 42, h: 42, art: btPic(d.k, 39), lab: 'Quả' });
    const x = () => T.in('x').length, up = () => { T.back.querySelector('.btna').textContent = x(); T.back.querySelector('.btnb').textContent = d.n - x(); }; up();
    const chips = T.draw('<g class="btchips"></g>').firstElementChild; T.onput = up; const say = a => [d.n, BTW.gom, a, BTW.va, d.n - a];
    const slot = () => { if (d.ways < 2) return; chips.innerHTML = Array.from({ length: d.ways }, (_, i) => { const w = 108, cx = 180 + (i - (d.ways - 1) / 2) * 116; return `<rect x="${cx - w / 2}" y="318" width="${w}" height="50" rx="14" fill="${got[i] ? '#fff' : 'rgba(255,255,255,.45)'}" stroke="#8B47EA" stroke-width="2.5" ${got[i] ? '' : 'stroke-dasharray="6 5"'}/>${got[i] ? btTxt(cx, 352, `${got[i]} và ${d.n - got[i]}`, 23) : btTxt(cx, 353, '?', 26, '#8B47EA')}`; }).join(''); }; slot();
    R.nx = () => { const want = d.a || Array.from({ length: d.n - 1 }, (_, i) => i + 1).filter(a => !got.includes(a)).sort((p, q) => Math.abs(p - x()) - Math.abs(q - x()))[0]; return x() < want ? { it: T.in('h')[0], z: T.z('x') } : x() > want ? { it: T.in('x')[0], z: T.z('h') } : { btn: '#btdone' }; };
    R.ask(d.ways > 1 ? 'dia' + d.ways : 'dia', d.a || null);
    R.done(d.ways > 1 ? 'Ghi cách này' : 'Xong rồi', () => {
      const a = x();
      if (d.a) return a === d.a ? R.win(btEq(d.n, 'gồm', a, 'và', d.n - a), say(a)) : R.bad(a < d.a ? 'thieu' : 'thua');
      if (!a || a === d.n) return R.bad('diatrong'); if (got.includes(a)) return R.bad('diacu');
      got.push(a); slot(); Sfx.ok(); if (got.length < d.ways) return btSay(say(a));
      R.win(got.map(g => btEq(d.n, 'gồm', g, 'và', d.n - g)).join('<br>'), say(a));
    });
  },
  why: () => ({ q: BTT.w_dia, o: btO('w_dia1', 'w_dia2'), x: BTT.w_diax })
};

/* 6. Gộp lại là cộng */
BTX.gop = {
  ten: 'Gộp hai đàn vịt', ic: () => `<ellipse cx="0" cy="13" rx="29" ry="12" fill="#8FD0FF"/><g transform="translate(-13 2)">${btPic('duck', 26)}</g><g transform="translate(13 4)">${btPic('duck', 26)}</g>`,
  gen: s => { const n = rnd(s.lo, s.hi), a = rnd(1, n - 1); return { a, b: n - a, n, all: !!s.all }; },
  start(R, d) {
    const T = R.stage(406, 'ho'), pond = (x, y, w, h) => `<rect x="${x}" y="${y + 4}" width="${w}" height="${h}" rx="${h / 2.4}" fill="#5DAEE8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2.4}" fill="#9BD6FF"/><path d="M${x + w * .2} ${y + h - 18}q10-6 20 0t20 0M${x + w * .6} ${y + 16}q8-5 16 0t16 0" fill="none" stroke="#D8F0FF" stroke-width="3" stroke-linecap="round"/>`;
    const flag = (x, n) => T.draw(`<rect x="${x - 20}" y="4" width="40" height="34" rx="10" fill="#fff" stroke="#F2603A" stroke-width="2.5"/>${btTxt(x, 29, n, 25)}`, 1);
    T.zone({ id: 'a', ...btZ(8, 14, 168, 116), r: 46, off: true, art: pond(8, 14, 168, 116), slots: btGrid(8, 20, 168, 110, d.a > 6 ? 4 : 3, d.a > 6 ? 38 : 48, 36), sc: d.a > 6 ? .74 : .86 }); T.zone({ id: 'b', ...btZ(184, 14, 168, 116), r: 46, off: true, art: pond(184, 14, 168, 116), slots: btGrid(184, 20, 168, 110, d.b > 6 ? 4 : 3, d.b > 6 ? 38 : 48, 36), sc: d.b > 6 ? .74 : .86 });
    const L = T.zone({ id: 'ho', ...btZ(20, 144, 320, 116), r: 48, lab: 'Hồ lớn', art: pond(20, 144, 320, 116), slots: btGrid(20, 146, 320, 112, 5, 56, 48), sc: .94 });
    for (let i = 0; i < d.n; i++) T.item({ z: i < d.a ? 'a' : 'b', w: 50, h: 46, art: btPic('duck', 48), lab: 'Con vịt' });
    flag(150, d.a); flag(326, d.b);
    R.ask('gop'); R.nx = () => ({ it: T.items.find(i => i.z !== L && !i.card), z: L });
    T.onput = (it, z, from) => {
      if (d.all) { T.in(from.id).forEach(o => { o.z = L; o.ord = ++T.n; }); T.lay(L); }
      const k = T.in('ho').length; btSay(k); if (k < d.n) return;
      R.cards({ y: 301, toks: [d.a, '+', d.b, '=', '?'].map(String), ans: d.n, opts: btOpts(d.n, 1, 11), bad: 'demlaivit', ok: () => R.win(btEq(d.a, '+', d.b, '=', d.n), [d.a, BTW.cong, d.b, BTW.bang, d.n]) }); R.ask('gophoi');
    };
  },
  why: () => ({ q: BTT.w_gop, o: btO('w_gop1', 'w_gop2') })
};

/* 7. Cất bớt là trừ */
BTX.cat = {
  ten: 'Mời bạn Bingo ăn bánh', ic: () => `<g transform="translate(-13 0)">${btPic('bingo', 40)}</g><g transform="translate(15 7)">${btPic('cake', 30)}</g>`,
  gen: s => { const a = rnd(s.lo, s.hi), b = rnd(1, Math.min(a - 1, s.b || 5)); return { a, b, n: a - b }; },
  start(R, d) {
    const T = R.stage(406, 'ban');
    T.zone({ id: 'ban', ...btZ(10, 10, 340, 122), lab: 'Bàn', art: btTray(10, 10, 340, 122, '#FFF6E6'), slots: btGrid(10, 10, 340, 122, 5, 64, 57) });
    const P = T.zone({ id: 'dia', ...btZ(92, 146, 258, 114), r: 54, lab: 'Đĩa của bạn Bingo', art: `<g transform="translate(48 204)">${btPic('bingo', 96)}</g><g transform="translate(221 203)">${BTA.plate(256, 112, '#8CC6FF')}</g>`, slots: btGrid(100, 146, 242, 112, 5, 45, 46), sc: .84 });
    for (let i = 0; i < d.a; i++) T.item({ z: 'ban', w: 54, h: 52, art: btPic('cake', 52), lab: 'Cái bánh' });
    const n = () => T.in('dia').length; T.onput = (i, z) => z === P && btSay(n());
    R.ask('cat', d.b); R.nx = () => n() < d.b ? { it: T.in('ban').pop(), z: P } : n() > d.b ? { it: T.in('dia')[0], z: T.z('ban') } : { btn: '#btdone' };
    R.done('Xong rồi', () => { if (n() !== d.b) return R.bad(n() < d.b ? 'thieu' : 'thua');
      R.cards({ y: 301, toks: [d.a, '−', d.b, '=', '?'].map(String), ans: d.n, opts: btOpts(d.n, 0, 10), bad: 'demlaibanh', ok: () => R.win(btEq(d.a, '−', d.b, '=', d.n), [d.a, BTW.tru, d.b, BTW.bang, d.n]) }); R.ask('cathoi'); });
  },
  why: () => ({ q: BTT.w_cat, o: btO('w_cat1', 'w_cat2') })
};

/* 8. Thẻ vào ô: dùng chung cho tàu số, ngày trong tuần, việc trong ngày, mẫu hình, bảng số, tờ lịch */
function btSlots(R, T, o) {
  o.holes.forEach((h, i) => T.zone({ id: 'h' + i, ...btZ(h.x - h.w / 2, h.y - h.h / 2, h.w, h.h), r: 12, v: h.v, lab: 'Ô trống ' + (i + 1), art: h.art || `<rect x="${h.x - h.w / 2}" y="${h.y - h.h / 2}" width="${h.w}" height="${h.h}" rx="12" fill="#FFF3C4" stroke="#E59E00" stroke-width="3" stroke-dasharray="6 5"/>`, slots: () => [[h.x, h.y]], sc: o.sc || 1, can: it => T.in('h' + i).length ? '' : it.v === h.v ? true : typeof o.bad === 'function' ? o.bad(it, h) : o.bad }));
  T.zone({ id: 'the', ...btZ(...o.tray), off: true, art: o.notray ? '' : btTray(...o.tray), slots: btGrid(...o.tray, o.per || 4, o.cw || 80, o.ch || 66) });
  shuffle(o.cards).forEach(c => T.item({ z: 'the', v: c.v, w: o.w, h: o.h, art: c.art, lab: c.lab || String(c.v) }));
  R.nx = () => { const z = T.zones.find(z => z.v != null && !T.in(z.id).length); return z && { it: T.in('the').find(i => i.v === z.v), z }; };
  T.onput = it => { T.fix(it); if (o.say) btSay(o.say(it.v)); if (T.zones.every(z => z.v == null || T.in(z.id).length)) { T.lock = true; setTimeout(o.ok, 650); } };
}
const btWagon = (x, y, w, h, c) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${c}"/><rect x="${x - w / 2 + 4}" y="${y + h / 2 - 9}" width="${w - 8}" height="5" rx="2.5" fill="rgba(255,255,255,.5)"/><circle cx="${x - w * .27}" cy="${y + h / 2 + 5}" r="9" fill="#27367A"/><circle cx="${x + w * .27}" cy="${y + h / 2 + 5}" r="9" fill="#27367A"/><circle cx="${x - w * .27}" cy="${y + h / 2 + 5}" r="3.4" fill="#fff"/><circle cx="${x + w * .27}" cy="${y + h / 2 + 5}" r="3.4" fill="#fff"/><path d="M${x + w / 2} ${y + h / 2 - 6}h6" stroke="#27367A" stroke-width="4"/>`;
const btEngine = (x, y) => `<rect x="${x - 12}" y="${y - 34}" width="42" height="62" rx="8" fill="#E5484D"/><rect x="${x - 4}" y="${y - 25}" width="26" height="22" rx="4" fill="#CFE9FF"/><rect x="${x - 38}" y="${y - 6}" width="46" height="34" rx="12" fill="#F2603A"/><rect x="${x - 30}" y="${y - 24}" width="12" height="20" rx="3" fill="#27367A"/><circle cx="${x - 26}" cy="${y - 34}" r="7" fill="#fff"/><circle cx="${x - 16}" cy="${y - 44}" r="9" fill="#fff" opacity=".85"/><circle cx="${x - 22}" cy="${y + 30}" r="10" fill="#27367A"/><circle cx="${x + 14}" cy="${y + 30}" r="10" fill="#27367A"/><circle cx="${x - 22}" cy="${y + 30}" r="4" fill="#fff"/><circle cx="${x + 14}" cy="${y + 30}" r="4" fill="#fff"/><path d="M${x + 30} ${y + 22}h10" stroke="#27367A" stroke-width="4"/>`;
const btPosT = i => i < 3 ? [130 + i * 88, 62] : [48 + (i - 3) * 88, 164];
BTX.tau = {
  ten: 'Đoàn tàu số', ic: () => `<g transform="scale(.62) translate(-14 4)">${btEngine(0, 0)}${btWagon(62, 4, 44, 44, '#2D7FF9')}${btTxt(62, 12, 2, 26, '#fff')}</g>`,
  gen: s => { if (s.xep) { let l; do l = sample(Array.from({ length: s.hi - s.lo + 1 }, (_, i) => s.lo + i), 4).sort((a, b) => a - b); while (l[3] - l[0] < 4 || (s.hi > 10 && uniq(l.map(x => Math.floor(x / 10))).length > 3)); return { l, h: [0, 1, 2, 3], xep: 1, hi: s.hi }; } const n = s.n || 7, a = rnd(s.lo, s.hi - n + 1); let l = Array.from({ length: n }, (_, i) => a + i); if (s.lui) l.reverse(); return { l, h: sample(l.slice(1).map((_, i) => i + 1), s.k).sort((x, y) => x - y), lui: !!s.lui, hi: s.hi }; },
  start(R, d) {
    const T = R.stage(d.xep ? 320 : 384, 'san'), P = d.xep ? i => [128 + (i - 0) * 0 + [0, 66, 132, 198][i], 74] : btPosT, w = d.xep ? 62 : 82;
    T.draw(`<rect y="${P(0)[1] + 39}" width="360" height="5" fill="#8A6A4A"/>${d.xep ? '' : '<rect y="203" width="360" height="5" fill="#8A6A4A"/>'}` + btEngine(d.xep ? 46 : 42, 66) + d.l.map((v, i) => btWagon(...P(i), w - 2, 62, btC[i % 7]) + (d.h.includes(i) ? '' : `<rect x="${P(i)[0] - w / 2 + 7}" y="${P(i)[1] - 25}" width="${w - 16}" height="44" rx="9" fill="#fff"/>` + btTxt(P(i)[0] - 1, P(i)[1] + 8, v, 30))).join(''));
    btSlots(R, T, { holes: d.h.map(i => ({ x: P(i)[0] - 1, y: P(i)[1] - 2, w: w - 14, h: 48, v: d.l[i] })), tray: d.xep ? [12, 178, 336, 124] : [12, 226, 336, 146], cards: d.h.map(i => ({ v: d.l[i], art: BTA.card(d.l[i], 62, 52) })), per: d.xep ? 4 : 4, cw: 78, ch: 66, w: 62, h: 54, sc: d.xep ? .82 : .9, bad: d.xep ? 'tausaixep' : d.lui ? 'tausailui' : 'tausai', say: v => v, ok: () => R.win(`<span class="btseq">${d.l.map(v => `<b>${v}</b>`).join('')}</span>`, [BTT.dungthutu].concat(d.l)) });
    R.ask(d.xep ? 'tauxep' : d.lui ? 'taului' : 'tauso');
  },
  why: d => { const z = d.l[d.l.length - 1]; if (d.xep) return { q: BTT.w_cuoi, o: btO('w_cuoi1', 'w_cuoi2'), pic: `<b>${z}</b>` }; const l = d.lui && z > 0, a = l ? z - 1 : z + 1; return l || !d.lui ? { q: l ? BTT.w_tieplui : BTT.w_tiep, s: d.l.slice(-3).map(String).concat(l ? BTT.w_tieplui : BTT.w_tiep), pic: `<b>${d.l.slice(-3).join(', ')}</b>`, o: btNumO(a, Math.max(0, a - 3), a + 3) } : { q: BTT.w_bot, s: [d.l[0] + '.', BTT.w_bot], pic: `<b>${d.l[0]}</b>`, o: btNumO(d.l[0] - 1, 0, 10) }; }
};
BTX.tuan = {
  ten: 'Đoàn tàu ngày', nha: 'tuan', ic: () => `${btWagon(0, -2, 52, 40, '#13A15A')}<rect x="-21" y="-16" width="42" height="26" rx="6" fill="#fff"/>${btTxt(0, 4, 'T2', 18)}`,
  gen: s => s.qm ? (i => ({ i, qm: 1, l: [(i + 6) % 7, i, (i + 1) % 7], x: sample([2, 3, 4, 5].map(k => (i + k) % 7), 1) }))(rnd(0, 6)) : { h: s.all ? [1, 2, 3, 4, 5, 6] : sample([1, 2, 3, 4, 5, 6], s.k).sort() },
  start(R, d) {
    const day = (i, w) => BTA.card(BTD[i], w, 46, btC[i], 15.5);
    if (d.qm) {
      const T = R.stage(300, 'san'); T.draw(['Hôm qua', 'Hôm nay', 'Ngày mai'].map((t, i) => btWagon(62 + i * 118, 80, 106, 84, btC[i + 1]) + btTxt(62 + i * 118, 58, t, 17, '#fff')).join('') + `<rect y="131" width="360" height="5" fill="#8A6A4A"/><g transform="translate(180 88)">${day(d.i, 88)}</g>`);
      btSlots(R, T, { holes: [0, 2].map(k => ({ x: 62 + k * 118, y: 88, w: 92, h: 48, v: d.l[k] })), tray: [8, 168, 344, 116], cards: [d.l[0], d.l[2]].concat(d.x).map(v => ({ v, art: day(v, 88), lab: BTD[v] })), per: 3, cw: 110, w: 92, h: 50, bad: 'qmsai', say: v => BTD[v], ok: () => R.win(`<span class="btdy">${d.l.map(i => `<b>${BTD[i]}</b>`).join('')}</span>`, d.l.map(i => BTD[i])) }); return R.ask('quamai');
    }
    const T = R.stage(d.h.length > 4 ? 388 : 380, 'san'); T.draw('<rect y="101" width="360" height="5" fill="#8A6A4A"/><rect y="203" width="360" height="5" fill="#8A6A4A"/>' + btEngine(42, 66) + BTD.map((v, i) => btWagon(...btPosT(i), 80, 62, btC[i]) + (d.h.includes(i) ? '' : `<g transform="translate(${btPosT(i)[0]} ${btPosT(i)[1] - 3}) scale(.9)">${day(i, 82)}</g>`)).join(''));
    btSlots(R, T, { holes: d.h.map(i => ({ x: btPosT(i)[0], y: btPosT(i)[1] - 3, w: 74, h: 48, v: i })), tray: [8, 224, 344, 152], cards: d.h.map(v => ({ v, art: day(v, 82), lab: BTD[v] })), per: 3, cw: 104, ch: 66, w: 84, h: 50, sc: .9, bad: 'ngaysai', say: v => BTD[v], ok: () => R.win(`<span class="btdy">${BTD.map(v => `<b>${v}</b>`).join('')}</span>`, BTD) }); R.ask('taungay');
  },
  why: () => ({ q: BTT.w_tuan, o: [5, 7, 10].map(v => ({ t: String(v), ok: v === 7 })), x: BTT.w_tuanx })
};
/* giờ hẹn cố định để thứ tự trong ngày luôn rõ */
const BTV = [
  { h: 6, b: 'sáng', t: 'Thức dậy', a: s => btPic('sun', s) }, { h: 7, b: 'sáng', t: 'Ăn sáng', a: s => btPic('bread', s) }, { h: 8, b: 'sáng', t: 'Vào lớp', a: s => btPic('bag', s) },
  { h: 11, b: 'trưa', t: 'Ăn trưa', a: s => btPic('watermelon', s) }, { h: 4, b: 'chiều', t: 'Tan học', a: s => btPic('ben', s) }, { h: 5, b: 'chiều', t: 'Chơi bóng', a: s => btPic('ball', s) },
  { h: 8, b: 'tối', t: 'Đọc truyện', a: s => btPic('book', s) }, { h: 9, b: 'tối', t: 'Đi ngủ', a: s => btPic('bed', s) }
];
const btClock = (h, m, r) => `<g transform="scale(${r / 100}) translate(-100 -100)">${clockSVG(h, m, 200)}</g>`;
BTX.viec = {
  ten: 'Một ngày của bé', nha: 'viec', ic: () => `<g transform="translate(-14 0)">${btPic('sun', 30)}</g><g transform="translate(15 2)">${btPic('bed', 32)}</g>`,
  gen: s => ({ l: (s.n === 3 ? [pick([0, 1, 2]), pick([3, 4, 5]), pick([6, 7])] : [pick([0, 1]), 2, pick([3, 4]), pick([5, 6, 7])]) }),
  start(R, d) {
    const n = d.l.length, T = R.stage(346, 'dem'), w = 84, X = i => 180 + (i - (n - 1) / 2) * 88;
    const card = v => { const x = BTV[v]; return `<rect x="-40" y="-62" width="80" height="128" rx="14" fill="#A9B9DC"/><rect x="-40" y="-65" width="80" height="128" rx="14" fill="#fff" stroke="#2D7FF9" stroke-width="2.4"/><g transform="translate(0 -39)">${x.a(42)}</g><g transform="translate(0 8)">${btClock(x.h, 0, 23)}</g>${btTxt(0, 44, `${x.h} giờ`, 14)}${btTxt(0, 58, x.b, 12.5, '#55607A')}`; };
    T.draw(`<path d="M10 152H350" stroke="#8FA8DC" stroke-width="6" stroke-linecap="round"/><g transform="translate(20 152)">${btPic('sun', 30)}</g><g transform="translate(340 152)"><path d="M3 -12A12 12 0 1 0 12 4A10 10 0 0 1 3 -12Z" fill="#FFD34D" stroke="#C98A1E" stroke-width="1.5"/></g>`);
    btSlots(R, T, { holes: d.l.map((v, i) => ({ x: X(i), y: 74, w, h: 134, v })), tray: [4, 172, 352, 166], notray: 1, cards: d.l.map(v => ({ v, art: card(v), lab: `${BTV[v].t}, ${BTV[v].h} giờ ${BTV[v].b}` })), per: 4, cw: 88, w, h: 130, bad: 'viecsai', say: v => [BTV[v].h, BTW.gio], ok: () => R.win(`<span class="btdy">${d.l.map(v => `<b>${BTV[v].t}<small>${BTV[v].h} giờ ${BTV[v].b}</small></b>`).join('')}</span>`, [BTT.dungthutu]) }); R.ask('viec');
  },
  why: () => ({ q: BTT.w_kim, o: [6, 12, 3].map(v => ({ t: String(v), ok: v === 12 })) })
};
BTX.mau = {
  ten: 'Xếp hình theo mẫu', nha: 'mau', ic: () => ['circle', 'square', 'circle'].map((t, i) => `<g transform="translate(${-20 + i * 20} 0)">${btShape(t, 16, 16, btC[i % 2])}</g>`).join(''),
  gen: s => { const ts = sample(['circle', 'square', 'tri', 'rect'], uniq(s.m.split('')).length), cs = sample(btC, ts.length), m = s.m.split('').map(c => c.charCodeAt(0) - 97), l = Array.from({ length: 8 }, (_, i) => m[i % m.length]); return { ts, cs, l, h: s.giua ? [m.length, 6, 7] : [6, 7], nx: m[8 % m.length] }; },
  start(R, d) {
    const T = R.stage(330, 'giay'), X = i => 45 + (i % 4) * 90, Y = i => 50 + Math.floor(i / 4) * 88, sh = v => { const t = d.ts[v]; return btShape(t, t === 'rect' ? 58 : 46, t === 'rect' ? 30 : 46, d.cs[v]); };
    T.draw(d.l.map((v, i) => `<rect x="${X(i) - 38}" y="${Y(i) - 37}" width="76" height="74" rx="14" fill="#fff" stroke="#CFDDF5" stroke-width="2.4"/>${i < 7 ? (i % 4 < 3 ? `<path d="M${X(i) + 39} ${Y(i)}h12" stroke="#CFDDF5" stroke-width="5"/>` : '') : ''}` + (d.h.includes(i) ? '' : `<g transform="translate(${X(i)} ${Y(i)})">${sh(v)}</g>`)).join(''));
    const c = {}; d.h.forEach(i => { c[d.l[i]] = (c[d.l[i]] || 0) + 1; }); const cards = d.h.map(i => d.l[i]); d.ts.forEach((_, v) => { if (cards.length < 6 && (cards.length < d.h.length + 2 || !cards.includes(v))) cards.push(v); });
    btSlots(R, T, { holes: d.h.map(i => ({ x: X(i), y: Y(i), w: 74, h: 72, v: d.l[i] })), tray: [10, 196, 340, 124], cards: cards.map(v => ({ v, art: sh(v), lab: BTW[d.ts[v]] })), per: 6, cw: cards.length > 4 ? 56 : 74, w: 54, h: 52, bad: 'mausai', say: v => BTW[d.ts[v]], ok: () => R.win(`<span class="btshp">${d.l.map(v => `<svg viewBox="-32 -28 64 56">${sh(v)}</svg>`).join('')}</span>`, [BTT.dungthutu]) }); R.ask('mau');
  },
  why: d => ({ q: BTT.w_mau, pic: '', o: d.ts.map((t, v) => ({ t: BTW[t], h: `<svg viewBox="-32 -28 64 56" aria-hidden="true">${btShape(t, t === 'rect' ? 58 : 46, t === 'rect' ? 30 : 46, d.cs[v])}</svg><span>${BTW[t]}</span>`, ok: v === d.nx })) })
};
/* 9. Bảng số và tờ lịch */
BTX.bang = {
  ten: 'Bảng 100 ô', nha: 'bang', ic: () => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${-27 + i % 3 * 18}" y="${-27 + Math.floor(i / 3) * 18}" width="17" height="17" rx="3" fill="${i === 4 ? '#FFD34D' : '#fff'}" stroke="#2D7FF9" stroke-width="1.5"/>`).join('') + btTxt(0, 5, '?', 14),
  gen: s => { const r = rnd(0, 10 - s.r), c = rnd(0, 5), l = Array.from({ length: s.r * 5 }, (_, i) => (r + Math.floor(i / 5)) * 10 + c + i % 5 + 1); let h; do h = sample(l.map((_, i) => i), s.k).sort((a, b) => a - b); while (h.some(i => h.includes(i + 1) && i % 5 < 4) && s.r > 1 || h.includes(0)); return { l, h, r: s.r }; },
  start(R, d) {
    const ch = 56, T = R.stage(d.r * ch + 180, 'giay'), X = i => 40 + i % 5 * 70, Y = i => 16 + ch / 2 + Math.floor(i / 5) * ch;
    T.draw(`<rect x="3" y="9" width="354" height="${d.r * ch + 13}" rx="14" fill="#2D7FF9"/>` + d.l.map((v, i) => `<rect x="${X(i) - 33}" y="${Y(i) - 26}" width="66" height="52" rx="8" fill="${v % 10 ? '#fff' : '#FFF0B8'}"/>` + (d.h.includes(i) ? '' : btTxt(X(i), Y(i) + 11, v, 29))).join(''));
    btSlots(R, T, { holes: d.h.map(i => ({ x: X(i), y: Y(i), w: 64, h: 50, v: d.l[i] })), tray: [10, d.r * ch + 34, 340, 134], cards: d.h.map(i => ({ v: d.l[i], art: BTA.card(d.l[i], 64, 52, 0, 29) })), per: 4, cw: 80, ch: 64, w: 64, h: 54, sc: .94, bad: d.r > 1 ? 'bangsai' : 'bangsai1', say: v => v, ok: () => { const i = d.h.find(i => i % 5) || 1, v = d.l[i]; R.win(btEq(v - 1, '+', 1, '=', v) + (d.r > 1 ? '<br>' + btEq(d.l[1], '+', 10, '=', d.l[6]) : ''), d.r > 1 ? [BTT.bangket] : [v - 1, BTW.cong, 1, BTW.bang, v]); } }); R.ask('bang');
  },
  why: () => ({ q: BTT.w_bang, o: btO('w_bang1', 'w_bang2') })
};
BTX.lich = {
  ten: 'Tờ lịch', nha: 'lich', ic: () => `<rect x="-25" y="-24" width="50" height="48" rx="8" fill="#fff" stroke="#E5484D" stroke-width="2.5"/><path d="M-25 -16a8 8 0 0 1 8-8H17a8 8 0 0 1 8 8v5H-25Z" fill="#E5484D"/>${btTxt(0, 17, 12, 24)}`,
  gen: s => { const [y, m] = pick([[2026, 9], [2026, 10], [2026, 11], [2026, 12], [2027, 1], [2027, 2], [2027, 3], [2027, 4], [2027, 5]]), n = new Date(y, m, 0).getDate(), f = (new Date(y, m - 1, 1).getDay() + 6) % 7, k = s.k || 'thieu', t = rnd(3, n - 3); let h = k === 'thieu' ? sample(Array.from({ length: n - 4 }, (_, i) => i + 3), 3).sort((a, b) => a - b) : []; return { y, m, n, f, k, t, h, thu: (f + t - 1) % 7 }; },
  start(R, d) {
    const rows = Math.ceil((d.f + d.n) / 7), ch = 38, T = R.stage(66 + rows * ch + (d.k === 'thieu' ? 88 : 96), 'giay'), X = v => 27 + (d.f + v - 1) % 7 * 51, Y = v => 66 + ch / 2 + Math.floor((d.f + v - 1) / 7) * ch, all = Array.from({ length: d.n }, (_, i) => i + 1), emp = d.k === 'qm' ? [d.t - 1, d.t + 1] : d.h, by = 74 + rows * ch;
    T.draw(`<rect x="1" y="4" width="358" height="${66 + rows * ch}" rx="14" fill="#fff" stroke="#D5DEEF" stroke-width="2"/><path d="M1 18a14 14 0 0 1 14-14H345a14 14 0 0 1 14 14v20H1Z" fill="#E5484D"/>${btTxt(180, 29, `Tháng ${d.m} năm ${d.y}`, 19, '#fff')}${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((t, i) => btTxt(27 + i * 51, 58, t, 15, i > 5 ? '#E5484D' : '#55607A')).join('')}` + all.map(v => (d.k === 'qm' && v === d.t ? `<circle cx="${X(v)}" cy="${Y(v)}" r="17" fill="#FFE4E4" stroke="#E5484D" stroke-width="3"/>` : '') + (d.h.includes(v) ? '' : btTxt(X(v), Y(v) + 7, v, 20, (d.f + v - 1) % 7 > 5 ? '#E5484D' : '#1B2350'))).join(''));
    const ngay = v => [BTD[(d.f + v - 1) % 7], BTW.ngay, v, BTW.thang, d.m], eq = v => `<b>${BTD[(d.f + v - 1) % 7]}</b><span class="btp"><i>ngày</i><b>${v}</b><i>tháng</i><b>${d.m}</b></span>`;
    if (d.k === 'sao') {
      all.forEach(v => T.zone({ id: 'd' + v, ...btZ(X(v) - 25, Y(v) - 19, 50, 38), r: 8, v, lab: 'Ngày ' + v, slots: () => [[X(v), Y(v)]], sc: .62, can: () => v === d.t ? true : 'demlai' }));
      T.zone({ id: 'the', ...btZ(130, by + 6, 100, 78), off: true, art: btTray(130, by + 6, 100, 78), slots: () => [[180, by + 45]] }); const it = T.item({ z: 'the', v: 1, w: 60, h: 60, art: btPic('star', 56), lab: 'Ngôi sao' });
      R.nx = () => ({ it, z: T.z('d' + d.t) }); R.ask('lichsao', d.t);
      T.onput = () => { T.lock = true; const o = shuffle([d.thu, (d.thu + rnd(1, 3)) % 7, (d.thu + rnd(4, 6)) % 7]).map(v => ({ h: `<span>${BTD[v]}</span>`, ok: v === d.thu, wide: 1 })); R.nx = () => ({ btn: `#btbar [data-i="${o.findIndex(x => x.ok)}"]` }); R.choose(o, 'lichthusai', () => R.win(eq(d.t), ngay(d.t))); R.ask('lichthu'); }; return;
    }
    const card = (v, t) => d.k === 'qm' ? `<rect x="-46" y="-21" width="92" height="46" rx="12" fill="#1A5FCC"/><rect x="-46" y="-24" width="92" height="46" rx="12" fill="#fff" stroke="#2D7FF9" stroke-width="3"/>${btTxt(0, 6, t, 17)}` : BTA.card(v, 54, 46, 0, 26);
    if (d.k === 'qm') {
      all.forEach(v => T.zone({ id: 'd' + v, ...btZ(X(v) - 25, Y(v) - 19, 50, 38), r: 8, v: null, lab: 'Ngày ' + v, slots: () => [[X(v), Y(v)]], sc: .54, can: i => i.v === v ? true : 'qmsai' }));
      T.zone({ id: 'the', ...btZ(40, by + 6, 280, 78), off: true, art: btTray(40, by + 6, 280, 78), slots: btGrid(40, by + 6, 280, 78, 2, 120, 60) });
      shuffle([[d.t - 1, 'Hôm qua'], [d.t + 1, 'Ngày mai']]).forEach(([v, t]) => T.item({ z: 'the', v, w: 94, h: 50, art: card(v, t), lab: t }));
      R.nx = () => { const it = T.in('the')[0]; return it && { it, z: T.z('d' + it.v) }; }; T.onput = it => { T.fix(it); btSay(ngay(it.v)); if (!T.in('the').length) { T.lock = true; setTimeout(() => R.win(`<span class="btdy">${[['Hôm qua', -1], ['Hôm nay', 0], ['Ngày mai', 1]].map(([t, k]) => `<b>${t}<small>${BTD[(d.thu + k + 7) % 7]}, ngày ${d.t + k}</small></b>`).join('')}</span>`, [BTT.dungthutu]), 1500); } }; return R.ask('lichqm');
    }
    btSlots(R, T, { holes: d.h.map(v => ({ x: X(v), y: Y(v), w: 46, h: 34, v })), tray: [20, by + 4, 320, 70], cards: d.h.map(v => ({ v, art: card(v) })), per: 3, cw: 96, w: 58, h: 50, sc: .7, bad: 'lichsai', say: v => ngay(v), ok: () => R.win(eq(d.h[2]), ngay(d.h[2])) }); R.ask('lich');
  },
  why: () => ({ q: BTT.w_lich, o: btO('w_lich1', 'w_lich2') })
};
