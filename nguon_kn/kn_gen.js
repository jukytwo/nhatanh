/* --- Bộ sinh câu hỏi bù mục tiêu Maths. Mỗi câu cùng dạng với các bộ sinh G.* của app --- */
const KN_CHU = { red: T('đỏ', 'red'), blue: T('xanh', 'blue'), yellow: T('vàng', 'yellow'), circle: T('tròn', 'circle'), square: T('vuông', 'square'), triangle: T('tam giác', 'triangle') };
const knSo = (a, lo, hi, n) => numOpts(a, lo, hi, n || 3).sort((x, y) => x - y).map(v => O(v));
/* m1-01b: nhìn nhanh. Hình bị che, nghe xong đề thì hiện một lúc rồi che lại. Bấm Nghe lại thì được xem lại */
const knThe = (hinh, mo) => `<div class="knq${mo ? ' mo' : ''}"><div class="knm">${hinh}</div><div class="knc" aria-hidden="true"><span class="emo">👀</span></div></div>`;
let knTok = 0;
function knChop(ms) {
  const q = $('.qvis .knq'), my = ++knTok; if (!q || q.classList.contains('mo') && q.dataset.dem) return Promise.resolve();
  q.classList.add('mo');
  return new Promise(r => setTimeout(() => { if (my === knTok && q.isConnected && !q.dataset.dem) { q.classList.remove('mo'); $('.knc', q).innerHTML = '<b>?</b>'; } r(); }, ms));
}
/* chạm từng chấm để đếm khi hình đã mở lại */
document.addEventListener('click', e => {
  const d = e.target.closest && e.target.closest('.knq[data-dem="tay"] .knd'); if (!d || d.classList.contains('on')) return;
  const n = $$('.knd.on', d.closest('.knq')).length + 1; d.classList.add('on'); $('text', d).textContent = n; Speech.say([{ t: String(n), lang: CUR && CUR.L || 'vi' }]);
});
/* trả lời đúng thì mở hình ra cho bé xem lại */
ACT.ans = (f => function (el) { const r = f.apply(this, arguments), q = $('.qvis .knq:not([data-dem])'); if (q && el.classList.contains('right')) { q.dataset.dem = '1'; q.classList.add('mo'); } knDungGoiY(); return r; })(ACT.ans);
/* câu vị trí xếp ô theo chỗ đứng nên thứ tự nút khác thứ tự phương án: gợi ý của app sáng nhầm con vật, chuyển về đúng con */
function knDungGoiY() {
  const bs = $$('.scene [data-act="ans"]');
  bs.forEach((b, i) => {
    if (!b.classList.contains('hintme') || b.dataset.knh) return;
    b.classList.toggle('hintme', false); const t = bs.find(x => +x.dataset.i === i); if (t) { t.classList.add('hintme'); t.dataset.knh = '1'; }
  });
}
G.knnhin = () => {
  const k = pick(['xx', 'xx', 'tay', 'k5', 'k10', 'k10', 'nhom']), n = Math.random() < .06 ? 0 : k === 'xx' ? rnd(1, 6) : k === 'tay' ? rnd(1, 10) : k === 'k5' ? rnd(1, 5) : k === 'k10' ? rnd(3, 10) : rnd(3, 8);
  const h = knVe(n ? k : 'k10', n), tay = n && k === 'tay';
  return { key: 'kn' + (n ? k : 0) + n, t: tay ? T('Bàn tay giơ mấy ngón? Nhìn thôi, không đếm nhé!', 'How many fingers? Just look!') : T('Có mấy chấm? Nhìn thôi, không đếm nhé!', 'How many dots? Just look!'), vis: knThe(h), opts: knSo(n, 0, 10), a: n, play: () => knChop(2000),
    help: knThe(h, true).replace('class="knq mo"', 'class="knq mo" data-dem="tay"'), hint: tay ? T('Mình cùng đếm lại nhé.', 'Count them all together.') : T('Mình cùng đếm lại nhé.', 'Touch each one and count out loud.') };
};
/* m1-14b: quy luật AB, AAB, ABB, ABC */
G.knmau = (p, c) => {
  const kieu = pick(Object.keys(KN_MAU_KIEU)), u = KN_MAU_KIEU[kieu], v = pick(KN_VAT)(), r = Math.random(), hint = T('Bé tìm nhóm hình lặp đi lặp lại nhé.', 'Find the part that repeats.');
  const o1 = k => O(k, knSvg(60, 60, v[k](30, 30, 56)));
  if (r < .3) {
    const khac = Object.keys(KN_MAU_KIEU).filter(k => k !== kieu && !(/^a(ab|bb)$/.test(kieu) && /^a(ab|bb)$/.test(k))), ks = shuffle(sample(khac, 2).concat(kieu)), kho = shuffle(KN_VAT.slice()), vo = kho.map(f => f());
    return { key: 'kmg' + kieu, t: T('Dãy nào có cùng quy luật với dãy này?', 'Which one has the same pattern?'), vis: knBox(knDay(v, kieu, 6, -1)), opts: ks.map((k, i) => O(k, knDay(vo[i], k, 6, -1))), a: kieu, lay: 'wide', hint, help: knBox(knDay(v, kieu, 6, -1, true)) };
  }
  const giua = r > .72, m = u.length, n = giua ? (m === 2 ? 7 : 9) : 2 * m + 1 + rnd(0, m - 1), hoi = giua ? rnd(m, 2 * m - 1) : n - 1, a = u[hoi % m];
  return { key: 'km' + kieu + n + hoi, t: giua ? T('Hình nào còn thiếu?', 'Which one is missing?') : T('Tiếp theo là gì?', 'What comes next?'), vis: knBox(knDay(v, kieu, n, hoi)), opts: shuffle([0, 1, 2]).map(o1), a, lay: 'pic', hint, help: knBox(knDay(v, kieu, n, hoi, true)) };
};
/* m1-14a: quay nửa vòng, một phần tư vòng */
G.knxoay = (p, c) => {
  const nua = Math.random() < .45, d = nua ? 180 : pick([90, -90]), g = nua ? pick([0, 90, 180, 270]) : c.i < 5 ? 0 : pick([0, 0, 90, 270]), a = (g + d + 360) % 360;
  const nhieu = nua ? sample([0, 90, 180, 270].filter(x => x !== a), 2) : [(g - d + 360) % 360, pick([g, (g + 180) % 360])];
  const cau = nua ? T('Tên lửa quay nửa vòng.', 'The rocket makes a half turn.') : d > 0 ? T('Tên lửa quay sang phải một phần tư vòng.', 'The rocket makes a quarter turn to the right.') : T('Tên lửa quay sang trái một phần tư vòng.', 'The rocket makes a quarter turn to the left.');
  return { key: 'kx' + g + '_' + d, t: T(cau.vi + ' Bây giờ mũi tên lửa chỉ hướng nào?', cau.en + ' Which way does it point now?'), vis: knQuay(g, d), help: knQuay(g, d, true), opts: shuffle([a, ...nhieu]).map(x => O(x, knSvg(100, 100, knTen(50, 50, 92, x)))), a, lay: 'pic', hint: T('Bé đứng lên, quay người giống như tên lửa nhé.', 'Stand up and turn like the rocket.') };
};
/* m1-14a: đi theo chỉ dẫn */
const KN_QUA = ['🍎', '⚽', '🎈', '🎁', '🍦', '🌸', '🍌', '🚗'];
G.knduong = () => {
  const f1 = rnd(1, 3), f2 = rnd(1, 2), s = pick([1, -1]), e = sample(KN_QUA, 3), dich = { c: 2 + s * f2, r: 3 - f1 }, r2 = pick([1, 2, 3].filter(x => x !== f1));
  const vat = [{ e: e[0], ...dich }, { e: e[1], c: 2 - s * f2, r: 3 - f1 }, { e: e[2], c: 2 + s * f2, r: 3 - r2 }], buoc = n => T(`Tiến lên ${n} bước.`, `Go forwards ${n} ${n === 1 ? 'step' : 'steps'}.`), re = s > 0 ? T('Rẽ phải.', 'Turn right.') : T('Rẽ trái.', 'Turn left.');
  const cau = l => `${buoc(f1)[l]} ${re[l]} ${buoc(f2)[l]}`, lenh = `<div class="knlenh">${knLenh('len', f1)}${knLenh(s > 0 ? 'phai' : 'trai')}${knLenh('len', f2)}</div>`, dg = [[2, 3], [2, 3 - f1], [dich.c, dich.r]];
  return { key: 'kd' + f1 + s + f2, t: T('Rô-bốt gặp gì?', 'What does the robot find?'), s: T(cau('vi') + ' Rô-bốt gặp gì?', cau('en') + ' What does the robot find?'), vis: lenh + knBox(knLuoi(vat)), help: lenh + knBox(knLuoi(vat, dg)), opts: shuffle(e).map(x => O(x, `<span class="emo">${x}</span>`)), a: e[0], lay: 'pic', hint: T('Bé đi từng bước một nhé.', 'Take one step at a time.') };
};
/* m1-13b: chọn dụng cụ đo, nóng lạnh, ca đong, cân thăng bằng */
const KN_DO = [
  { a: 'scales', e: ['🍉', '🎒', '🎃'], t: T('Muốn biết đồ vật nặng bao nhiêu thì dùng dụng cụ nào?', 'Which tool do we use to measure how heavy it is?') },
  { a: 'ruler', e: ['✏️', '🥕', '🧣'], t: T('Muốn biết đồ vật dài bao nhiêu thì dùng dụng cụ nào?', 'Which tool do we use to measure how long it is?') },
  { a: 'thermometer', e: ['🍲', '☕', '🤒'], t: T('Muốn biết nóng bao nhiêu thì dùng dụng cụ nào?', 'Which tool do we use to measure how hot it is?') },
  { a: 'jug', e: ['💧', '🥛'], t: T('Muốn đong nước thì dùng dụng cụ nào?', 'Which tool do we use to measure water?') }
];
const KN_DUNG = { ruler: T('thước', 'ruler'), scales: T('cái cân', 'scales'), jug: T('ca đong', 'jug'), thermometer: T('nhiệt kế', 'thermometer') };
G.kndo = (p, c) => {
  const r = Math.random(), L = c.L;
  if (r < .46) {
    const q = pick(KN_DO), e = q.a === 'jug' ? '💧' : pick(q.e);
    return { key: 'kq' + q.a + e, t: q.t, vis: `<span class="emo knto">${e}</span>`, opts: shuffle([q.a, ...sample(Object.keys(knDung).filter(k => k !== q.a), 2)]).map(k => O(k, `${knSvg(100, 100, knDung[k]())}<span class="wl knw">${KN_DUNG[k][L]}</span>`, null, 'col')), a: q.a, lay: 'pic', hint: T('Thước để đo dài, cái cân để cân nặng, ca để đong nước, nhiệt kế để đo nóng lạnh.', 'A ruler is for long things, scales are for heavy things, a jug is for water, a thermometer is for hot and cold.') };
  }
  if (r < .62) {
    const nong = Math.random() < .5, d = nong ? rnd(33, 40) : rnd(0, 7);
    return { key: 'kn' + d, t: T('Nóng hay lạnh?', 'Is it hot or cold?'), vis: knNhiet(d), opts: [O('hot', `<span class="emo">☀️</span><span class="wl">${L === 'en' ? 'hot' : 'nóng'}</span>`, null, 'col'), O('cold', `<span class="emo">❄️</span><span class="wl">${L === 'en' ? 'cold' : 'lạnh'}</span>`, null, 'col')], a: nong ? 'hot' : 'cold', lay: 'pic', hint: T('Vạch đỏ lên cao là nóng, xuống thấp là lạnh.', 'When the red line is high, it is hot.') };
  }
  if (r < .82) { const n = rnd(1, 6); return { key: 'kj' + n, t: T('Nước trong ca lên tới vạch số mấy?', 'Which number does the water reach?'), vis: knCaDong(n), opts: knSo(n, 1, 6), a: n, hint: T('Bé nhìn xem mặt nước ở cao hay ở thấp.', 'Look how high the water is.') }; }
  const n = rnd(2, 8);
  return { key: 'kc' + n, t: T('Gấu bông nặng bằng mấy khối vuông?', 'How many cubes weigh the same as the teddy?'), vis: knCan(n), opts: knSo(n, 1, 10), a: n, hint: T('Mình cùng đếm lại nhé.', 'Touch each one and count out loud.') };
};
/* m1-05b: cốc đầy, một nửa, vơi, rỗng */
const KN_COC = { full: [1, T('đầy nước', 'full')], half: [.5, T('còn một nửa', 'half full')], low: [.17, T('gần hết nước', 'nearly empty')], empty: [0, T('rỗng', 'empty')] };
G.kncoc = () => {
  if (Math.random() < .6) {
    const k = pick(['full', 'half', 'low', 'low', 'empty']), ks = shuffle([k, ...sample(Object.keys(KN_COC).filter(x => x !== k), 2)]);
    return { key: 'cup' + k, t: T(`Chạm vào cái cốc ${KN_COC[k][1].vi}.`, `Touch the ${KN_COC[k][1].en} cup.`), opts: ks.map(x => O(x, knCoc(KN_COC[x][0]))), a: k, lay: 'pic', hint: T('Cốc đầy thì nước lên tới miệng cốc. Cốc rỗng thì không có giọt nước nào.', 'A full cup has water to the top. An empty cup has none.') };
  }
  const nhieu = Math.random() < .5, vs = sample([.12, .34, .56, .78, 1], 3);
  return { key: 'kw' + nhieu + vs.join(), t: nhieu ? T('Cốc nào có nhiều nước nhất?', 'Which cup has the most water?') : T('Cốc nào có ít nước nhất?', 'Which cup has the least water?'), opts: vs.map(v => O(v, knCoc(v))), a: nhieu ? Math.max(...vs) : Math.min(...vs), lay: 'pic', hint: T('Bé nhìn xem mặt nước ở cao hay ở thấp.', 'Look how high the water is.') };
};
/* m1-16a: sơ đồ Venn và bảng Carroll. a: chỉ đúng màu, b: chỉ đúng hình, ab: đúng cả hai, o: không đúng cái nào */
const knVung = (it, m, h) => it.m === m ? (it.h === h ? 'ab' : 'a') : it.h === h ? 'b' : 'o';
G.knloai = (p, c) => {
  const M = ['red', 'blue', 'yellow'], H = ['circle', 'square', 'triangle'], m = pick(M), h = pick(H), venn = Math.random() < .55, tat = shuffle(M.flatMap(x => H.map(y => ({ m: x, h: y }))));
  const Vg = ['a', 'ab', 'b', 'o'], to = pick(Vg), theo = k => tat.filter(x => knVung(x, m, h) === k), it = theo(to)[0], ds = {}, ve = venn ? knVenn : knCarroll;
  /* vùng ab chỉ có đúng một loại hình nên khi hỏi vùng đó thì để trống */
  const hoiHinh = Math.random() < .45, sai = hoiHinh ? sample(Vg.filter(k => k !== to), 2).map(k => theo(k)[0]) : [];
  Vg.forEach(k => { if (hoiHinh && k === to) return; const x = theo(k).filter(y => y !== it && !sai.includes(y)).slice(0, k === 'o' && venn ? 1 : 2); if (x.length) ds[k] = x; });
  const hint = T('Bé xem màu trước, rồi xem hình sau nhé.', 'Look at the colour, then look at the shape.');
  if (hoiHinh) {
    return { key: 'kl' + venn + to + m + h, t: T('Hình nào đặt vào chỗ dấu hỏi?', 'Which shape goes where the question mark is?'), vis: ve(m, h, ds, to, c.L), opts: shuffle([it, ...sai]).map(x => O(x.m + ' ' + x.h, knSvg(100, 100, knHinh(x, 50, 50, 92)))), a: it.m + ' ' + it.h, lay: 'pic', hint };
  }
  const dung = (ok, hinh) => `<span class="${ok ? 'co' : 'kh'}">${knSvg(32, 32, hinh)}<b>${ok ? '✓' : '✗'}</b></span>`;
  const dau = g => `<div class="knit">${knSvg(100, 100, knHinh(it, 50, 50, 96))}${g ? dung(it.m === m, knGiot(m, 16, 16, 12)) + dung(it.h === h, knVenh(h, 16, 16, 28)) : ''}</div>`, sd = ve(m, h, ds, null, c.L);
  return { key: 'kv' + venn + to + m + h, t: T('Đặt hình này vào đâu?', 'Where does this shape go?'), vis: dau(false) + sd, help: dau(true) + sd, opts: shuffle([to, ...sample(Vg.filter(k => k !== to), 2)]).map(k => O(k, (venn ? knVennNho : knCarNho)(k, m, h))), a: to, lay: 'pic', hint };
};
/* m1-06b: thứ nhất đến thứ mười */
const KN_THU = [T('thứ nhất', 'first'), T('thứ hai', 'second'), T('thứ ba', 'third'), T('thứ tư', 'fourth'), T('thứ năm', 'fifth'), T('thứ sáu', 'sixth'), T('thứ bảy', 'seventh'), T('thứ tám', 'eighth'), T('thứ chín', 'ninth'), T('thứ mười', 'tenth')];
const KN_THU_SO = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
G.knthutu = (p, c) => {
  const r = Math.random(), n = r > .9 ? rnd(6, 10) : 10, an = sample(ANIM, n), k = r > .9 ? n - 1 : Math.random() < .72 ? rnd(5, 9) : rnd(0, 4), hint = T('Bé đếm từ lá cờ: thứ nhất, thứ hai, thứ ba.', 'Count from the flag: first, second, third.');
  const gan = sample([k - 2, k - 1, k + 1, k + 2].filter(x => x >= 0 && x < n), 2), help = knHang(an, -1, true);
  if (r > .55 && r <= .9) return { key: 'ktv' + k, t: T('Con vật trong ô vàng đứng thứ mấy?', 'Which place is the animal in the yellow box?'), vis: knHang(an, k), help: knHang(an, k, true), opts: [k, ...gan].sort((x, y) => x - y).map(x => O(x, c.L === 'en' ? `<b class="knth">${KN_THU_SO[x]}</b> ${KN_THU[x].en}` : KN_THU[x].vi, KN_THU[x])), a: k, lay: 'txt', hint };
  const opts = shuffle([k, ...gan]).map(x => O(x, `<span class="emo">${an[x].e}</span>`));
  if (r > .9) return { key: 'ktc' + n, t: T('Con vật nào đứng cuối cùng?', 'Which animal is last?'), vis: knHang(an), help, opts, a: k, lay: 'pic', hint };
  return { key: 'kt' + k, t: T(`Chạm vào con vật ${KN_THU[k].vi}, tính từ lá cờ.`, `Touch the ${KN_THU[k].en} animal. Start at the flag.`), vis: knHang(an), help, opts, a: k, lay: 'pic', hint };
};
Object.assign(GEN_NAME, { knnhin: T('Nhìn nhanh', 'Quick look'), knmau: T('Dãy có quy luật', 'Patterns'), knxoay: T('Quay', 'Turns'), knduong: T('Đi theo chỉ dẫn', 'Follow directions'), kndo: T('Dụng cụ đo', 'Measuring tools'), kncoc: T('Đầy và rỗng', 'Full and empty'), knloai: T('Phân loại', 'Sorting'), knthutu: T('Thứ tự', 'First to tenth') });
Object.assign(GEN_IC, { knnhin: '👀', knmau: '📿', knxoay: '🚀', knduong: '🤖', kndo: '🌡️', kncoc: '🥛', knloai: '⭕', knthutu: '🏁' });
/* Bài nào học bộ sinh nào. Mảng thứ hai là các dạng sẵn có của bài được giữ lại */
const KN_BAI = { 'm1-01b': [['knnhin', 'knnhin'], ['dem']], 'm1-05b': [['kncoc'], ['nangnhe']], 'm1-06b': [['knthutu', 'knthutu'], ['vitri']], 'm1-13b': [['kndo', 'kndo'], ['dodai']], 'm1-14a': [['knxoay', 'knduong'], ['vitri']], 'm1-14b': [['knmau', 'knmau'], ['thutu']], 'm1-16a': [['knloai'], ['thongke']] };
lessonGens = (f => function (l) {
  const g = f.apply(this, arguments), b = l && KN_BAI[l.id]; if (!b) return g;
  return b[0].map(k => ({ k })).concat(g.filter(x => b[1].includes(x.k)));
})(lessonGens);
