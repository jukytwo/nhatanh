/* ---------- Luyện thi Starters: tranh cho Đọc viết và Nói. Nhân vật và đồ vật dùng chung nét với TA (tranh truyện của app); vật mới vẽ thêm ở đây.
   Mỗi hình đứng trên mốc (0,0) ở giữa chân. Số lượng, màu, vị trí nằm trong STB.D; tranh vẽ từ đó và câu hỏi, đáp án cũng tính từ đó. ---------- */
const STB = (() => {
  const C = (x, y, r, f, m) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${m || ''}/>`;
  const E = (x, y, a, b, f, m) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${m || ''}/>`;
  const R = (x, y, w, h, r, f, m) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${m || ''}/>`;
  const P = (d, f, m) => `<path d="${d}" fill="${f}"${m || ''}/>`;
  const L = (d, s, w, m) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${m || ''}/>`;
  const G = (x, y, s, h, r) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s}${typeof s === 'string' ? '' : ' ' + s})">${h}</g>`;
  const INK = '#2B2540', bong = w => E(0, 0, w, 5, 'rgba(30,30,70,.13)'), T = (k, o) => TA.A[k](o || {});
  let sid = 0;

  /* ----- màu: tên tiếng Anh dùng trong câu hỏi, mã màu dùng để tô ----- */
  const MAU = { blue: ['#3D86EE', '#6BA6F7', '#2B68C4'], red: ['#E5484D', '#F47A7E', '#B8323A'], green: ['#2FA65A', '#5FC486', '#1E7F42'], yellow: ['#FFC933', '#FFE07A', '#D99E12'], brown: ['#A9713F', '#C98A4E', '#7A4B22'], white: ['#FFFFFF', '#F4F6FB', '#D5DEEF'] };
  const MAU_VI = { blue: 'màu xanh dương', red: 'màu đỏ', green: 'màu xanh lá', yellow: 'màu vàng', brown: 'màu nâu', white: 'màu trắng' };
  const SO = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const SO_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];

  /* ----- vật mới ----- */
  const V = {
    lemon: () => P('M-38 -28Q-30 -34 -27 -42Q-8 -60 14 -52Q30 -46 33 -34Q38 -29 40 -26Q38 -20 32 -18Q24 -2 2 -1Q-20 -1 -28 -17Q-34 -21 -38 -28Z', '#FFD93B') + P('M-28 -17Q-20 -1 2 -1Q24 -2 32 -18Q14 -8 -4 -10Q-18 -11 -28 -17Z', '#EDBE1E') + E(-6, -43, 11, 4.5, 'rgba(255,255,255,.6)', ' transform="rotate(-14 -6 -43)"') + [[8, -30], [18, -36], [-12, -24], [2, -20], [20, -24], [-18, -33]].map(p => C(p[0], p[1], 1.2, '#E0AE12')).join('') + P('M-26 -42Q-34 -60 -14 -62Q-12 -48 -26 -42Z', '#4FB04F') + L('M-26 -43Q-22 -52 -16 -59', '#2F8A3A', 1.6),
    orange: () => C(0, -20, 20, '#FF9226') + P('M-17 -10Q-10 0 0 0Q14 0 19 -14Q8 -4 -17 -10Z', '#E97508') + E(-7, -30, 6, 3.4, 'rgba(255,255,255,.55)', ' transform="rotate(-24 -7 -30)"') + P('M0 -39Q6 -52 19 -47Q14 -36 0 -39Z', '#3FA64B') + C(0, -39, 2.4, '#5E7A2A') + [[6, -24], [11, -16], [-4, -14], [2, -9], [-11, -20]].map(p => C(p[0], p[1], 1, '#E07A10')).join(''),
    shoes: o => { const c = MAU[(o && o.c) || 'red'], s = P('M-24 -30Q-22 -34 -16 -33L-4 -32Q0 -22 12 -18Q26 -14 27 -5L-25 -5Q-27 -18 -24 -30Z', c[0]) + P('M10 -19Q27 -14 27 -5L6 -5Q4 -13 10 -19Z', '#fff') + R(-27, -6, 56, 7, 3.5, '#fff', ' stroke="#C9D3E6" stroke-width="1.4"') + P('M-24 -30Q-22 -34 -16 -33L-4 -32Q-4 -29 -6 -28L-24 -27Z', c[2]) + L('M-7 -26L1 -30M-3 -21L6 -25M3 -17L11 -21', '#fff', 2.6) + L('M-20 -17Q-14 -12 -12 -8', c[1], 3); return bong(46) + G(-16, -9, 1, s) + G(14, 0, 1, s); },
    socks: () => bong(34) + G(-16, -3, 1, T('sock', { c: '#2D7FF9' })) + G(10, 0, 1, T('sock', { c: '#2D7FF9' })),
    guitar: () => R(-4, -104, 8, 58, 2, '#7A4B22') + P('M-7 -122L7 -122L8 -102L-8 -102Z', '#5A3416') + [-118, -112, -106].map(y => C(-10, y, 2.4, '#C9D3E6') + C(10, y, 2.4, '#C9D3E6')).join('') + P('M0 -56Q18 -58 18 -44Q17 -36 22 -30Q30 -20 24 -9Q17 0 0 0Q-17 0 -24 -9Q-30 -20 -22 -30Q-17 -36 -18 -44Q-18 -58 0 -56Z', '#E08A35') + P('M0 -52Q14 -54 14 -44Q13 -35 18 -28Q25 -19 20 -11Q14 -4 0 -4Q-14 -4 -20 -11Q-25 -19 -18 -28Q-13 -35 -14 -44Q-14 -54 0 -52Z', '#F5B062') + C(0, -34, 8, '#5A3416') + C(0, -34, 9.6, 'none', ' stroke="#C2702B" stroke-width="1.6"') + R(-10, -15, 20, 5, 2, '#5A3416') + L('M-2.4 -104L-2.4 -13M0 -104L0 -13M2.4 -104L2.4 -13', '#FFF6E2', .8) + L('M-4 -92L4 -92M-4 -82L4 -82M-4 -72L4 -72M-4 -63L4 -63', '#D9B27C', 1),
    bike: () => E(0, 0, 62, 5, 'rgba(30,30,70,.13)') + [-34, 34].map(x => `<circle cx="${x}" cy="-23" r="21" fill="rgba(255,255,255,.6)" stroke="${INK}" stroke-width="5"/>` + [0, 45, 90, 135].map(a => { const c = 19 * Math.cos(a / 57.2958), s = 19 * Math.sin(a / 57.2958); return `<path d="M${(x - c).toFixed(1)} ${(-23 - s).toFixed(1)}L${(x + c).toFixed(1)} ${(-23 + s).toFixed(1)}" stroke="#B7C2D6" stroke-width="1.3"/>`; }).join('') + C(x, -23, 3.6, '#7F92B5')).join('') + L('M-34 -23L-16 -52L20 -52L-2 -23Z', '#E5484D', 5.5) + L('M-2 -23L-20 -62M34 -23L18 -64', '#E5484D', 5.5) + P('M-33 -66Q-20 -72 -8 -66Q-8 -61 -16 -61L-28 -61Q-34 -61 -33 -66Z', INK) + L('M18 -64L16 -72Q24 -78 32 -72', '#7F92B5', 4.4) + L('M27 -75L33 -71', INK, 6) + C(-2, -23, 7, '#FFC933') + C(-2, -23, 2.6, INK) + L('M-2 -23L6 -11', '#7F92B5', 3.4) + R(1, -12, 13, 4.4, 2, INK),
    icecream: () => P('M-8 -20L8 -20L0 4Z', '#E9A955') + L('M-5 -14L2 -2M5 -14L-2 -2', '#C5802F', 1.2) + C(-4.5, -23, 7, '#FF9DB8') + C(5, -23, 7, '#FFF3D6') + C(0, -31, 7.4, '#8A5432') + C(2, -39, 2.8, '#E5484D') + E(-3, -34, 2, 1.2, 'rgba(255,255,255,.6)'),
    /* xe tải thùng hở, đầu xe bên phải. mặt thùng ở y = -34 */
    lorry: o => { const c = MAU[(o && o.mau) || 'red']; return E(0, 0, 66, 5, 'rgba(30,30,70,.15)') + R(-62, -25, 122, 9, 3, '#4B5C80') + R(-64, -35, 82, 12, 2, c[2]) + R(-64, -38, 82, 5, 2, c[1]) + R(-64, -50, 5, 16, 2, c[0]) + P('M20 -66Q20 -70 24 -70L44 -70Q49 -70 51 -66L60 -44Q63 -42 63 -38L63 -18L20 -18Z', c[0]) + P('M28 -63L43 -63Q46 -63 47 -60L53 -45L28 -45Z', '#CDEBFF') + P('M34 -63L40 -63L33 -45L28 -45L28 -48Z', 'rgba(255,255,255,.7)') + L('M27 -36L33 -36', '#fff', 2.6) + R(56, -34, 7, 7, 2.5, '#FFE07A') + R(56, -20, 9, 5, 2, '#C9D3E6') + [-40, 40].map(x => C(x, -11, 12, INK) + C(x, -11, 5.4, '#C9D3E6') + C(x, -11, 2, '#7F92B5')).join(''); },
    house: () => E(0, 0, 60, 5, 'rgba(30,30,70,.13)') + R(24, -100, 13, 30, 1, '#B9603F') + R(22, -103, 17, 5, 1.5, '#8F4529') + R(-46, -58, 92, 58, 2, '#FFF3D9') + R(-46, -8, 92, 8, 0, '#E9CFA0') + P('M-58 -56L0 -98L58 -56Z', '#EE7B4A') + P('M-58 -56L58 -56L54 -51L-54 -51Z', '#C85B2E') + L('M-34 -66L34 -66M-20 -76L20 -76M-7 -86L7 -86', 'rgba(255,255,255,.28)', 2) + R(-11, -40, 22, 40, 3, '#3D86EE') + R(-7, -35, 14, 13, 2, '#CDEBFF') + C(7, -16, 1.8, '#FFE07A') + [-31, 31].map(x => R(x - 10, -40, 20, 20, 2, '#fff') + R(x - 8, -38, 16, 16, 1, '#A9DCFF') + L(`M${x} -38L${x} -22M${x - 8} -30L${x + 8} -30`, '#fff', 2)).join(''),
    ears: () => { const s = '#F9CFA6', d = '#E9A97E', t = P('M-6 -58Q-30 -70 -34 -44Q-36 -26 -24 -14Q-18 0 -8 -4Q-1 -8 -4 -20Z', s) + L('M-9 -50Q-25 -58 -27 -42Q-27 -28 -19 -22', d, 3.6) + L('M-10 -40Q-19 -40 -16 -30Q-10 -24 -12 -14', d, 3.2); return G(-8, 0, 1, t) + `<g transform="translate(8 0) scale(-1 1)">${t}</g>`; },
    legs: () => { const t = R(-9, -88, 18, 40, 5, '#2D7FF9') + R(-9, -53, 18, 5, 2, '#1F5FC4') + P('M-7 -48L7 -48Q8 -34 6 -10L-6 -10Q-8 -34 -7 -48Z', '#F9CFA6') + E(0, -36, 3.4, 2.2, '#EDB489') + P('M-9 -12L8 -12Q20 -10 21 -1L-9 -1Z', '#F9CFA6') + [12, 16, 19.5].map(x => L(`M${x} -6L${x} -3`, '#E3A273', 1.3)).join(''); return bong(30) + G(-17, 0, 1, t) + G(10, 0, 1, t); },
    fruit: () => G(-20, -24, .8, V.orange()) + G(22, -22, .8, V.orange()) + G(2, -26, .85, T('apple')) + G(18, -22, 1, T('banana'), -12) + P('M-42 -30L42 -30Q38 0 14 0L-14 0Q-38 0 -42 -30Z', '#5AA9F7') + P('M-42 -30L42 -30L41 -24L-41 -24Z', '#8CC6FF') + R(-16, -3, 32, 5, 2.5, '#2B68C4') + [-24, -8, 8, 24].map(x => C(x, -14, 3, '#fff')).join(''),
    water: () => P('M-20 -64L20 -64L15 -2Q15 0 12 0L-12 0Q-15 0 -15 -2Z', 'rgba(255,255,255,.85)', ' stroke="#A9C4E4" stroke-width="2.4"') + P('M-17.6 -48Q-8 -53 0 -48Q9 -43 17.6 -48L13.6 -4Q13.4 -2.4 12 -2.4L-12 -2.4Q-13.4 -2.4 -13.6 -4Z', '#6EC1FF') + P('M-17.6 -48Q-8 -53 0 -48Q9 -43 17.6 -48Q8 -40 0 -44Q-9 -48 -17.6 -48Z', '#A9DEFF') + L('M-11 -38L-8.6 -12', 'rgba(255,255,255,.75)', 3.4) + C(4, -30, 2, 'rgba(255,255,255,.8)') + C(8, -19, 1.6, 'rgba(255,255,255,.8)') + C(2, -13, 1.4, 'rgba(255,255,255,.8)'),
    zoo: () => E(0, 0, 60, 5, 'rgba(30,30,70,.13)') + G(-24, -4, .7, T('giraffe')) + G(22, -4, .58, T('elephant')) + [-52, 52].map(x => R(x - 5, -84, 10, 84, 2, '#A9713F') + R(x - 7, -88, 14, 6, 2, '#7A4B22')).join('') + R(-54, -108, 108, 26, 6, '#2FA65A') + `<text x="0" y="-88" text-anchor="middle" font-size="21" font-weight="900" letter-spacing="3" fill="#fff" font-family="var(--font)">ZOO</text>` + [-40, -28, -16, -4, 8, 20, 32, 42].map(x => R(x - 2, -26, 4, 26, 2, '#C98A4E')).join('') + R(-48, -20, 96, 4, 2, '#C98A4E') + R(-48, -10, 96, 4, 2, '#C98A4E'),
    photos: () => { const f = (h, b) => R(-27, -62, 54, 62, 3, '#fff', ' stroke="#C9D3E6" stroke-width="1.6"') + R(-22, -57, 44, 42, 2, b) + h; return G(-15, -6, 1, f(R(-22, -28, 44, 13, 0, '#8FCF72') + G(0, -17, .46, T('dog')), '#BDE6FF'), -10) + G(17, 0, 1, f(R(-22, -28, 44, 13, 0, '#7CC86A') + G(-1, -17, .36, T('anna')), '#FFE9B8'), 8); }
  };

  /* người của TA bỏ hai tay sẵn có, để vẽ tay cầm đồ. tay(): hai cánh tay từ vai tới bàn tay; ban(): hai bàn tay, vẽ sau đồ vật */
  const boTay = h => h.replace(/<path d="M-?13 -46Q[^"]*"[^>]*\/>/g, '').replace(/<circle [^>]*r="4\.6"[^>]*\/>/g, '');
  const tay = (c, a, b, x, y) => L(`M-13 -46Q${(a - 13) / 2 - 7} ${(b - 46) / 2 + 6} ${a} ${b}`, c, 8) + L(`M13 -46Q${(x + 13) / 2 + 7} ${(y - 46) / 2 + 6} ${x} ${y}`, c, 8);
  const ban2 = (a, b, x, y) => C(a, b, 4.8, '#F9CFA6') + C(x, y, 4.8, '#F9CFA6');
  /* ----- người ngồi ghế: nửa trên của người, đùi và chân thòng xuống ----- */
  function ngoi(k, o, s) {
    const id = 'stbn' + (++sid), c = o.top;
    return `<g transform="scale(${s})"><clipPath id="${id}"><rect x="-60" y="-130" width="120" height="104"/></clipPath><g clip-path="url(#${id})">${boTay(TA.A[k](o))}</g>` +
      R(-10.5, -16, 8, 24, 3.5, '#F9CFA6') + R(2.5, -16, 8, 24, 3.5, '#F9CFA6') + E(-7, 9, 8.6, 4.6, '#7A4326') + E(7, 9, 8.6, 4.6, '#7A4326') + P('M-21 -34Q0 -40 21 -34Q26 -20 22 -8Q0 -3 -22 -8Q-26 -20 -21 -34Z', c) + P('M-22 -8Q0 -3 22 -8L21 -12Q0 -7 -21 -12Z', 'rgba(0,0,0,.13)') + '</g>';
  }
  const troi = (a, b, w, h) => { const i = 'stbt' + (++sid); return `<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${i})"/>`; };
  const may = (x, y, s) => G(x, y, s, E(0, 0, 26, 11, '#fff') + C(-10, -8, 11, '#fff') + C(8, -11, 14, '#fff'));
  const hoa = (x, y, c, s) => G(x, y, s || 1, L('M0 0L0 -17', '#3FA64B', 3) + P('M0 -5Q9 -14 12 -7Q8 -2 0 -5ZM0 -8Q-9 -16 -12 -9Q-8 -4 0 -8Z', '#4FB85B') + [0, 72, 144, 216, 288].map(a => { const r = (a - 90) / 57.2958; return C(+(6.6 * Math.cos(r)).toFixed(1), +(-23 + 6.6 * Math.sin(r)).toFixed(1), 5.2, c); }).join('') + C(0, -23, 4.4, '#FFE07A'));
  const co = (x, y, c) => L(`M${x - 4} ${y - 6}L${x - 2} ${y}L${x} ${y - 8}L${x + 2} ${y}L${x + 5} ${y - 6}`, c || '#5FAE52', 1.8);

  /* ================== DỮ LIỆU CÁC TRANH (nguồn duy nhất cho tranh, câu hỏi và đáp án) ================== */
  const D = {
    /* phòng khách, Đọc viết 2 */
    phong: { sofa: { mau: 'blue' }, oranges: { so: 3, o: ['on', 'table'] }, clock: { so: 1, o: ['on', 'wall'] }, dog: { so: 1, o: ['under', 'table'] }, boy: { co: 'robot' }, girl: { choi: 'guitar' }, woman: { lam: 'reading a book' } },
    /* nông trại, Nói 1 và 2. cho: chỗ đặt thẻ [x, y chân vật, rộng, cao vùng chạm] */
    trai: {
      duck: { so: 1 }, flowers: { so: 5 }, bird: { so: 1 }, sheep: { so: 3 }, lorry: { mau: 'red' }, cow: { mau: ['brown', 'white'], o: ['next to', 'tree'] }, boy: { an: 'ice cream' },
      cham: { duck: [328, 276, 38, 32], flowers: [68, 284, 58, 30], bird: [104, 76, 34, 30], sheep: [196, 106, 68, 32], cow: [166, 184, 46, 32], boy: [182, 266, 38, 48], lorry: [322, 202, 64, 36], house: [322, 94, 56, 48] },
      cho: { tree: { gt: 'under', x: 62, y: 214, v: [0, 24, 116, 206] }, cow: { gt: 'next to', x: 236, y: 216, v: [117, 146, 141, 84] }, lorry: { gt: 'on', x: 296, y: 194, v: [259, 163, 141, 85] }, house: { gt: 'in front of', x: 322, y: 152, v: [262, 40, 122, 122] } }
    },
    /* chiếc bánh, Đọc viết 5 */
    banh: [{ noi: 'garden', tre: 2, ban: 'cake' }, { an: 'dog', trai: 'ball' }, { an: 'bananas', dog: ['under', 'tree'] }]
  };

  /* ================== TRANH LỚN ================== */
  const S = {
    phong() {
      const d = D.phong, m = MAU[d.sofa.mau], W = 400, H = 320; let g = troi('#FFF1D6', '#FFF8E9', W, H);
      g += [...Array(27)].map((_, i) => C(22 + (i % 9) * 45 + (Math.floor(i / 9) % 2) * 22, 22 + Math.floor(i / 9) * 58, 3, 'rgba(240,190,110,.28)')).join('');
      g += R(0, 200, W, 120, 0, '#E3B98A') + [224, 254, 288].map(y => R(0, y, W, 1.6, 0, 'rgba(140,85,40,.18)')).join('') + R(0, 194, W, 8, 0, '#fff');
      /* cửa sổ có rèm */
      g += R(24, 30, 92, 90, 6, '#fff') + R(30, 36, 80, 78, 3, '#A9DCFF') + C(92, 56, 9, '#FFE07A') + P('M30 100Q50 84 70 96T110 90L110 114L30 114Z', '#8FCF72') + E(52, 60, 13, 6, '#fff') + L('M70 36L70 114M30 76L110 76', '#fff', 5) + R(14, 22, 112, 6, 3, '#A9713F') + P('M20 28L42 28Q40 74 22 118L20 118Z', '#F58CA6') + P('M120 28L98 28Q100 74 118 118L120 118Z', '#F58CA6') + L('M28 30Q28 70 23 108M112 30Q112 70 117 108', '#DE6A88', 1.8);
      for (let i = 0; i < d.clock.so; i++) g += G(178 + i * 70, 98, 1.05, T('clock'));
      /* tranh treo tường: thuyền buồm */
      g += R(270, 34, 96, 68, 4, '#C98A4E') + R(277, 41, 82, 54, 2, '#CDEBFF') + R(277, 76, 82, 19, 0, '#4FA9F2') + P('M300 74L338 74L331 84L307 84Z', '#A9713F') + P('M318 47L318 72L300 72Z', '#fff') + P('M321 50L321 72L336 72Z', '#FFC933') + L('M281 84Q286 81 291 84T301 88M333 89Q340 86 347 89', '#CDEBFF', 1.6);
      /* đèn cạnh ghế */
      g += G(246, 232, 1.12, T('lamp'));
      /* ghế dài */
      g += E(132, 238, 100, 7, 'rgba(90,50,20,.16)') + G(132, 238, 1.42, R(-58, -60, 116, 46, 16, m[0]) + L('M0 -56L0 -34', m[2], 1.6) + R(-50, -34, 49, 20, 7, m[1]) + R(1, -34, 49, 20, 7, m[1]) + R(-66, -43, 18, 37, 9, m[2]) + R(48, -43, 18, 37, 9, m[2]) + R(-50, -16, 100, 9, 3, m[2]) + R(-52, -7, 7, 7, 2, '#5A3A22') + R(45, -7, 7, 7, 2, '#5A3A22'));
      g += G(160, 222, .98, ngoi('grandma', { top: '#8B62D9' }, 1.0)) + G(160, 222, 1.1, tay('#7A52C8', -15, -32, 15, -32)) + G(160, 198, .62, T('book', { c: '#2FA65A' })) + C(142, 187, 5, '#F9CFA6') + C(178, 187, 5, '#F9CFA6');
      /* thảm và bạn trai cầm người máy */
      g += E(88, 298, 82, 17, '#F2A65A') + E(88, 297, 68, 12.5, '#FFE3B0') + E(88, 296, 52, 8.5, '#F2A65A');
      g += G(82, 300, 1.06, boTay(TA.A.ben({ top: '#2FA65A', bot: '#7A4B22', shoe: '#3B4458' })) + tay('#24884A', -15, -26, 15, -26) + G(0, -13, .42, T('robot')) + ban2(-11, -24, 11, -24));
      /* bàn, cam, chó nằm dưới */
      g += E(328, 292, 66, 7, 'rgba(90,50,20,.16)') + G(328, 288, .72, T('dog')) + R(268, 206, 120, 10, 5, '#D99A5B') + R(268, 213, 120, 5, 2, '#B87A3F') + R(276, 216, 9, 76, 3, '#B87A3F') + R(371, 216, 9, 76, 3, '#B87A3F');
      const n = d.oranges.so; for (let i = 0; i < n; i++) g += G(328 + (i - (n - 1) / 2) * 31, 206, .72, V.orange());
      /* bạn gái chơi đàn */
      g += G(222, 306, 1.04, boTay(TA.A.anna({ top: '#FF7AA2' })) + L('M13 -46Q22 -38 25 -39', '#E85F89', 8) + G(-17, -23, .62, V.guitar(), 62) + L('M-13 -46Q-23 -38 -12 -30', '#E85F89', 8) + ban2(-8, -29, 24, -41)) + G(262, 226, .62, L('M0 0L0 -20L12 -24L12 -4', '#8B47EA', 3) + E(-4, 0, 5, 4, '#8B47EA') + E(8, -4, 5, 4, '#8B47EA'));
      return [W, H, g, 'A living room'];
    },
    trai(dat) {
      const d = D.trai, W = 400, H = 320; let g = troi('#A9DFFF', '#E9F8FF', W, H) + C(212, 34, 17, '#FFE07A') + C(212, 34, 24, 'rgba(255,224,122,.35)') + may(160, 40, .9) + may(262, 30, .7) + may(372, 26, .8);
      g += P('M0 128Q90 74 190 104T400 92L400 320L0 320Z', '#B5E19A') + P('M0 158Q120 118 240 142T400 134L400 320L0 320Z', '#97D27F') + P('M0 236Q140 214 400 232L400 320L0 320Z', '#84C76D');
      /* đường xe chạy */
      g += P('M232 232Q250 214 400 214L400 238Q290 238 262 244Q232 246 232 232Z', '#E7CFA2') + L('M262 231Q300 226 396 226', '#fff', 2, ' stroke-dasharray="9 9"');
      g += G(322, 146, 1.02, V.house());
      const vt = [[158, 122], [198, 112], [238, 124], [120, 118], [178, 134]]; for (let i = 0; i < d.sheep.so; i++) g += G(vt[i][0], vt[i][1], i % 2 ? '-.5 .5' : .5, T('v_cuu'));
      /* hàng rào */
      g += [[126, 140], [146, 138], [166, 137], [186, 137], [206, 138], [226, 140], [246, 142]].map(p => R(p[0] - 2, p[1] - 14, 4, 18, 1.5, '#fff')).join('') + L('M120 131Q186 124 252 134M120 137Q186 130 252 140', '#fff', 2.4);
      g += E(62, 206, 46, 7, 'rgba(30,60,30,.16)') + G(62, 204, 1.02, T('tree')) + G(104, 90, .72, T('v_chim'));
      g += G(166, 214, 1.02, T('v_be')) + co(126, 222) + co(240, 256) + co(120, 252) + co(24, 240) + co(232, 296) + co(256, 306) + co(384, 252);
      g += G(322, 232, 1, V.lorry(d.lorry));
      g += E(328, 288, 66, 24, '#6FBF62') + E(328, 287, 60, 20, '#7CC6F2') + E(320, 283, 40, 11, '#A9DEFB') + L('M350 296Q358 293 366 296M286 292Q292 289 298 292', '#fff', 2) + G(328, 292, .62, T('duck')) ;
      const mh = ['#FF7AA2', '#FFC933', '#8B62D9', '#E5484D', '#FF9226'], ph = [[28, 296], [50, 304], [70, 292], [90, 305], [108, 295]]; for (let i = 0; i < d.flowers.so; i++) g += hoa(ph[i][0], ph[i][1], mh[i], 1.15);
      g += G(178, 314, 1, TA.A.ben({ top: '#FFC933', bot: '#2B68C4', arm: 'wave' }) + G(27, -64, .95, V.icecream(), -12) + C(28, -68, 4.8, '#F9CFA6'));
      (dat || []).forEach(t => { const z = d.cho[t[1]]; g += `<g class="st-b-dat">${datThe(t[0], z.x, z.y, 40)}</g>`; });
      return [W, H, g, 'A farm'];
    },
    banh(i) {
      const d = D.banh[i], W = 360, H = 270; let g = TA.B.garden();
      const cay = E(306, 206, 44, 6, 'rgba(30,60,30,.16)') + G(306, 204, 1.08, T('tree')), ban = (x, y) => E(x, y, 62, 6, 'rgba(30,60,30,.16)') + G(x, y, 1.12, T('table'));
      const gai = o => TA.A.anna(Object.assign({ top: '#E5484D', hair: '#7A4326', shoe: '#8B47EA' }, o)), trai = o => TA.A.ben(Object.assign({ top: '#2D7FF9' }, o));
      const co2 = L('M108 16Q185 48 262 16', '#fff', 2) + ['#E5484D', '#FFC933', '#2FA65A', '#8B62D9', '#FF9226'].map((c, j) => { const t = (j + .5) / 5, x = 108 + 154 * t, y = 16 + 64 * t * (1 - t); return P(`M${(x - 9).toFixed(1)} ${y.toFixed(1)}L${(x + 9).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y + 16).toFixed(1)}Z`, c); }).join('');
      g += co2 + cay;
      if (i === 0) g += ban(164, 232) + G(164, 181, .95, T(d.ban)) + G(76, 244, 1.06, gai({ arm: 'up' })) + G(246, 250, 1.04, trai({ arm: 'out' })) + G(281, 222, .62, T('ball')) + G(30, 258, .62, T('dog'));
      if (i === 1) g += ban(164, 238) + E(178, 187, 34, 4, '#DCE6F5') + G(178, 187, .95, P('M-4 -2L27 -2L27 -24Q20 -14 14 -24Q7 -14 2 -22L-6 -30Q2 -24 -4 -18Q-12 -12 -4 -2Z', '#F7C98B') + P('M27 -22Q27 -34 18 -34L-2 -34Q-8 -28 0 -22Q7 -12 14 -22Q20 -12 27 -22Z', '#FF9DB8') + R(8, -48, 5, 15, 1, '#5AA9F7')) + G(140, 188, .8, T(d.an)) + P('M128 151L153 151L150 164L131 164Z', '#F7C98B') + P('M127 152Q128 146 134 147L148 147Q154 147 154 153Q149 158 145 153Q141 158 137 153Q132 158 127 152Z', '#FF9DB8') + [[160, 184], [153, 178], [196, 192], [120, 187]].map(p => C(p[0], p[1], 2, '#F7C98B')).join('') + G(56, 246, 1.06, gai({ arm: 'up', mood: 'wow' })) + G(262, 250, 1.04, trai({ arm: 'out', mood: 'wow' })) + G(297, 222, .62, T(d.trai));
      if (i === 2) g += G(170, 238, 1.05, boTay(T('mum', { top: '#2FA65A' })) + G(0, 0, 1.22, tay('#24884A', -19, -30, 19, -30)) + G(0, -31, .56, V_bat()) + ban2(-23, -40, 23, -40)) + G(84, 254, 1.06, gai({ arm: 'wave' })) + G(116, 193, .6, T('banana'), -30) + C(115, 181, 4.8, '#F9CFA6') + G(238, 258, 1.04, trai({ arm: 'wave' })) + G(269, 199, .6, T('banana'), -30) + C(268, 185, 4.8, '#F9CFA6') + G(d.dog[1] === 'tree' ? 318 : 60, 222, .68, T('dog')) ;
      return [W, H, g, 'Picture ' + (i + 1)];
    }
  };
  const V_bat = () => G(-14, -16, 1.1, T('banana')) + G(12, -16, 1.1, T('banana')) + P('M-42 -26L42 -26Q38 0 14 0L-14 0Q-38 0 -42 -26Z', '#fff') + P('M-42 -26L42 -26L41 -20L-41 -20Z', '#DCE6F5');

  /* ================== HÌNH NHỎ: [hình, x, y, rộng, cao] ================== */
  const N = {
    duck: () => [T('duck'), -44, -84, 96, 92], teddy: () => [T('teddy'), -36, -84, 72, 92], lemon: () => [V.lemon(), -44, -68, 88, 74], socks: () => [V.socks(), -34, -52, 72, 60], shoes: o => [V.shoes(o), -48, -48, 96, 58], bike: () => [V.bike(), -64, -82, 128, 92],
    flowers: () => [hoa(-26, 0, '#FF7AA2', 1.9) + hoa(26, 0, '#8B62D9', 1.9) + hoa(0, 6, '#FF9226', 2.1), -46, -66, 92, 76], cow: () => [T('cow'), -50, -78, 104, 88],
    fish: () => [T('fish'), -44, -62, 92, 70], bee: () => [T('g_bee'), -48, -98, 96, 100], frog: () => [T('v_ech'), -40, -76, 80, 84], snake: () => [T('snake'), -48, -72, 100, 82], monkey: () => [T('monkey'), -40, -92, 84, 100], giraffe: () => [T('giraffe'), -46, -132, 92, 140],
    ears: () => [V.ears(), -48, -72, 96, 78], legs: () => [V.legs(), -46, -94, 92, 102], fruit: () => [V.fruit(), -48, -66, 96, 72], water: () => [V.water(), -36, -72, 72, 80], zoo: () => [V.zoo(), -64, -114, 128, 122], photos: () => [V.photos(), -54, -76, 108, 84], clock: () => [T('clock'), -32, -58, 64, 64], pencil: () => [T('pencil'), -40, -84, 80, 92],
    elephant: () => [T('elephant'), -62, -92, 136, 98], ban: () => [G(-24, 0, 1, T('ben', { arm: 'wave' })) + G(26, 0, 1, T('anna', { arm: 'wave' })), -62, -104, 124, 110], anhchi: () => [G(-30, 0, 1.12, T('ben', { top: '#2FA65A' })) + G(24, 0, .86, T('anna', { top: '#FFC933' })) + G(62, 0, .7, T('baby')), -62, -116, 148, 122],
    guitar: () => [V.guitar(), -64, -126, 128, 130], banana: () => [T('banana'), -30, -44, 60, 46], robot: () => [T('robot'), -40, -102, 80, 110], cake: () => [T('cake'), -40, -68, 80, 74], sock: () => [T('sock'), -30, -50, 64, 56]
  };
  /* đặt một thẻ vật vào tranh: chân ở (x, y), cao h đơn vị */
  function datThe(k, x, y, h) { const n = N[k](), s = h / Math.max(n[4], n[3] * .8); return E(x, y, h * .4, 3.4, 'rgba(30,60,30,.18)') + `<g transform="translate(${(x - (n[1] + n[3] / 2) * s).toFixed(1)} ${(y - (n[2] + n[4]) * s + 2).toFixed(1)}) scale(${s.toFixed(3)})">${n[0]}</g>`; }
  const hinh = (k, o, mota) => { const n = N[k](o); return `<svg class="st-b-h" viewBox="${n[1]} ${n[2]} ${n[3]} ${n[4]}" ${mota ? `role="img" aria-label="${mota}"` : 'aria-hidden="true"'} data-hinh="${k}">${n[0]}</svg>`; };
  const canh = (k, o, them) => { const n = S[k](o); return `<svg class="st-b-canh" viewBox="0 0 ${n[0]} ${n[1]}" role="img" aria-label="${n[3]}">${n[2]}${them || ''}</svg>`; };
  return { D, MAU_VI, SO, SO_VI, V, N, hinh, canh, C, E, R, P, L };
})();
/* Góp vào bảng hình dùng chung, chỉ thêm khoá mới. (x, y) là tâm, cỡ là chiều cao */
if (typeof ST !== 'undefined' && ST.H) Object.keys(STB.N).forEach(k => { if (!ST.H[k]) ST.H[k] = (x, y, c, mau) => { const n = STB.N[k](mau ? { c: mau } : null), s = (c || n[4]) / n[4]; return `<g transform="translate(${x} ${y}) scale(${s}) translate(${-(n[1] + n[3] / 2)} ${-(n[2] + n[4] / 2)})">${n[0]}</g>`; }; });
