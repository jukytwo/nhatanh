/* ===== ST2 · Tranh và dữ liệu đề số 2 =====
Dùng nét của đề 1: ST.H, ST.NV, ST.nguoi, ST.ve (phần Nghe), STB và TA (Đọc viết, Nói). Màu, số lượng, chỗ đứng nằm trong dữ liệu; tranh, lời thoại và đáp án cùng đọc từ đó. */
(() => {
  const { G, L, F, C, E, R, N } = ST.ve, V = ST.NV, H = ST.H, M = ST.M, D = ST2.D, T = (k, o) => TA.A[k](o || {}), nguoi = ST.nguoi;
  const O = (x, y, s, h, r) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${s}${typeof s === 'string' ? '' : ' ' + s})">${h}</g>`;   /* hình của TA: gốc ở chân */
  const bongDat = (x, y, a, m) => E(x, y, a, 5, m || '#5BA85B').replace('/>', ' opacity=".35"/>'), vien = '#2B2540';
  let sid = 0;

  /* ================= NGHE 1: bãi biển ================= */
  /* ta, tv: tả bạn đó bằng tiếng Anh, tiếng Việt; vung: vùng chạm [x, y, rộng, cao]; dau: chỗ đường nối chạm vào */
  D.n1 = {
    vd: 'Nick', du: 'Sue', ten: ['Eva', 'Dan', 'Nick', 'Jill', 'Sue', 'Anna', 'Tom'], hoi: ['Eva', 'Tom', 'Jill', 'Anna', 'Dan'],
    nguoi: [
      { ten: 'Nick', g: 'he', x: 176, y: 150, ve: 'thuyen', mau: ['red'], ta: 'the boy in the boat', tv: 'đang ngồi trên thuyền', vung: [126, 84, 100, 80], dau: [176, 122] },
      { ten: 'Eva', g: 'she', x: 300, y: 158, ve: 'boi', mau: [], ta: 'the girl in the sea', tv: 'đang bơi dưới biển', vung: [264, 94, 72, 74], dau: [300, 136] },
      { ten: 'Tom', g: 'he', x: 46, y: 250, ve: 'cau', mau: [], ta: 'the boy who is fishing', tv: 'đang câu cá', vung: [16, 160, 62, 94], dau: [46, 212] },
      { ten: 'Jill', g: 'she', x: 158, y: 256, ve: 'mayanh', mau: ['green'], ta: 'the girl with the camera', tv: 'mặc váy xanh lá, cầm máy ảnh', vung: [126, 172, 64, 88], dau: [158, 222] },
      { ten: 'Dan', g: 'he', x: 288, y: 262, ve: 'dan', mau: [], ta: 'the boy with the guitar', tv: 'đang ngồi ghế chơi đàn ghi ta', vung: [250, 172, 78, 94], dau: [288, 226] },
      { ten: 'Anna', g: 'she', x: 92, y: 336, ve: 'kem', mau: ['red'], ta: 'the girl in the red hat', tv: 'đội mũ đỏ, đang ăn kem', vung: [58, 240, 74, 98], dau: [92, 298] },
      { ten: '', g: 'she', x: 226, y: 338, ve: 'vo', mau: ['yellow'], ta: 'the girl in the yellow hat', tv: 'đội mũ vàng, cầm vỏ sò', vung: [192, 244, 74, 96], dau: [226, 300] }
    ]
  };
  const voSo = (x, y, s, m) => O(x, y, s, F('M0 11Q-17 4 -14 -7 -8 -16 0 -15 8 -16 14 -7 17 4 0 11z', M[m] || m, ST.pha(m, -.3), 1.8) + L('M0 9V-13M-2 8 -9 -11M2 8 9 -11', ST.pha(m, -.25), 1.4) + F('M-5 9H5L3 14H-3z', M[m] || m, ST.pha(m, -.3), 1.4));
  const canThuyen = (w, m) => F(`M${-w} 0H${w}Q${w * .84} 27 ${w * .5} 27H${-w * .5}Q${-w * .84} 27 ${-w} 0z`, M[m], ST.pha(m, -.28), 2.4) + F(`M${-w + 1} 0H${w - 1}L${w * .95} 7H${-w * .95}z`, N(m, .55)) + L(`M${-w * .8} 15H${w * .8}`, N(m, .4), 2);
  const veN1 = {
    thuyen: p => nguoi(p.x, p.y + 8, 72, { ao: 'white', quan: 'blue', toc: '#5B3416', tay: [[-30, -38], [30, -38]], chan: [[-7, -14], [7, -14]] }) + L(`M${p.x - 20} ${p.y - 24} ${p.x - 50} ${p.y + 12}M${p.x + 20} ${p.y - 24} ${p.x + 50} ${p.y + 12}`, '#9A6236', 4) + E(p.x - 51, p.y + 13, 5, 8, '#B97A48').replace('/>', ` transform="rotate(40 ${p.x - 51} ${p.y + 13})"/>`) + E(p.x + 51, p.y + 13, 5, 8, '#B97A48').replace('/>', ` transform="rotate(-40 ${p.x + 51} ${p.y + 13})"/>`) + `<g transform="translate(${p.x} ${p.y - 18})">${canThuyen(46, p.mau[0])}</g>` + L(`M${p.x - 52} ${p.y + 10}q9 -6 18 0t18 0 18 0 18 0 18 0 14 0`, '#fff', 3),
    boi: p => { const id = 'st2c' + (++sid); return `<clipPath id="${id}"><rect x="${p.x - 50}" y="${p.y - 90}" width="100" height="92"/></clipPath><g clip-path="url(#${id})">${nguoi(p.x, p.y + 32, 78, { ao: 'pink', quan: 'pink', toc: '#2E2320', kieu: 'duoi', tay: [[-34, -58], [33, -72]], khuyu: [[-26, -46], [30, -52]] })}</g>` + E(p.x, p.y + 1, 34, 6, '#A9DEFB') + L(`M${p.x - 36} ${p.y}q9 -6 18 0t18 0 18 0 18 0M${p.x - 22} ${p.y + 9}q8 -5 16 0t16 0`, '#fff', 2.6); },
    cau: p => nguoi(p.x, p.y, 84, { ao: 'orange', quan: 'blue', toc: '#2E2320', tay: [[14, -46], [24, -44]], khuyu: [[-8, -36], [22, -40]], nhin: 3 }) + L(`M${p.x + 12} ${p.y - 30} ${p.x + 52} ${p.y - 112}`, '#7C4F28', 3.4) + L(`M${p.x + 52} ${p.y - 112}V${p.y - 84}`, '#5B6690', 1.3) + C(p.x + 52, p.y - 82, 4, M.red, '#B22A30', 1.2) + L(`M${p.x + 40} ${p.y - 77}q6 -4 12 0t12 0`, '#fff', 2.2),
    mayanh: p => nguoi(p.x, p.y, 84, { ao: p.mau[0], vay: p.mau[0], toc: '#8A4B1E', kieu: 'dai', tay: [[-12, -46], [12, -46]], khuyu: [[-22, -38], [22, -38]], truoc: `<g transform="translate(0 -47)">${R(-13, -8, 26, 18, 3.5, '#3A3A46', '#1E1E28', 1.4)}${R(-5, -11.5, 10, 4, 1.4, '#3A3A46', '#1E1E28', 1.2)}${C(0, 1, 6.6, '#D9DEE8', '#1E1E28', 1.4)}${C(0, 1, 3.6, '#2D7FF9')}${C(-1.2, -.4, 1.2, '#fff')}${R(8, -5.5, 3, 2.4, .8, '#FFD02E')}</g>` }),
    dan: p => H.chair(p.x, p.y - 36, 78, 'brown') + nguoi(p.x, p.y - 23, 84, { ao: 'white', quan: 'blue', toc: '#5B3416', kieu: 'xoan', ngoi: .3, goi: [[-12, 4], [12, 4]], chan: [[-10, 25], [10, 25]], tay: [[-6, -16], [25, -30]], khuyu: [[-24, -20], [24, -18]], truoc: `<g transform="translate(-10 -5) rotate(62) scale(.44)">${STB.V.guitar()}</g>` }),
    kem: p => nguoi(p.x, p.y, 88, { ao: 'blue', vay: 'purple', mu: p.mau[0], toc: '#3B2416', kieu: 'dai', tay: [[-19, -31], [25, -50]], sau: `<g transform="translate(25 -63) scale(1.25)">${V.kem()}</g>${C(25, -50, 4.4, '#FBD3B0', '#D99B72', 1.3)}` }),
    vo: p => nguoi(p.x, p.y, 86, { ao: 'pink', quan: 'blue', mu: p.mau[0], toc: '#E0A93B', kieu: 'hai', tay: [[-19, -31], [27, -46]], sau: voSo(29, -56, .85, 'orange') + C(27, -46, 4.4, '#FBD3B0', '#D99B72', 1.3) })
  };
  D.veN1 = () => `<svg viewBox="0 0 360 344" class="st-tranh" role="img" aria-label="Các bạn ở bãi biển"><rect width="360" height="344" fill="#CDEBFF"/>${C(326, 34, 17, '#FFD766')}${V.may(70, 40, .8)}${V.may(236, 32, .6)}
    <rect y="84" width="360" height="110" fill="#6FC3F0"/><rect y="84" width="360" height="26" fill="#58B2E6"/>${L('M20 104q8 -5 16 0t16 0M92 96q8 -5 16 0t16 0M236 98q8 -5 16 0t16 0M20 146q8 -5 16 0t16 0M240 120q7 -4 14 0t14 0M104 172q8 -5 16 0t16 0M224 176q8 -5 16 0t16 0', '#BFE6FA', 2.6)}
    ${F('M0 186Q70 172 150 184T300 180 360 184V344H0z', '#EAF8FF')}${F('M0 192Q70 178 150 190T300 186 360 190V344H0z', '#F9E3B0')}${F('M0 270Q120 252 240 268T360 262V344H0z', '#F4D797')}
    ${voSo(26, 300, .7, 'pink')}${voSo(334, 318, .7, 'purple')}${[[120, 282], [214, 236], [340, 286], [150, 330], [30, 330], [282, 322], [108, 216], [222, 212]].map(q => C(q[0], q[1], 1.8, '#DDB765')).join('')}
    ${D.n1.nguoi.map((p, i) => `<g class="st-ng" data-i="${i}" role="button" tabindex="0" aria-label="Bạn thứ ${i + 1}">${i > 1 ? bongDat(p.x, p.y + 1, 28, '#C99B4C') : ''}${veN1[p.ve](p)}<rect class="st-vung" x="${p.vung[0]}" y="${p.vung[1]}" width="${p.vung[2]}" height="${p.vung[3]}" rx="14"/></g>`).join('')}</svg>`;

  /* ================= NGHE 2: Bill, chị gái và con chó trước cổng trường ================= */
  D.n2 = { ten: 'Bill', tuoi: 7, cho: 'Candy', choTuoi: 4, chi: 'Alice', lop: 14, lopSai: 11, xe: 18 };
  D.veN2 = () => `<svg viewBox="0 0 360 160" class="st-tranh" role="img" aria-label="Một bạn trai, một bạn gái và con chó trước trường học"><rect width="360" height="160" fill="#CDEBFF"/>${V.may(44, 30, .7)}${F('M0 124Q180 112 360 124V160H0z', '#A6DD9B')}
    ${R(150, 48, 196, 88, 3, '#FFF1D2', '#C9A567', 2)}${F('M142 50H354L336 24H160z', '#5F9BE0', '#2B68C4', 2.5)}${F('M218 50 248 18 278 50z', '#FFF1D2', '#C9A567', 2)}${C(248, 38, 8, '#fff', '#27367A', 2)}${L('M248 38V33M248 38H252', '#27367A', 1.6)}
    ${[196, 288, 316].map(x => R(x, 64, 22, 26, 2, '#D6F0FF', '#8A6A3A', 2) + L(`M${x + 11} 64v26M${x} 77h22`, '#8A6A3A', 1.5)).join('')}${R(226, 72, 44, 64, 2, '#E5383B', '#A8242A', 2)}${L('M248 72V136', '#A8242A', 2)}${C(243, 106, 2, '#FFD02E')}${C(253, 106, 2, '#FFD02E')}${F('M226 136H270L284 160H212z', '#E8D9B8')}
    ${bongDat(56, 153, 26)}${nguoi(56, 153, 116, { ao: 'green', quan: 'blue', toc: '#2E2320', tay: [[-22, -46], [19, -31]], khuyu: [[-24, -36], [22, -40]], sau: `<g transform="translate(-22 -51)">${H.car(0, 0, 26, 'orange')}</g>` })}${bongDat(168, 153, 24)}${nguoi(168, 153, 126, { ao: 'yellow', vay: 'purple', toc: '#2E2320', kieu: 'dai' })}${bongDat(112, 154, 28)}${H.dog(112, 126, 58, 'brown')}</svg>`;

  /* ================= NGHE 3: tranh nhỏ A B C ================= */
  const nen = (s, m, dat) => `<svg viewBox="0 0 110 110" aria-hidden="true"><rect width="110" height="110" fill="${m || '#EAF6FF'}"/>${dat ? `<rect y="84" width="110" height="26" fill="${dat}"/>` : ''}${s}</svg>`, san = '#E9D3AE';
  /* ghế bành và ông ngồi trên ghế, (x, y) là chân ghế */
  const nhamMat = O(0, -70, 1, [-8, 8].map(x => C(x, 0, 6.2, '#F9CFA6', vien, 1.6) + L(`M${x - 3.6} -.5q3.6 4 7.2 0`, vien, 2)).join(''));
  const gheBanh = (x, y, s, ngu) => { const id = 'st2c' + (++sid); return O(x, y, s, R(-34, -76, 68, 66, 16, '#4F9C6B', '#2F6E47', 2) + `<clipPath id="${id}"><rect x="-60" y="-130" width="120" height="104"/></clipPath><g clip-path="url(#${id})">${O(0, 0, 1, T('grandpa', { top: '#E58A3A', arm: 'down' }).replace(/^<g transform="scale\([\d.]+\)">/, '<g>') + (ngu ? nhamMat : ''))}</g>` + R(-13, -30, 11, 24, 4, '#6B5A48') + R(2, -30, 11, 24, 4, '#6B5A48') + E(-8, -3, 9, 5, '#4A3524') + E(8, -3, 9, 5, '#4A3524') + R(-44, -46, 18, 42, 8, '#5FB37E', '#2F6E47', 2) + R(26, -46, 18, 42, 8, '#5FB37E', '#2F6E47', 2)); };
  const quai = o => {   /* con quái vật đồ chơi: màu, số mắt */
    const m = M[o.m], d = ST.pha(o.m, -.3), mat = Array.from({ length: o.mat }, (_, i) => { const x = (i - (o.mat - 1) / 2) * 17; return C(x, -10, 8, '#fff', d, 2) + C(x + 1, -9, 3.6, vien); }).join('');
    return G(55, 56, 100, F('M-22 -30Q-30 -46 -38 -40 -34 -28 -26 -22zM22 -30Q30 -46 38 -40 34 -28 26 -22z', '#FFD02E', '#C99200', 2) + E(-14, 41, 10, 6, m, d, 2.4) + E(14, 41, 10, 6, m, d, 2.4) + L('M-30 6Q-44 8 -42 -6M30 6Q44 8 42 -6', d, 10) + L('M-30 6Q-44 8 -42 -6M30 6Q44 8 42 -6', m, 6) + F('M-32 4Q-34 -34 0 -35 34 -34 32 4L30 38 20 32 10 40 0 32 -10 40 -20 32 -30 38z', m, d, 2.6) + mat + F('M-16 8Q0 24 16 8Q0 12 -16 8z', '#8E2430', d, 1.6) + F('M-9 10l3.4 6 3.4 -5zM3 11l3.4 5 3.4 -6z', '#fff')) };
  const giuong = R(3, 28, 7, 72, 3, '#C58A50', '#8A5A2B', 2) + R(68, 42, 7, 58, 3, '#C58A50', '#8A5A2B', 2) + R(8, 50, 62, 12, 4, '#fff', '#B9C1D1', 2) + R(8, 60, 62, 8, 2, '#C58A50', '#8A5A2B', 2) + F('M28 50H70V63H28z', '#7FB6F2', '#3E78BC', 2) + R(11, 40, 18, 12, 6, '#FFF6D9', '#B9C1D1', 1.5);
  const hopNho = tr => F('M77 78H107V86H77z', '#A9713F', '#8A5A2B', 1.5) + (tr || '') + F('M75 84H109L106 106H78z', '#E0AE70', '#8A5A2B', 2);
  const ba = o => nguoi(55, 104, 98, Object.assign({ ao: 'yellow', toc: '#5B3416', kieu: 'duoi', giay: 'red' }, o));
  /* áo phông: rút ống tay của ST.nguoi lại còn một phần, để lộ cánh tay */
  const tayNgan = h => h.replace(/d="M(-?[\d.]+),(-?[\d.]+)Q(-?[\d.]+),(-?[\d.]+) (-?[\d.]+),(-?[\d.]+)"(?=[^>]*stroke-width="(?:10\.5|8)")/g, (_, ...a) => { const [x, y, p, q, u, v] = a.slice(0, 6).map(Number), t = .3, tr = (m, n) => +(m + (n - m) * t).toFixed(2), a1 = tr(x, p), b1 = tr(y, q); return `d="M${x},${y}Q${a1},${b1} ${tr(a1, tr(p, u))},${tr(b1, tr(q, v))}"`; });
  const phong = o => tayNgan(ba(Object.assign({ tay: [[-25, -28], [25, -28]] }, o)));
  D.veN3 = o => {
    switch (o.k) {
      case 'cap': return nen(V.cap(55, 58, 88, o.m), '#FFF3DC');
      case 'uong': return nen(O(55, 92, o.v === 'milk' ? 1.45 : o.v === 'water' ? 1.12 : 1.65, o.v === 'water' ? STB.V.water() : T(o.v)), '#FFF3DC', san);
      case 'gau': return nen(giuong + (o.o === 'under' ? O(39, 105, .46, T('teddy')) : '') + (o.o === 'on' ? O(49, 52, .52, T('teddy')) : '') + hopNho(o.o === 'in' ? O(91, 96, .5, T('teddy')) : ''), '#EAF3FF', san);
      case 'mac': return nen(o.v === 'dress' ? ba({ ao: 'red', vay: 'red' }) : o.v === 'skirt' ? phong({ vay: 'red' }) : phong({ quan: '#3F6FB5' }), '#EAF6FF');
      case 'ong': return o.v === 'painting' ? nen(O(78, 102, .82, T('easel', { pic: R(-32, -82, 64, 46, 0, '#CDEBFF') + R(-32, -50, 64, 14, 0, '#7CC86A') + C(16, -70, 7, '#FFD02E') + O(-10, -44, .3, T('tree')) })) + O(34, 104, .76, T('grandpa', { top: '#E58A3A', arm: 'out' }) + L('M37 -48L50 -58', '#9A6236', 3.4) + C(51, -59, 3.4, '#E5383B')), '#CDEBFF', '#A6DD9B')
        : o.v === 'sleeping' ? nen(gheBanh(52, 104, .82, true) + [[80, 32, 12], [89, 20, 15]].map(z => `<text x="${z[0]}" y="${z[1]}" font-family="Arial" font-weight="800" font-size="${z[2]}" fill="#2B68C4">Z</text>`).join(''), '#EDE6FA', san)
        : nen(gheBanh(36, 104, .7) + R(74, 78, 34, 24, 3, '#C58A50', '#8A5A2B', 1.6) + R(72, 48, 38, 30, 4, '#3A3A46', '#1E1E28', 1.6) + R(76, 52, 30, 22, 2, '#9BD8FF') + E(91, 72, 14, 4, '#7CC86A') + C(91, 63, 5, '#fff', vien, 1) + L('M85 48 80 38M97 48 102 38', '#3A3A46', 2), '#EDE6FA', san);
      case 'quai': return nen(quai(o), '#FFF3DC');
    }
  };

  /* ================= NGHE 4: khu vườn có bảy con chim ================= */
  const Z = { nha: { x: 14, y: 62, w: 104, h: 110 }, xe: { x: 192, y: 194, c: 96 }, cay: { x: 298, y: 192, s: 1.02 }, hop: { x: 22, y: 254, w: 74, h: 50 }, vit: { x: 152, y: 306, s: .78 }, be: { x: 273, y: 328, c: 104 }, ghe: { x: 330, y: 296, c: 66 } }, r = 15;
  D.n4 = { r, Z, mu: 'green', bong: [
    { cho: 'on the house', vi: 'trên mái nhà', x: Z.nha.x + Z.nha.w / 2, y: Z.nha.y - r, mau: 'red', vd: true },
    { cho: 'on the car', vi: 'trên ô tô', x: Z.xe.x + 2, y: Z.xe.y - Z.xe.c * .28 - r, mau: 'yellow' },
    { cho: 'under the tree', vi: 'dưới gốc cây', x: Z.cay.x + 28, y: Z.cay.y - r, mau: 'purple' },
    { cho: 'in the box', vi: 'trong hộp', x: Z.hop.x + Z.hop.w / 2, y: Z.hop.y - 9, mau: 'blue' },
    { cho: 'next to the duck', vi: 'cạnh con vịt', x: Z.vit.x + 50, y: Z.vit.y - r, mau: 'orange', nham: 'brown' },
    { cho: "on the boy's hat", vi: 'trên mũ bạn trai', x: Z.be.x, y: Z.be.y - Z.be.c * 1.05 - r + 2, mau: 'pink' },
    { cho: 'on the chair', vi: 'trên ghế', x: Z.ghe.x, y: Z.ghe.y - r, mau: '' }
  ] };
  /* chim nhìn nghiêng, chân chạm mốc y + r */
  D.chim = (x, y, m) => { const f = M[m], d = m === 'white' ? '#6B7694' : ST.pha(m, -.32), w = m === 'white' ? '#EEF1F8' : ST.pha(m, -.14); return `<g transform="translate(${x} ${y})">${L('M-3 9V15M4 9V15M-6 15H0M1 15H7', '#C96A12', 2)}${F('M-12 2 -24 -3 -22 5 -13 8z', w, d, 1.8)}${F('M-14 3Q-13 -6 0 -7 1 -17 11 -17 20 -16 19 -6 19 11 2 11 -12 11 -14 3z', f, d, 1.8)}${F('M-9 0Q0 -5 7 0 3 8 -5 6z', w, d, 1.5)}${F('M18.5 -11 27 -8 18.5 -5z', '#FF9A1F', '#C96A12', 1.2)}${C(12, -10, 2.6, '#fff', d, .8)}${C(12.6, -10, 1.7, vien)}</g>`; };
  D.veN4 = to => {
    const B = D.n4.bong, b = i => { const q = B[i], m = q.vd ? q.mau : to[i] || 'white'; return `<g class="st-bong${q.vd ? ' vd' : ''}" data-i="${i}" ${q.vd ? '' : 'role="button" tabindex="0"'} aria-label="Con chim ${q.vi}${m === 'white' ? '' : ', màu ' + ST.MV[m]}">${D.chim(q.x, q.y, m)}<circle class="st-vung" cx="${q.x}" cy="${q.y}" r="27"/></g>`; };
    const n = Z.nha, h = Z.hop, k = '#8A5A2B', tat = s => s.replace('<g ', '<g pointer-events="none" ');
    return `<svg viewBox="0 0 360 334" class="st-tranh" role="img" aria-label="Khu vườn có bảy con chim"><rect width="360" height="334" fill="#CDEBFF"/>${V.may(176, 44, .8)}${V.may(330, 24, .5)}${F('M0 158Q120 138 230 156T360 150V334H0z', '#BFE8B4')}${F('M0 196Q130 178 250 198T360 192V334H0z', '#A6DD9B')}${F('M0 280Q130 262 250 282T360 276V334H0z', '#93D28A')}
      ${F('M118 212Q180 196 262 208L268 232Q180 238 112 230z', '#E8D9B8')}
      ${R(n.x + 8, n.y + 40, n.w - 16, n.h - 34, 2, '#FFF1D2', '#C9A567', 2)}${F(`M${n.x + 18} ${n.y}H${n.x + n.w - 18}L${n.x + n.w} ${n.y + 44}H${n.x}z`, '#5F9BE0', '#2B68C4', 2.5)}${L(`M${n.x + 15} ${n.y + 15}H${n.x + n.w - 15}M${n.x + 9} ${n.y + 29}H${n.x + n.w - 9}`, '#8CB9EE', 2)}${R(n.x + 40, n.y + 66, 24, 50, 2, '#22A559', '#157A3E', 2)}${C(n.x + 59, n.y + 92, 2, '#FFD02E')}${[14, 70].map(a => R(n.x + a, n.y + 64, 20, 22, 2, '#D6F0FF', '#8A6A3A', 2) + L(`M${n.x + a + 10} ${n.y + 64}v22M${n.x + a} ${n.y + 75}h20`, '#8A6A3A', 1.5)).join('')}${b(0)}
      ${bongDat(Z.cay.x, Z.cay.y, 48)}${O(Z.cay.x, Z.cay.y, Z.cay.s, T('tree'))}${b(2)}
      ${H.car(Z.xe.x, Z.xe.y, Z.xe.c, 'blue')}${b(1)}
      ${[[128, 262, 'red'], [140, 330, 'white'], [342, 238, 'yellow'], [212, 262, 'pink'], [12, 326, 'yellow'], [10, 226, 'pink']].map(q => V.hoa(q[0], q[1], q[2], .8)).join('')}
      ${F(`M${h.x + 4} ${h.y - 8}H${h.x + h.w - 4}V${h.y + 6}H${h.x + 4}z`, '#A9713F', k, 2)}${b(3)}${F(`M${h.x} ${h.y}H${h.x + h.w}L${h.x + h.w - 4} ${h.y + h.h}H${h.x + 4}z`, '#E0AE70', k, 2.5).replace('/>', ' pointer-events="none"/>')}${L(`M${h.x} ${h.y}L${h.x - 13} ${h.y + 13}L${h.x + 3} ${h.y + 21}M${h.x + h.w} ${h.y}L${h.x + h.w + 13} ${h.y + 13}L${h.x + h.w - 3} ${h.y + 21}`, k, 2.5)}
      ${O(Z.vit.x, Z.vit.y, Z.vit.s, T('duck'))}${b(4)}
      ${bongDat(Z.be.x, Z.be.y, 26)}${tat(nguoi(Z.be.x, Z.be.y, Z.be.c, { ao: 'white', quan: 'red', toc: '#5B3416', mu: D.n4.mu }))}${b(5)}
      ${bongDat(Z.ghe.x, Z.ghe.y + 32, 26)}${tat(H.chair(Z.ghe.x, Z.ghe.y, Z.ghe.c, 'brown'))}${b(6)}</svg>`;
  };

  /* ================= ĐỌC VIẾT VÀ NÓI ================= */
  /* tranh lớp học, Đọc viết 2 */
  D.lop = { door: { mau: 'red' }, books: { so: 4, o: ['on', 'table'] }, clock: { so: 1, o: ['on', 'wall'] }, 'teddy bear': { so: 1, o: ['on', 'bookcase'] }, boy: { ve: 'fish' }, girl: { co: 'glasses' }, teacher: { la: 'woman' } };
  /* phố nhỏ, Nói 1 và 2. cham: vùng chạm [x, y, rộng, cao]; cho: chỗ đặt thẻ, v là vùng thả [x, y, rộng, cao] */
  D.pho = {
    bus: { mau: 'yellow' }, birds: { so: 4 }, boy: { lam: 'flying a kite' }, dog: { mau: 'brown', o: ['next to', 'boy'] },
    cham: { birds: [216, 40, 56, 34], kite: [34, 74, 30, 36], bus: [206, 206, 72, 36], dog: [138, 288, 32, 32], boy: [76, 266, 32, 52], frog: [334, 288, 40, 34], shop: [116, 112, 52, 56], tree: [340, 104, 54, 62] },
    cho: { tree: { gt: 'under', x: 372, y: 200, v: [282, 40, 118, 172] }, bus: { gt: 'on', x: 196, y: 174, v: [134, 132, 146, 112] }, shop: { gt: 'in front of', x: 92, y: 196, v: [56, 56, 78, 150] }, dog: { gt: 'next to', x: 196, y: 308, v: [108, 252, 122, 68] } }
  };
  /* con khỉ và chiếc mũ, Đọc viết 5 */
  D.mu = [{ noi: 'beach', tre: 2, dau: 'hat' }, { con: 'monkey', vay: 'pink' }, { cho: 'boat', chuoi: 3 }];

  const troi = (a, b, w, h) => { const i = 'st2t' + (++sid); return `<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${i})"/>`; };
  const den = (x, y, a) => E(x, y, a, 6, 'rgba(60,40,20,.15)'), may = (x, y, s) => O(x, y, s, T('cloud'));
  const co = m => ({ red: '#E5484D', yellow: '#FFC933' }[m] || M[m]);
  /* xe buýt, đầu xe bên phải; nóc ở y = -70 */
  const bus = m => { const c = co(m), d = ST.pha(c, -.28); return E(0, 0, 74, 5, 'rgba(30,30,70,.15)') + F('M-70 -10V-60Q-70 -70 -60 -70H54Q64 -70 66 -60L70 -34V-10z', c, d, 2) + R(-70, -28, 140, 5, 0, d) + [-60, -36, -12, 12].map(x => R(x, -60, 19, 22, 3, '#CDEBFF', d, 1.6)).join('') + F('M38 -60H56Q60 -60 61 -56L65 -38H38z', '#CDEBFF', d, 1.6) + R(37, -36, 14, 26, 2, ST.pha(c, .35), d, 1.6) + R(64, -24, 6, 7, 2, '#fff') + [-42, 24].map(x => C(x, -9, 12, vien) + C(x, -9, 5, '#C9D3E6')).join(''); };
  const shop = () => E(0, 0, 58, 5, 'rgba(30,30,70,.13)') + R(-50, -112, 100, 112, 3, '#FFF3D9', '#D9BE86', 1.6) + R(-44, -108, 88, 22, 5, '#2FA65A') + `<text x="0" y="-91.5" text-anchor="middle" font-size="17" font-weight="900" letter-spacing="3" fill="#fff" font-family="var(--font)">SHOP</text>` + [0, 1, 2, 3, 4, 5].map(i => F(`M${-54 + i * 18} -82H${-36 + i * 18}V-68Q${-45 + i * 18} -58 ${-54 + i * 18} -68z`, i % 2 ? '#fff' : '#E5484D', '#C2363B', 1)).join('') + R(-42, -54, 48, 34, 3, '#CDEBFF', '#A9713F', 2.4) + O(-28, -22, .42, T('apple')) + O(-9, -22, .42, T('apple', { c: '#FF9226' })) + R(14, -54, 28, 54, 3, '#3D86EE', '#2B68C4', 1.6) + R(19, -48, 18, 20, 2, '#CDEBFF') + C(37, -20, 2, '#FFE07A');
  const chimBay = (x, y, s) => O(x, y, s, L('M-15 -5Q-7 -13 0 -1Q7 -13 15 -5', '#3B4F8C', 4.6) + E(0, 1, 6, 4, '#3B4F8C') + F('M6 0L12 2L6 4z', '#FF9A1F'));
  const dua = (x, y, s) => O(x, y, s, F('M-7 0Q-2 -50 8 -96L17 -94Q8 -48 9 0z', '#B97A48', '#8A5A2B', 2) + L('M-4 -20H8M-1 -40H9M3 -60H12M7 -78H14', '#8A5A2B', 2) + [[-46, -96, -20, -124], [-42, -76, -22, -112], [62, -92, 38, -124], [58, -72, 36, -110], [10, -134, 4, -116]].map(q => F(`M12 -96Q${q[2]} ${q[3]} ${q[0]} ${q[1]}Q${q[2] + (q[0] < 12 ? 8 : -8)} ${q[3] + 16} 12 -92z`, '#4FB04F', '#2F8A3A', 1.6)).join('') + C(6, -90, 6, '#8A5A2B') + C(17, -88, 6, '#7A4B22'));
  const chuoi = (x, y, s, r) => `<g transform="rotate(${r} ${x} ${y})">${V.chuoi(x, y, s)}</g>`;
  const S = {
    lop() {
      const d = D.lop, W = 400, Hc = 320; let g = troi('#FFF1D6', '#FFF8E9', W, Hc) + R(0, 206, W, 114, 0, '#E3B98A') + [228, 258, 290].map(y => R(0, y, W, 1.6, 0, 'rgba(140,85,40,.18)')).join('') + R(0, 200, W, 8, 0, '#fff');
      g += O(44, 206, 1.24, T('door', { c: co(d.door.mau) }));
      for (let i = 0; i < d.clock.so; i++) g += O(112, 82, .95, T('clock'));
      g += R(146, 26, 150, 92, 6, '#A9713F') + R(153, 33, 136, 78, 3, '#2F7D5B') + `<text x="221" y="82" text-anchor="middle" font-size="34" font-weight="800" fill="#EAF7EF" font-family="var(--font)" letter-spacing="6">ABC</text>` + R(196, 118, 50, 5, 2, '#8C5630');
      g += den(130, 216, 30) + O(130, 216, .95, T('mum', { arm: 'wave', top: '#8B62D9' }));
      /* giá sách, gấu bông ngồi trên nóc */
      const x0 = 312, y0 = 112; g += den(354, 218, 46) + R(x0, y0, 84, 106, 4, '#C98A4E', '#8A5A2B', 2.4) + [0, 1, 2].map(i => R(x0 + 6, y0 + 6 + i * 33, 72, 28, 2, '#8A5A2B')).join('') + [0, 1, 2].map(k => ['#E5484D', '#3D86EE', '#FFC933', '#2FA65A', '#8B62D9', '#FF9226', '#5AA9F7'].map((m, i) => R(x0 + 9 + i * 9.5, y0 + 10 + k * 33 + (i * (k + 2) % 3) * 2, 8, 24 - (i * (k + 2) % 3) * 2, 1.4, m)).join('')).join('') + O(354, y0 + 2, .72, T('teddy'));
      /* bàn và sách */
      g += den(222, 296, 66) + R(162, 236, 9, 60, 3, '#B87A3F') + R(275, 236, 9, 60, 3, '#B87A3F') + R(152, 228, 142, 11, 5, '#D99A5B') + R(152, 235, 142, 5, 2, '#B87A3F');
      const n = d.books.so, ms = ['#E5484D', '#2D7FF9', '#2FA65A', '#8B62D9', '#FF9226']; for (let i = 0; i < n; i++) g += O(223 + (i - (n - 1) / 2) * 33, 228, .47, T('book', { c: ms[i] }));
      /* bạn trai vẽ con cá */
      g += den(42, 312, 32) + O(44, 312, 1.02, T('easel', { pic: R(-33, -83, 66, 48, 0, '#E3F4FF') + O(0, -44, .66, T(d.boy.ve)) })) + den(112, 314, 24) + O(112, 314, .98, T('ben', { top: '#FFC933', bot: '#2B68C4', arm: 'out' })) + L('M81 274L66 262', '#9A6236', 3.6) + C(65, 261, 3.6, '#FF9A3C');
      g += den(336, 312, 24) + O(336, 312, 1, T('anna', { gl: d.girl.co === 'glasses' ? 1 : 0, arm: 'wave', top: '#5AA9F7' }));
      return [W, Hc, g, 'A classroom'];
    },
    pho(dat) {
      const d = D.pho, W = 400, Hc = 320; let g = troi('#A9DFFF', '#E9F8FF', W, Hc) + C(284, 26, 15, '#FFE07A') + may(140, 34, .7) + may(384, 40, .5);
      g += F('M0 150Q100 126 210 146T400 138V206H0z', '#B5E19A') + R(0, 186, W, 22, 0, '#EADFC8') + R(0, 206, W, 40, 0, '#8E99AE') + L('M6 227H396', '#fff', 3, ' stroke-dasharray="16 12"') + R(0, 246, W, 74, 0, '#97D27F') + R(0, 246, W, 5, 0, '#D9DEE8');
      g += O(116, 190, 1.08, shop()) + E(340, 198, 46, 6, 'rgba(30,60,30,.16)') + O(340, 198, .94, T('tree'));
      const vt = [[186, 44], [216, 24], [222, 56], [252, 42], [160, 62]]; for (let i = 0; i < d.birds.so; i++) g += chimBay(vt[i][0], vt[i][1], .82);
      g += O(206, 240, 1, bus(d.bus.mau));
      g += E(334, 300, 58, 17, '#6FBF62') + E(334, 299, 52, 13.5, '#7CC6F2') + L('M296 302Q302 299 308 302M358 306Q364 303 370 306', '#fff', 2) + O(334, 303, .6, T('v_ech'));
      g += [[20, 314, '#FF7AA2'], [252, 312, '#FFC933'], [268, 270, '#fff'], [388, 268, '#FF7AA2']].map(q => O(q[0], q[1], .5, T('flower', { c: q[2] }))).join('');
      g += L('M34 92Q26 170 42 245', '#7F92B5', 1.6) + O(34, 122, .74, T('kite').replace(/<path d="M0 -40Q-10[^>]*>/, '').replace(/<path d="M-4 -14L[^>]*>/, ''));
      g += O(70, 314, '-.98 .98', T('ben', { top: '#E5484D', bot: '#2B68C4', arm: 'wave' })) + O(138, 314, .66, T('dog'));
      (dat || []).forEach(t => { const z = d.cho[t[1]]; g += `<g class="st-b-dat">${datThe(t[0], z.x, z.y, 40)}</g>`; });
      return [W, Hc, g, 'A street'];
    },
    mu(i) {
      const d = D.mu[i], W = 360, Hc = 270; let g = troi('#AEE3FF', '#EAF8FF', W, Hc) + C(214, 34, 15, '#FFE07A') + may(70, 48, .8) + may(150, 34, .5);
      g += R(0, 116, W, 60, 0, '#6FC3F0') + R(0, 116, W, 14, 0, '#58B2E6') + L('M20 142q8 -5 16 0t16 0M120 136q8 -5 16 0t16 0M210 148q8 -5 16 0t16 0M70 158q8 -5 16 0t16 0', '#BFE6FA', 2.6) + F('M0 172Q90 160 180 170T360 166V270H0z', '#EAF8FF') + F('M0 177Q90 165 180 175T360 171V270H0z', '#F9E3B0') + F('M0 232Q120 220 240 232T360 228V270H0z', '#F4D797') + voSo(24, 256, .6, 'pink') + voSo(340, 254, .6, 'purple') + voSo(196, 260, .5, 'orange');
      const gai = o => T('anna', Object.assign({ top: co(D.mu[1].vay), shoe: '#8B47EA' }, o)), trai = o => T('ben', Object.assign({ top: '#2D7FF9' }, o)), ong = o => T('grandpa', Object.assign({ top: '#6BAA3A' }, o)), mu = (x, y, s, r) => O(x, y, s, T('hat'), r), cay = den(306, 214, 40) + dua(300, 214, 1.18);
      if (i === 0) g += cay + den(66, 246, 26) + O(66, 246, 1.04, gai({ arm: 'wave' })) + den(140, 254, 26) + O(140, 254, 1.04, trai({ arm: 'out' })) + O(182, 254, .55, T('ball')) + den(232, 246, 30) + O(232, 246, 1.05, ong({ hat: d.dau === 'hat' }));
      if (i === 1) g += cay + O(306, 112, .72, T(d.con)) + mu(306, 65, .86) + den(66, 246, 26) + O(66, 246, 1.04, gai({ arm: 'up', mood: 'wow' })) + den(148, 256, 26) + O(148, 256, 1.04, trai({ arm: 'up', mood: 'wow' })) + den(226, 248, 30) + O(226, 248, 1.05, ong({ arm: 'up', mood: 'wow' }));
      if (i < 2) for (let k = 0; k < D.mu[2].chuoi; k++) g += chuoi(272 + k * 26, 244, 31, -70);   /* chuối ở trên cát, sang tranh 3 thì nằm trong thuyền */
      if (i === 2) { g += dua(8, 206, .95) + den(48, 244, 26) + O(48, 244, 1, gai({ arm: 'wave' })) + den(112, 254, 26) + O(112, 254, 1, trai({ arm: 'wave' })) + den(176, 242, 28) + O(176, 242, .98, ong({ hat: 1, arm: 'wave' })) + den(278, 252, 70) + O(248, 236, .74, T('monkey')); for (let k = 0; k < d.chuoi; k++) g += chuoi(278 + k * 27, 197, 31, -70); g += O(280, 214, 1.4, canThuyen(46, 'red')); }
      return [W, Hc, g, 'Picture ' + (i + 1)];
    }
  };

  /* ----- hình nhỏ: [hình, x, y, rộng, cao], gốc ở giữa chân ----- */
  const vay = (c, d) => F('M-13 -78 -20 -58 -11 -54 -14 -40 -30 -4Q0 6 30 -4L14 -40 11 -54 20 -58 13 -78Q0 -68 -13 -78z', c, d, 2.4) + R(-14.5, -43, 29, 6, 2, '#fff', d, 1.4) + [[-16, -14], [0, -10], [16, -14], [-8, -26], [8, -26]].map(p => C(p[0], p[1], 2.8, '#fff')).join('') + L('M-13 -78Q0 -68 13 -78', d, 2.6);
  const quan = () => F('M-22 -84H22L28 -4H5L0 -56 -5 -4H-28z', '#4A7CC7', '#2B5596', 2.6) + R(-22, -86, 44, 9, 2, '#3A69B0', '#2B5596', 2) + C(0, -81.5, 2, '#FFD02E') + L('M0 -77V-60M-19 -72Q-14 -64 -8 -76M19 -72Q14 -64 8 -76', '#2B5596', 1.8) + L('M-26 -11H-6M6 -11H26', '#DCE8FA', 2);
  const trung = () => F('M0 -48C11 -48 18 -29 18 -17 18 -6 10 0 0 0S-18 -6 -18 -17C-18 -29 -11 -48 0 -48z', '#FFF3E0', '#DDBF92', 1.8) + E(-6, -30, 3.4, 7, '#fff');
  const choDuoi = () => T('dog').replace('M18 -10Q34 -20 32 -32', 'M17 -7Q46 -6 45 -30Q44 -46 55 -54');   /* chó đuôi dài, dùng cho bài đọc */
  const N2 = {
    egg: () => [trung(), -34, -52, 68, 56], chair: () => [T('chair'), -40, -84, 80, 90],
    jeans: () => [quan(), -44, -92, 88, 96],
    camera: () => [R(-40, -50, 80, 50, 9, '#4B5C80', '#2B3553', 2.6) + R(-15, -60, 30, 14, 4, '#4B5C80', '#2B3553', 2.4) + R(-40, -36, 80, 8, 0, '#6B7FA8') + C(0, -25, 20, '#D9DEE8', '#2B3553', 2.6) + C(0, -25, 13.5, '#1E2A4C') + C(0, -25, 7, '#3D86EE') + C(-4, -29, 3, '#fff') + R(22, -47, 11, 7, 2, '#FFE07A', '#2B3553', 1.4) + R(-34, -55, 13, 6, 2, '#E5484D', '#2B3553', 1.4), -46, -66, 92, 72],
    glasses: () => [[-22, 22].map(x => R(x - 17, -40, 34, 28, 11, 'rgba(190,228,255,.75)', '#E5484D', 5)).join('') + L('M-5 -30Q0 -35 5 -30', '#E5484D', 5) + L('M-39 -31 -46 -44 -40 -50M39 -31 46 -44 40 -50', '#B8323A', 4.4) + L('M-29 -31 -22 -35M15 -31 22 -35', '#fff', 3), -54, -58, 108, 54],
    watermelon: () => [O(0, 32, 1.5, T('watermelon')), -56, -16, 112, 60],
    crocodile: () => [E(0, 0, 66, 5, 'rgba(30,30,70,.13)') + F('M-8 -30Q-40 -34 -76 -8 -44 -6 -14 -6z', '#4FA65A', '#2F7A3C', 2.2) + [-36, 22].map(x => R(x, -16, 13, 16, 5, '#3F9150', '#2F7A3C', 2)).join('') + F('M-30 -16Q-30 -38 0 -38H34Q44 -48 52 -38L92 -28Q98 -24 92 -20L42 -16 20 -6H-14Q-30 -6 -30 -16z', '#5FBB69', '#2F7A3C', 2.4) + F('M-22 -10Q0 -20 26 -12L18 -6H-14Q-20 -6 -22 -10z', '#D5EEA8') + [-24, -10, 4, 18].map(x => F(`M${x - 6} -36L${x} -47L${x + 6} -37z`, '#3F9150', '#2F7A3C', 1.8)).join('') + F('M46 -17 50 -10 54 -18 58 -11 62 -19 66 -12 70 -20 74 -13 78 -20 82 -15 86 -21z', '#fff', '#B9C1D1', 1) + L('M42 -17 92 -21', '#2F7A3C', 2.2) + C(42, -42, 7, '#5FBB69', '#2F7A3C', 2) + C(43, -43, 4.2, '#fff') + C(44, -43, 2.3, vien) + C(88, -28, 1.7, '#2F7A3C') + [-14, 8].map(x => R(x, -14, 13, 14, 5, '#5FBB69', '#2F7A3C', 2)).join(''), -82, -56, 184, 62],
    skirt: () => [F('M-18 -62H18L34 -6Q0 6 -34 -6z', '#8B62D9', '#6340B0', 2.6) + R(-19, -66, 38, 9, 3, '#A98BE8', '#6340B0', 2.2) + L('M-8 -56 -15 -4M8 -56 15 -4M0 -56V-1', '#6340B0', 2), -44, -72, 88, 76],
    hat: () => [T('hat', { c: '#FF9226' }), -38, -38, 76, 44], sock: () => [T('sock', { c: '#2FA65A' }), -26, -50, 60, 56], dress: () => [vay('#FF7AA2', '#C74873'), -44, -86, 88, 94], jacket: () => [T('jacket'), -42, -58, 84, 64],
    handbag: () => [L('M-18 -44Q-18 -76 0 -76T18 -44', '#9C2F4B', 5.5) + F('M-32 -46H32L38 -4Q38 2 32 2H-32Q-38 2 -38 -4z', '#D9486B', '#9C2F4B', 2.6) + F('M-33 -40Q0 -12 33 -40', 'none', '#9C2F4B', 2.6) + R(-7, -31, 14, 12, 3, '#FFD02E', '#C99200', 2), -46, -82, 92, 90],
    dog: () => [choDuoi(), -44, -86, 108, 92], tail: () => [choDuoi() + `<ellipse cx="43" cy="-31" rx="20" ry="33" fill="none" stroke="#F2603A" stroke-width="3" stroke-dasharray="6 4"/>`, -44, -86, 112, 92],
    house: () => [STB.V.house(), -62, -108, 124, 114], ball: () => [T('ball', { c: '#3D86EE' }), -26, -44, 52, 48], bed: () => [T('bed'), -66, -66, 132, 70], water: () => STB.N.water(), guitar: () => STB.N.guitar(), lamp: () => [T('lamp'), -34, -80, 68, 84],
    meat: () => [E(0, -8, 40, 7, '#E8EEF8', '#B9C7DD', 1.6) + F('M-30 -18Q-34 -40 -8 -42 24 -44 32 -26 34 -10 8 -8 -26 -6 -30 -18z', '#C65A45', '#8E3527', 2.4) + F('M-22 -20Q-24 -34 -6 -35 18 -37 24 -25 24 -15 6 -14 -20 -12 -22 -20z', '#E58672') + E(10, -25, 7, 5, '#FFF3E3', '#D9A78C', 1.8) + L('M-14 -27Q-8 -31 -2 -28M-12 -20Q-4 -23 2 -19', '#FFD9CC', 2.4), -46, -50, 92, 54],
    /* thẻ của phần Nói */
    apple: () => [T('apple'), -24, -42, 48, 46], teddy: () => STB.N.teddy(), pencil: () => STB.N.pencil(), book: () => [T('book'), -34, -44, 68, 48],
    kite: () => [T('kite'), -34, -106, 68, 122], tshirt: () => [T('tshirt', { c: '#3D86EE' }), -36, -52, 72, 56], cat: () => [T('cat'), -36, -92, 84, 98], icecream: () => [STB.V.icecream(), -20, -46, 40, 54],
    mau: () => [['#E5484D', '#FF9226', '#FFC933', '#2FA65A', '#3D86EE', '#8B62D9'].map((m, i) => O(-40 + i * 16, 0, 1, R(-6, -58, 12, 58, 2, m, ST.pha(m, -.25), 1.4) + F('M-6 -58H6L0 -72z', '#FBE3C2', '#C9A97E', 1.2) + F('M-2.5 -66H2.5L0 -72z', m))).join(''), -52, -78, 104, 84],
    sang: () => [E(0, -3, 60, 7, '#E8EEF8', '#B9C7DD', 1.6) + O(-34, -4, 1, T('milk')) + O(0, -4, .8, T('bread')) + O(36, -4, .72, trung()), -64, -60, 128, 66],
    thu: () => [O(-42, 0, .8, T('cat')) + O(12, 0, .8, T('dog')) + O(56, 0, .8, T('duck')), -76, -76, 168, 82],
    thethao: () => [C(-26, -24, 22, '#fff', vien, 2.4) + F('M-26 -34 -17 -27.5 -20.5 -17H-31.5L-35 -27.5z', vien) + L('M-26 -34V-45M-17 -27.5 -6 -31M-20.5 -17 -14 -7M-31.5 -17 -38 -7M-35 -27.5 -46 -31', vien, 2) + O(28, 0, 1, L('M0 0V-26', '#9A6236', 6) + E(0, -46, 17, 22, 'rgba(255,255,255,.6)', '#E5484D', 4.5) + L('M-8 -64V-28M0 -67V-25M8 -64V-28M-15 -54H15M-16 -45H16M-15 -36H15', '#B9C1D1', 1.4)) + C(56, -9, 8, '#D8EE4A', '#A3B81E', 1.6), -52, -74, 122, 80],
    ban: () => STB.N.ban()
  };
  D.N = N2;
  function datThe(k, x, y, h) { const n = N2[k](), s = h / Math.max(n[4], n[3] * .8); return E(x, y, h * .4, 3.4, 'rgba(30,60,30,.18)') + `<g transform="translate(${(x - (n[1] + n[3] / 2) * s).toFixed(1)} ${(y - (n[2] + n[4]) * s + 2).toFixed(1)}) scale(${s.toFixed(3)})">${n[0]}</g>`; }
  D.hinh = (k, mota) => { const n = N2[k](); return `<svg class="st-b-h" viewBox="${n[1]} ${n[2]} ${n[3]} ${n[4]}" ${mota ? `role="img" aria-label="${mota}"` : 'aria-hidden="true"'} data-hinh="${k}">${n[0]}</svg>`; };
  D.canh = (k, o, them) => { const n = S[k](o); return `<svg class="st-b-canh" viewBox="0 0 ${n[0]} ${n[1]}" role="img" aria-label="${n[3]}">${n[2]}${them || ''}</svg>`; };
})();
