/* ===== ST · Tranh dùng chung và tranh phần Nghe. Mọi vị trí, màu nằm trong dữ liệu ST.N1 tới ST.N4, lời thoại lấy từ đó ===== */
ST.M = { red: '#E5383B', blue: '#2D7FF9', green: '#22A559', yellow: '#FFD02E', orange: '#FF8A1F', purple: '#8E4BE0', pink: '#FF86B8', brown: '#9A6236', black: '#3A3A46', white: '#FFFFFF', grey: '#A3ABBA' };
ST.MV = { red: 'đỏ', blue: 'xanh dương', green: 'xanh lá', yellow: 'vàng', orange: 'cam', purple: 'tím', pink: 'hồng', brown: 'nâu', black: 'đen', white: 'trắng', grey: 'xám' };
/* trộn màu: k < 0 đậm hơn, k > 0 nhạt hơn */
ST.pha = (m, k) => { m = ST.M[m] || m; const n = parseInt(m.slice(1), 16), t = k < 0 ? 0 : 255, a = Math.abs(k); return '#' + [16, 8, 0].map(s => Math.round(((n >> s) & 255) * (1 - a) + t * a).toString(16).padStart(2, '0')).join(''); };
(() => {
  const M = m => ST.M[m] || m, D = m => m === 'white' || m === '#FFFFFF' ? '#8A93A8' : ST.pha(m, -.28), N = (m, k) => ST.pha(m, k == null ? .35 : k);
  const G = (x, y, co, s) => `<g transform="translate(${x} ${y}) scale(${+(co / 100).toFixed(4)})">${s}</g>`;
  const L = (d, m, w, x) => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x || ''}/>`;
  const F = (d, f, s, w) => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w || 3}" stroke-linejoin="round"` : ''}/>`;
  const C = (x, y, r, f, s, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w || 3}"` : ''}/>`;
  const E = (x, y, a, b, f, s, w) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w || 3}"` : ''}/>`;
  const R = (x, y, w, h, r, f, s, k) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${k || 3}"` : ''}/>`;
  const MAT = '#2B2540';

  /* ----- Vật dùng chung ----- */
  Object.assign(ST.H, {
    ball: (x, y, co, m = 'red') => G(x, y, co, C(0, 0, 45, M(m), D(m), 5) + L('M-31 -32Q-4 0 -31 32M31 -32Q4 0 31 32', m === 'white' ? '#B9C1D1' : N(m, .6), 5) + (m === 'white' ? '' : E(-9, -28, 13, 7, '#fff').replace('/>', ' opacity=".55" transform="rotate(-20 -9 -28)"/>'))),
    car: (x, y, co, m = 'red') => G(x, y, co, F('M-27 -4 -16 -24Q-14 -28 -9 -28H14Q19 -28 22 -24L33 -4z', N(m, .15), D(m)) + F('M-19 -6 -11 -20H0V-6zM6 -6V-20H15L24 -6z', '#D6F0FF', D(m), 2) + F('M-46 16V4Q-46 -5 -36 -6H36Q46 -5 47 6V16Q47 20 43 20H-42Q-46 20 -46 16z', M(m), D(m)) + R(40, 0, 7, 8, 3, '#FFE68A') + R(-46, 0, 6, 8, 3, '#FFB3A8') + R(1, 0, 9, 3.4, 1.7, D(m)) + [-25, 26].map(a => C(a, 20, 12, '#3A3A46') + C(a, 20, 5.5, '#D9DEE8')).join('')),
    kite: (x, y, co, m = 'red') => G(x, y, co, L('M0 26Q12 34 2 41T6 49', '#7A84A0', 2.4) + F('M0 -48 30 -14 0 27 -30 -14z', M(m), D(m)) + F('M0 -48 30 -14H0z', N(m, .4)) + F('M0 27 -30 -14H0z', N(m, .22)) + L('M0 -48V27M-30 -14H30', D(m), 2.4) + F('M4 37l-9 -5v9zM4 37l9 -5v9z', '#FFD02E', '#D99A00', 1.6)),
    hat: (x, y, co, m = 'red') => G(x, y, co, E(0, 18, 46, 13, M(m), D(m)) + F('M-27 17Q-28 -25 0 -25T27 17Q0 25 -27 17z', N(m, .12), D(m)) + F('M-27.5 6Q0 15 27.5 6V17Q0 25 -27.5 17z', D(m))),
    cat: (x, y, co, m = 'orange') => { const d = m === 'black' ? '#1E1E28' : m === 'white' ? '#8A93A8' : D(m), b = m === 'white' ? '#F1F3F8' : N(m, m === 'black' ? .16 : .55), t = m === 'black' ? '#C8F06B' : '#fff';
      return G(x, y, co, L('M20 38Q46 40 42 14 40 2 33 6', d, 12) + L('M20 38Q46 40 42 14 40 2 33 6', M(m), 7) + F('M-21 44Q-26 4 0 2T21 44z', M(m), d) + E(0, 30, 10, 13, b) + E(-11, 43, 9, 5.5, M(m), d, 2.5) + E(11, 43, 9, 5.5, M(m), d, 2.5)
        + F('M-26 -20 -27 -46 -9 -36zM26 -20 27 -46 9 -36z', M(m), d) + F('M-22.5 -28 -23 -39 -15 -34zM22.5 -28 23 -39 15 -34z', '#FFB6C8') + E(0, -17, 28, 22.5, M(m), d) + E(0, -9, 13, 9, b)
        + E(-11, -20, 5, 6, t, d, 1.5) + E(11, -20, 5, 6, t, d, 1.5) + E(-11, -19.5, 2.3, 4.5, MAT) + E(11, -19.5, 2.3, 4.5, MAT) + F('M-3.5 -12.5h7L0 -9z', '#FF7F9F') + L('M0 -9Q-3 -4 -7 -6M0 -9Q3 -4 7 -6', m === 'black' ? '#E8E8F0' : MAT, 1.8) + L('M-20 -10 -36 -13M-20 -6 -35 -4M20 -10 36 -13M20 -6 35 -4', m === 'black' ? '#A9A9B8' : d, 1.6)); },
    dog: (x, y, co, m = 'brown') => { const d = D(m), s = N(m, .5); return G(x, y, co, L('M-34 2Q-48 -4 -45 -20', d, 11) + L('M-34 2Q-48 -4 -45 -20', M(m), 6) + [[-26, 0], [15, 0]].map(q => R(q[0], 14, 10, 28, 5, ST.pha(m, -.14), d, 2.5)).join('') + F('M-37 6Q-38 -10 -22 -10H20Q31 -8 29 8L27 22Q0 28 -30 22 -37 18 -37 6z', M(m), d) + E(-4, 17, 20, 6, s) + [[-36, 0], [5, 0]].map(q => R(q[0], 14, 11, 31, 5.5, M(m), d, 2.5) + E(q[0] + 6.5, 43, 7, 3.8, s, d, 2)).join('')
      + L('M12 -7Q20 -1 29 -5', '#E5383B', 5) + C(23, 2, 3.5, '#FFD02E', '#D99A00', 1.2) + F('M4 -26Q4 -44 22 -44T40 -28Q48 -27 48 -19T38 -11H24Q4 -10 4 -26z', M(m), d) + F('M33 -25Q48 -29 48 -19T36 -11Q27 -11 33 -25z', s) + E(46, -24, 4, 3.2, MAT) + L('M35 -15Q41 -13 44 -17', MAT, 2) + C(28, -30, 3.2, MAT) + C(29, -31, 1, '#fff') + F('M7 -42Q-6 -38 -3 -20 0 -9 8 -14 16 -24 15 -42z', d)); },
    tree: (x, y, co, m = 'green') => G(x, y, co, F('M-8 48Q-3 30 -7 8H7Q4 30 9 48z', '#A9713F', '#7C4F28') + L('M-3 18Q-14 10 -16 2M3 16Q12 10 14 2', '#7C4F28', 4) + [[-22, -8, 19], [22, -8, 19], [-13, -26, 18], [14, -27, 18], [0, -14, 22]].map(q => C(q[0], q[1], q[2] + 1.5, D(m))).join('') + [[-22, -8, 18], [22, -8, 18], [-13, -26, 17], [14, -27, 17], [0, -14, 22]].map(q => C(q[0], q[1], q[2] - .5, M(m))).join('') + [[-15, -30, 7], [9, -32, 6], [-25, -11, 6], [18, -12, 6], [-2, -16, 7]].map(q => C(q[0], q[1], q[2], N(m, .28))).join('')),
    boat: (x, y, co, m = 'red') => G(x, y, co, R(-3, -44, 5, 60, 2, '#9A6236') + F('M5 -40Q38 -16 36 8H5z', '#fff', '#8A93A8', 2.6) + F('M-6 -32Q-28 -10 -28 8H-6z', '#FFF0B8', '#C99B2C', 2.6) + F('M2 -45 20 -41 2 -36z', M(m)) + F('M-44 14H44Q40 40 22 40H-22Q-40 40 -44 14z', M(m), D(m)) + F('M-42 20H42L40 26H-40z', '#fff') + L('M-48 42Q-40 36 -32 42T-16 42 0 42 16 42 32 42 48 42', '#4AA8E8', 4)),
    book: (x, y, co, m = 'blue') => G(x, y, co, F('M-32 -38H28Q33 -38 33 -33V34H-28Q-34 34 -34 28V-32Q-34 -38 -32 -38z', M(m), D(m)) + F('M-28 34H33V42H-27Q-34 41 -34 33 -34 28 -28 28H33V34z', '#FFFDF4', D(m), 2.6) + L('M-26 -37V27', D(m), 3) + R(-14, -26, 36, 22, 4, '#FFFDF4') + C(4, -15, 7, '#FFD02E') + L('M-10 8H18M-6 16H14', N(m, .6), 3.5)),
    chair: (x, y, co, m = 'brown') => { const d = D(m); return G(x, y, co, R(-27, -46, 7, 90, 3, ST.pha(m, -.1), d, 2.5) + R(20, -46, 7, 90, 3, ST.pha(m, -.1), d, 2.5) + R(-22, -42, 44, 11, 4, M(m), d, 2.5) + R(-22, -24, 44, 9, 4, M(m), d, 2.5) + F('M-29 -1H29L34 8V13H-34V8z', N(m, .18), d, 2.8) + R(-33, 13, 7.5, 35, 3, M(m), d, 2.5) + R(25.5, 13, 7.5, 35, 3, M(m), d, 2.5)); },
    phone: (x, y, co, m = 'black') => G(x, y, co, R(-24, -46, 48, 92, 9, M(m), D(m)) + R(-19, -37, 38, 70, 3, '#D9F1FF') + R(-6, -42.5, 12, 2.6, 1.3, '#9AA3B8') + C(0, 39.5, 3.4, '#C9D0DE') + [['#22A559', -11, -27], ['#FFD02E', 0, -27], ['#FF86B8', 11, -27], ['#2D7FF9', -11, -15], ['#FF8A1F', 0, -15], ['#8E4BE0', 11, -15]].map(q => R(q[1] - 4, q[2] - 4, 8, 8, 2.2, q[0])).join('') + F('M-19 33V20Q-8 8 2 18T19 14V30Q19 33 16 33z', '#9BDDB0')),
    apple: (x, y, co, m = 'red') => G(x, y, co, F('M0 -20Q-14 -32 -30 -22 -46 -8 -36 18 -26 44 -10 42 0 38 10 42 26 44 36 18 46 -8 30 -22 14 -32 0 -20z', M(m), D(m)) + E(-20, -4, 7, 12, '#fff').replace('/>', ' opacity=".5" transform="rotate(20 -20 -4)"/>') + L('M0 -18Q-1 -34 7 -44', '#7C4F28', 5) + F('M4 -30Q12 -48 32 -42 24 -26 4 -30z', '#22A559', '#157A3E', 2.5))
  });

  /* ----- Một bạn nhỏ: cao 100 đơn vị, gốc ở chỗ đứng ----- */
  ST.nguoi = (x, y, cao, o = {}) => {
    const da = o.da || '#FBD3B0', dd = '#D99B72', toc = o.toc || '#4A2F1B', ao = o.ao || 'red', q = o.quan || 'blue', ha = o.ngoi ? 24 : 0, n = o.nhin || 0;
    const T = o.tay || [[-19, -31], [19, -31]], Ch = o.chan || (o.ngoi ? [[-15, -3], [15, -3]] : [[-7, -3], [7, -3]]), Y = v => v + ha;
    const khuyu = (s, h) => { const mx = (s[0] + h[0]) / 2, my = (s[1] + h[1]) / 2, k = Math.sign(s[0]) || 1, dx = Math.abs(h[0] - s[0]) < 20 ? 6 * k : 0; return [mx + dx, my + 4]; };
    const tay = (h, k) => { const s = [11 * k, Y(-52)], c = (o.khuyu && o.khuyu[k < 0 ? 0 : 1]) || khuyu(s, h), m1 = [(s[0] + c[0]) / 2, (s[1] + c[1]) / 2], mid = [(s[0] + 2 * c[0] + h[0]) / 4, (s[1] + 2 * c[1] + h[1]) / 4]; return L(`M${s}Q${c} ${h}`, dd, 9) + L(`M${s}Q${c} ${h}`, da, 6.6) + L(`M${s}Q${m1} ${mid}`, D(ao), 10.5) + L(`M${s}Q${m1} ${mid}`, M(ao), 8) + C(h[0], h[1], 4.6, da, dd, 1.3); };
    const chan = (f, k) => { const s = [6 * k, Y(-32)], g = (o.goi && o.goi[k < 0 ? 0 : 1]) || (o.ngoi ? [24 * k, -13] : [(s[0] + f[0]) / 2 + 1.5 * k, (s[1] + f[1]) / 2]), m = o.vay ? da : M(q), d = o.vay ? dd : D(q), hx = o.huong || k; return L(`M${s}Q${g} ${f}`, d, 12) + L(`M${s}Q${g} ${f}`, m, 9.5) + E(f[0] + 2.5 * hx, f[1] + .5, 7.5, 4.2, M(o.giay || 'white'), '#7A84A0', 1.5); };
    const K = o.kieu || 'ngan', hy = Y(-76), dt = ST.pha(toc, -.3);
    const sau = K === 'dai' ? F(`M-19 ${hy - 4}Q-25 ${hy + 28} -17 ${hy + 31}H17Q25 ${hy + 28} 19 ${hy - 4}z`, toc, dt, 1.5) : K === 'duoi' ? F(`M12 ${hy - 10}Q34 ${hy - 12} 30 ${hy + 16} 24 ${hy + 16} 20 ${hy + 2}z`, toc, dt, 1.5) + C(16, hy - 8, 3.2, ST.M.pink) : K === 'hai' ? [-1, 1].map(k => E(23 * k, hy + 9, 6, 12, toc, dt, 1.5) + C(19 * k, hy - 1, 3, ST.M.yellow)).join('') : '';
    const mai = K === 'xoan' ? [[-15, -7], [-12, -14], [-4, -18], [5, -18], [12, -14], [15.5, -7], [0, -14]].map(p => C(p[0], hy + p[1], 7, toc)).join('') : K === 'ngan' ? F(`M-18.5 ${hy - 1}Q-21 ${hy - 21} 0 ${hy - 21.5}T18.5 ${hy - 1}Q14 ${hy - 6} 12 ${hy - 11} 2 ${hy - 6} -8 ${hy - 10} -14 ${hy - 8} -18.5 ${hy - 1}z`, toc, dt, 1.2) : F(`M-19 ${hy + 4}Q-22 ${hy - 21} 0 ${hy - 21.5}T19 ${hy + 4}Q17 ${hy - 6} 6 ${hy - 13} -6 ${hy - 5} -15 ${hy - 5} -18 ${hy - 2} -19 ${hy + 4}z`, toc, dt, 1.2);
    const mu = o.mu ? E(0, hy - 10, 26, 5.5, M(o.mu), D(o.mu), 1.6) + F(`M-15.5 ${hy - 11}Q-16 ${hy - 29} 0 ${hy - 29}T15.5 ${hy - 11}Q0 ${hy - 7} -15.5 ${hy - 11}z`, N(o.mu, .12), D(o.mu), 1.6) + L(`M-15 ${hy - 13.5}Q0 ${hy - 9.5} 15 ${hy - 13.5}`, D(o.mu), 3) : '';
    const than = F(`M-9 ${Y(-58)}Q0 ${Y(-55)} 9 ${Y(-58)} 14.5 ${Y(-57)} 14.5 ${Y(-50)}L14 ${Y(-30)}H-14L-14.5 ${Y(-50)}Q-14.5 ${Y(-57)} -9 ${Y(-58)}z`, M(ao), D(ao), 1.6);
    const vay = o.vay ? F(`M-13 ${Y(-34)}H13L20 ${Y(-17)}Q0 ${Y(-13)} -20 ${Y(-17)}z`, M(o.vay), D(o.vay), 1.6) : '';
    return `<g transform="translate(${x} ${y}) scale(${+(cao / 100).toFixed(4)})">${sau}${chan(Ch[0], -1)}${chan(Ch[1], 1)}${than}${vay}${o.sauTay || ''}${R(-4, Y(-61), 8, 6, 3, da)}
      ${E(-18, hy + 2, 3.6, 4.6, da, dd, 1.2)}${E(18, hy + 2, 3.6, 4.6, da, dd, 1.2)}${E(0, hy, 18, 17.5, da, dd, 1.3)}${mai}
      ${o.nham ? L(`M${-9 + n} ${hy + 3}q3 3 6 0M${3 + n} ${hy + 3}q3 3 6 0`, MAT, 1.8) : E(-6.5 + n, hy + 2, 2.3, 3, MAT) + E(6.5 + n, hy + 2, 2.3, 3, MAT) + C(-5.8 + n, hy + 1, .8, '#fff') + C(7.2 + n, hy + 1, .8, '#fff')}
      ${E(-11 + n * .6, hy + 8, 3, 2, '#FF9C9C').replace('/>', ' opacity=".55"/>')}${E(11 + n * .6, hy + 8, 3, 2, '#FF9C9C').replace('/>', ' opacity=".55"/>')}${o.mieng === 'o' ? E(n, hy + 9.5, 2.6, 3, '#B4443B') : F(`M${-4.5 + n} ${hy + 7.5}Q${n} ${hy + 13.5} ${4.5 + n} ${hy + 7.5}z`, '#B4443B')}
      ${o.kinh ? [-7, 7].map(k => C(k + n, hy + 2, 6, 'none', '#27367A', 2)).join('') + L(`M${-1 + n} ${hy + 2}h2M${-13 + n} ${hy + 1}L-18 ${hy - 1}M${13 + n} ${hy + 1}L18 ${hy - 1}`, '#27367A', 1.8) : ''}${mu}${o.truoc || ''}${tay(T[0], -1)}${tay(T[1], 1)}${o.sau || ''}</g>`;
  };
  ST.ve = { G, L, F, C, E, R, D, N, M };

  /* ----- Vật riêng của phần Nghe ----- */
  const V = ST.NV = {
    xe: (m, n) => { const b = (x) => C(x, -13, 13, 'none', '#3A3A46', 3.6) + C(x, -13, 2.5, '#3A3A46') + L(`M${x} -25V-1M${x - 12} -13h24`, '#B9C1D1', 1); return b(-23) + b(23) + L('M-23 -13 -9 -33 16 -33 -1 -13zM-9 -33 -1 -13M16 -33 23 -13M16 -33 14 -42 20 -44', D(m), 5) + L('M-23 -13 -9 -33 16 -33 -1 -13zM-9 -33 -1 -13M16 -33 23 -13M16 -33 14 -42 20 -44', M(m), 3) + L('M-9 -33 -11 -38M-17 -39H-5', '#3A3A46', 4) + C(-1, -13, 4, '#3A3A46'); },
    sach: m => F('M0 -9Q-8 -14 -17 -11V7Q-8 4 0 9 8 4 17 7V-11Q8 -14 0 -9z', M(m), D(m), 2) + F('M0 -10Q-7 -14.5 -14 -12V4Q-7 2 0 6 7 2 14 4V-12Q7 -14.5 0 -10z', '#fff', D(m), 1.2) + L('M0 -10V6', D(m), 1.4),
    chuoi: (x, y, co) => G(x, y, co, F('M-34 -30Q-30 26 26 34 40 34 41 25 0 18 -20 -34 -26 -40 -34 -30z', '#FFD02E', '#C99200') + F('M-34 -30Q-33 -42 -27 -44L-20 -40 -20 -34 -29 -27z', '#8A6A1E') + L('M-26 -20Q-16 18 28 28', '#E8B400', 3) + F('M37 26l5 -1 0 5 -5 3z', '#5E4712')),
    cam: (x, y, co) => G(x, y, co, C(0, 4, 38, ST.M.orange, '#C95F00') + [[-14, -8], [6, 18], [16, -4], [-10, 20], [-22, 8], [2, -2]].map(p => C(p[0], p[1], 1.8, '#D96C00')).join('') + E(-14, -14, 9, 6, '#fff').replace('/>', ' opacity=".45"/>') + L('M0 -32V-39', '#7C4F28', 5) + F('M1 -35Q12 -50 28 -42 18 -28 1 -35z', '#22A559', '#157A3E', 2.5)),
    cap: (x, y, co, m) => G(x, y, co, L('M-14 -28Q-14 -46 0 -46T14 -28', D(m), 6) + F('M-32 -18Q-30 -32 -16 -32H16Q30 -32 32 -18V30Q32 40 22 40H-22Q-32 40 -32 30z', M(m), D(m)) + F('M-32 -16Q0 2 32 -16', 'none', D(m), 3) + R(-20, 10, 40, 24, 6, N(m, .3), D(m), 2.6) + R(-5, -12, 10, 11, 3, '#FFD02E', '#C99200', 2)),
    hoa: (x, y, m, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${L('M0 0V13', '#2F9E50', 2.2)}${E(4, 9, 4, 2, '#2F9E50')}${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-5" rx="3" ry="4.6" fill="${M(m)}" transform="rotate(${a})"/>`).join('')}${C(0, 0, 2.8, '#FFD02E')}</g>`,
    may: (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff"><ellipse rx="27" ry="10"/><circle cx="-10" cy="-8" r="11"/><circle cx="8" cy="-11" r="14"/></g>`,
    kem: () => F('M-5 -1H5L0 13z', '#E9A95B', '#B97A2F', 1.2) + C(0, -5, 6.5, '#FF9CC2', '#D9608F', 1.2)
  };

  /* ===== Nghe 1: công viên ===== viec: việc đang làm (dùng cho lời thoại và giải thích) */
  ST.N1 = {
    du: 'Matt',
    nguoi: [
      { ten: 'Alex', g: 'he', x: 178, y: 162, c: 72, ao: 'red', quan: 'blue', viec: 'kite', vat: 'orange' },
      { ten: 'Kim', g: 'she', x: 300, y: 172, c: 78, ao: 'yellow', quan: 'purple', viec: 'bike', vat: 'red' },
      { ten: 'Ben', g: 'he', x: 58, y: 226, c: 82, ao: 'blue', quan: 'brown', viec: 'book', vat: 'red' },
      { ten: 'Grace', g: 'she', x: 156, y: 258, c: 82, ao: 'pink', vay: 'purple', mu: 'orange', viec: 'paint' },
      { ten: '', g: 'he', x: 312, y: 262, c: 84, ao: 'green', quan: 'blue', mu: 'blue', viec: 'ice' },
      { ten: 'Lucy', g: 'she', x: 60, y: 334, c: 90, ao: 'white', quan: 'red', viec: 'ball', vat: 'blue' },
      { ten: 'Sam', g: 'he', x: 218, y: 336, c: 88, ao: 'green', quan: 'orange', viec: 'dog', vat: 'brown' }
    ]
  };
  const hinhN = {   /* cách đứng, vật cầm theo từng việc (đơn vị của người) */
    kite: p => ST.nguoi(p.x, p.y, p.c, { ao: p.ao, quan: p.quan, toc: '#2E2320', tay: [[-20, -34], [23, -72]], chan: [[-12, -3], [10, -3]], nhin: 3 }) + L(`M${p.x + 17} ${p.y - 53}Q${p.x + 24} 78 ${p.x + 47} 53`, '#7A84A0', 1.3) + ST.H.kite(p.x + 48, 38, 58, p.vat),
    bike: p => G(p.x, p.y, p.c, `<g transform="scale(1.12)">${V.xe(p.vat)}</g>`) + ST.nguoi(p.x - 6, p.y - 8, p.c * .94, { ao: p.ao, quan: p.quan, toc: '#5B3416', kieu: 'duoi', tay: [[20, -44], [27, -43]], khuyu: [[2, -40], [22, -40]], chan: [[2, -4], [12, -14]], goi: [[10, -22], [18, -26]], huong: 1, nhin: 3 }),
    book: p => ST.nguoi(p.x, p.y, p.c, { ao: p.ao, quan: p.quan, toc: '#8A4B1E', kieu: 'xoan', ngoi: 1, tay: [[-15, -17], [15, -17]], truoc: `<g transform="translate(0 -18)">${V.sach(p.vat)}</g>` }),
    paint: p => `<g transform="translate(${p.x + 38} ${p.y})">${L('M-13 2 -4 -58M13 2 4 -58M0 -10V-58', '#9A6236', 3.6)}${R(-19, -54, 38, 34, 2, '#fff', '#8A93A8', 1.8)}${V.hoa(0, -40, 'red', 1.150)}${L('M-14 -23H14', '#22A559', 3)}</g>` + ST.nguoi(p.x, p.y, p.c, { ao: p.ao, vay: p.vay, mu: p.mu, toc: '#3B2416', kieu: 'dai', tay: [[-18, -34], [27, -48]], nhin: 3, sau: L('M27 -48 36 -54', '#9A6236', 2.6) + C(37, -55, 2.6, ST.M.red) }),
    ice: p => `<g transform="translate(${p.x} ${p.y})">${R(-38, -44, 76, 9, 3, '#C58A50', '#8A5A2B', 1.6)}${R(-38, -32, 76, 9, 3, '#C58A50', '#8A5A2B', 1.6)}${R(-40, -18, 80, 8, 3, '#C58A50', '#8A5A2B', 1.6)}${R(-34, -10, 6, 12, 2, '#8A5A2B')}${R(28, -10, 6, 12, 2, '#8A5A2B')}</g>` + ST.nguoi(p.x, p.y + 2, p.c, { ao: p.ao, quan: p.quan, mu: p.mu, toc: '#2E2320', ngoi: .3, tay: [[-19, -26], [26, -44]], chan: [[-8, -3], [8, -3]], goi: [[-10, -14], [10, -14]], sau: `<g transform="translate(26 -56)">${V.kem()}</g>` + C(26, -44, 4.4, '#FBD3B0', '#D99B72', 1.3) }),
    ball: p => ST.nguoi(p.x, p.y, p.c, { ao: p.ao, quan: p.quan, toc: '#E0A93B', kieu: 'hai', tay: [[-24, -42], [23, -46]], chan: [[-6, -3], [22, -12]], goi: [[-8, -18], [18, -28]], huong: 1, nhin: 3 }) + ST.H.ball(p.x + 41, p.y - 11, 25, p.vat),
    dog: p => ST.nguoi(p.x, p.y, p.c, { ao: p.ao, quan: p.quan, toc: '#5B3416', tay: [[-22, -44], [23, -40]], chan: [[-19, -8], [15, -3]], goi: [[-9, -20], [15, -22]], huong: 1, nhin: 3, mieng: 'o' }) + ST.H.dog(p.x + 70, p.y - 24, 58, p.vat) + L(`M${p.x + 20} ${p.y - 35}Q${p.x + 48} ${p.y - 14} ${p.x + 82} ${p.y - 26}`, '#E5383B', 2)
  };
  ST.veN1 = () => {
    const T = ST.N1.nguoi, [gx, gy] = [60, 0];
    return `<svg viewBox="0 0 360 344" class="st-tranh" role="img" aria-label="Các bạn trong công viên"><rect width="360" height="344" fill="#CDEBFF"/>${C(326, 32, 17, '#FFD766')}${V.may(110, 42, .85)}${V.may(286, 74, .6)}
      ${F('M0 118Q80 82 170 112T360 98V344H0z', '#BFE8B4')}${F('M0 158Q120 130 230 156T360 146V344H0z', '#A6DD9B')}${F('M0 262Q130 236 250 262T360 256V344H0z', '#93D28A')}
      ${ST.H.tree(gx - 2, 142, 176)}${ST.H.tree(244, 104, 62, '#4FB56A')}${ST.H.tree(120, 108, 50, '#4FB56A')}
      ${[[118, 200, 'red'], [236, 214, 'white'], [250, 238, 'yellow'], [18, 254, 'pink'], [140, 296, 'white'], [352, 318, 'pink'], [146, 330, 'red'], [345, 192, 'white']].map(q => V.hoa(q[0], q[1], q[2], .8)).join('')}
      ${T.map((p, i) => `<g class="st-ng" data-i="${i}" role="button" tabindex="0" aria-label="Bạn thứ ${i + 1}">${E(p.x + (p.viec === 'dog' ? 26 : 0), p.y + 1, p.viec === 'dog' ? 62 : 28, 5, '#5BA85B').replace('/>', ' opacity=".35"/>')}${hinhN[p.viec](p)}<rect class="st-vung" x="${p.x - (p.viec === 'ice' ? 38 : p.viec === 'bike' ? 42 : 27)}" y="${p.y - p.c}" width="${{ dog: 125, ball: 82, bike: 82, paint: 86, ice: 78 }[p.viec] || 58}" height="${p.c + 4}" rx="14"/></g>`).join('')}</svg>`;
  };

  /* ===== Nghe 2: bạn Sue và con mèo ===== */
  ST.N2 = { ten: 'Sue', tuoi: 8, meo: 'Lemon', meoMau: 'yellow', meoTuoi: 3, anh: 'Hugo', nha: 12, nhaSai: 10, sach: 15 };
  ST.veN2 = () => `<svg viewBox="0 0 360 160" class="st-tranh" role="img" aria-label="Một bạn gái và con mèo ở trước nhà"><rect width="360" height="160" fill="#CDEBFF"/>${V.may(60, 34, .7)}${F('M0 122Q180 108 360 122V160H0z', '#A6DD9B')}
    ${ST.H.tree(42, 84, 106)}${R(196, 52, 146, 84, 3, '#FFF1D2', '#C9A567', 2)}${F('M184 56 269 8 354 56z', '#E2725B', '#A8442F', 2.5)}${R(250, 78, 36, 58, 3, '#3B82C4', '#245A8C', 2.5)}${C(279, 108, 2.5, '#FFD02E')}${[206, 300].map(x => R(x, 74, 32, 30, 3, '#D6F0FF', '#8A6A3A', 2.5) + L(`M${x + 16} 74v30M${x} 89h32`, '#8A6A3A', 2)).join('')}${F('M250 136H286L298 160H238z', '#E8D9B8')}
    ${[[204, 126, 'red'], [216, 130, 'yellow'], [310, 128, 'pink'], [324, 126, 'red'], [337, 130, 'white']].map(q => V.hoa(q[0], q[1], q[2], .9)).join('')}
    ${E(122, 152, 26, 4, '#5BA85B').replace('/>', ' opacity=".4"/>')}${ST.nguoi(122, 152, 118, { ao: 'pink', vay: 'blue', toc: '#5B3416', kieu: 'dai', tay: [[-25, -62], [21, -30]] })}${E(174, 152, 22, 4, '#5BA85B').replace('/>', ' opacity=".4"/>')}${ST.H.cat(172, 128, 52, ST.N2.meoMau)}</svg>`;

  /* ===== Nghe 3: tranh nhỏ A B C. Mỗi tranh là một bản ghi, hàm vẽ và lời thoại cùng đọc từ đó ===== */
  const nen = (s, m, dat) => `<svg viewBox="0 0 110 110" aria-hidden="true"><rect width="110" height="110" fill="${m || '#EAF6FF'}"/>${dat ? `<rect y="84" width="110" height="26" fill="${dat}"/>` : ''}${s}</svg>`;
  const bongPhong = '#E9D3AE';
  ST.veN3 = o => {
    switch (o.k) {
      case 'vat': return nen((ST.H[o.v] || V[{ banana: 'chuoi', orange: 'cam' }[o.v]])(55, 55, 84, o.m));
      case 'dienthoai': { const g = o.o === 'under' ? [40, 100] : o.o === 'on' ? [40, 53] : null;
        const den = (x, y) => `<g transform="translate(${x} ${y}) rotate(90)">${ST.H.phone(0, 0, 24, 'black')}</g>`;
        return nen((o.o === 'on' ? '' : '') + ST.H.chair(40, 60, 88) + (g ? den(g[0], g[1] - (o.o === 'on' ? -5 : 4)) : '') + (o.o === 'in' ? ST.H.phone(88, 62, 34, 'black') : '') + V.cap(88, 84, 42, 'blue'), '#FFF3DC', bongPhong); }
      case 'meo': return nen(ST.H.cat(55, 56, 84, o.m), '#DFF3E4', '#BFE3C6');
      case 'viec': return o.v === 'football' ? nen(ST.nguoi(42, 98, 82, { ao: 'red', quan: 'white', toc: '#2E2320', tay: [[-24, -42], [23, -46]], chan: [[-6, -3], [22, -12]], goi: [[-8, -18], [18, -28]], huong: 1, nhin: 3 }) + ST.H.ball(82, 90, 24, 'white') + V.may(88, 22, .5), '#CDEBFF', '#A6DD9B')
        : o.v === 'bike' ? nen(G(58, 100, 92, `<g transform="scale(1.1)">${V.xe('blue')}</g>`) + ST.nguoi(52, 92, 82, { ao: 'red', quan: 'white', toc: '#2E2320', tay: [[20, -44], [27, -43]], khuyu: [[2, -40], [22, -40]], chan: [[2, -4], [12, -14]], goi: [[10, -22], [18, -26]], huong: 1, nhin: 3 }) + V.may(22, 22, .5), '#CDEBFF', '#A6DD9B')
        : nen(R(6, 66, 98, 24, 5, '#7FB6F2', '#3E78BC', 2) + R(4, 46, 8, 54, 3, '#9A6236') + R(98, 58, 8, 42, 3, '#9A6236') + R(12, 54, 26, 16, 6, '#fff', '#B9C1D1', 1.5) + ST.nguoi(57, 82, 82, { ao: 'red', quan: 'white', toc: '#2E2320', ngoi: 1, tay: [[-15, -17], [15, -17]], truoc: `<g transform="translate(0 -18)">${V.sach('green')}</g>` }), '#FFF3DC', bongPhong);
      case 'ban': return nen(ST.nguoi(55, 152, 142, { ao: 'green', quan: 'blue', toc: '#5B3416', mu: o.mu ? 'red' : '', kinh: o.kinh }), '#EAF6FF');
    }
  };

  /* ===== Nghe 4: phòng ngủ có bảy quả bóng. Chỗ của bóng tính từ chỗ của đồ vật ===== */
  const DO = { ke: { x: 10, y: 66, w: 62, h: 112 }, ban: { x: 92, y: 142, w: 88, h: 62 }, giuong: { x: 214, y: 158, w: 140, h: 62 }, ghe: { x: 16, y: 230, w: 66, h: 62 }, hop: { x: 104, y: 268, w: 70, h: 48 }, meo: { x: 206, y: 288, c: 64 }, be: { x: 316, y: 324, c: 104 } }, r = 15;
  ST.N4 = { r, DO, bong: [
    { cho: 'on the table', vi: 'trên bàn', x: DO.ban.x + 44, y: DO.ban.y - r, mau: 'red', vd: true },
    { cho: 'under the chair', vi: 'dưới ghế', x: DO.ghe.x + DO.ghe.w / 2, y: DO.ghe.y + DO.ghe.h - r + 1, mau: 'blue' },
    { cho: 'in the box', vi: 'trong hộp', x: DO.hop.x + DO.hop.w / 2, y: DO.hop.y - 2, mau: 'green' },
    { cho: 'next to the cat', vi: 'cạnh con mèo', x: DO.meo.x + 50, y: DO.meo.y + 17, mau: 'yellow' },
    { cho: 'on the bed', vi: 'trên giường', x: DO.giuong.x + 84, y: DO.giuong.y - r + 1, mau: 'purple', nham: 'pink' },
    { cho: 'in the boy\'s hands', vi: 'trong tay bạn trai', x: DO.be.x, y: DO.be.y - 42, mau: 'orange' },
    { cho: 'on the bookcase', vi: 'trên giá sách', x: DO.ke.x + DO.ke.w / 2, y: DO.ke.y - r, mau: '' }
  ] };
  /* to: {chỉ số bóng: màu} */
  ST.veN4 = to => {
    const B = ST.N4.bong, b = i => { const q = B[i], m = q.vd ? q.mau : to[i] || 'white'; return `<g class="st-bong${q.vd ? ' vd' : ''}" data-i="${i}" ${q.vd ? '' : 'role="button" tabindex="0"'} aria-label="Quả bóng ${q.vi}${m === 'white' ? '' : ', màu ' + ST.MV[m]}">${ST.H.ball(q.x, q.y, r * 2.2, m)}<circle class="st-vung" cx="${q.x}" cy="${q.y}" r="27"/></g>`; };
    const k = DO.ke, t = DO.ban, g = DO.giuong, h = DO.ghe, o = DO.hop, go = '#C58A50', gd = '#8A5A2B';
    const sach = (x, y) => ['#E5383B', '#2D7FF9', '#FFD02E', '#22A559', '#8E4BE0'].map((m, i) => R(x + i * 9, y + (i % 2 ? 3 : 0), 8, 26 - (i % 2 ? 3 : 0), 1.5, m, ST.pha(m, -.3), 1)).join('');
    return `<svg viewBox="0 0 360 334" class="st-tranh" role="img" aria-label="Phòng ngủ có bảy quả bóng"><rect width="360" height="334" fill="#FFEFD0"/>${Array.from({ length: 9 }, (_, i) => R(i * 40 + 18, 0, 5, 170, 0, '#FFE6BA')).join('')}<rect y="168" width="360" height="166" fill="#E7C08D"/><rect y="164" width="360" height="7" fill="#fff"/>${L('M0 206H360M0 250H360M0 294H360', '#D8AC74', 1.5)}
      ${R(104, 24, 78, 68, 4, '#BFE6FF', '#fff', 7)}${V.may(140, 58, .55)}${L('M143 26V90M106 58H180', '#fff', 4)}${F('M94 16H118Q114 60 96 96H94zM192 16H168Q172 60 190 96H192z', '#FF9CC2', '#E0719E', 1.5)}${R(90, 13, 106, 6, 3, gd)}
      ${R(238, 34, 60, 48, 3, '#fff', gd, 4)}${ST.H.boat(268, 58, 40, 'red')}
      ${E(180, 268, 118, 34, '#BFE0F5')}${E(180, 268, 100, 27, '#D8EEFB')}
      ${R(k.x, k.y, k.w, k.h, 4, go, gd, 2.5)}${[0, 1, 2].map(i => R(k.x + 6, k.y + 6 + i * 35, k.w - 12, 30, 2, '#8A5A2B')).join('')}${sach(k.x + 8, k.y + 10)}${sach(k.x + 8, k.y + 80)}${ST.H.car(k.x + 31, k.y + 57, 36, 'green')}${b(6)}
      ${R(t.x + 7, t.y + 8, 8, t.h - 6, 3, go, gd, 2)}${R(t.x + t.w - 15, t.y + 8, 8, t.h - 6, 3, go, gd, 2)}${R(t.x, t.y, t.w, 11, 4, '#DBA468', gd, 2)}${b(0)}
      ${R(g.x + g.w - 12, g.y - 44, 13, g.h + 44, 5, go, gd, 2)}${R(g.x, g.y - 4, 9, g.h + 4, 4, go, gd, 2)}${R(g.x + 6, g.y, g.w - 16, 24, 6, '#fff', '#B9C1D1', 2)}${F(`M${g.x + 6} ${g.y + 6}Q${g.x + 6} ${g.y} ${g.x + 14} ${g.y}H${g.x + 92}V${g.y + 42}H${g.x + 6}z`, '#7FB6F2', '#3E78BC', 2)}${[20, 42, 64, 82].map((a, i) => C(g.x + a, g.y + (i % 2 ? 28 : 14), 4, '#fff')).join('')}${R(g.x + 98, g.y - 13, 30, 17, 8, '#fff', '#B9C1D1', 2)}${R(g.x + 92, g.y + 22, g.w - 104, 20, 0, go, gd, 2)}${b(4)}
      ${b(1)}${ST.H.chair(h.x + h.w / 2, h.y + h.h - 50, 104, 'brown').replace('<g ', '<g pointer-events="none" ')}
      ${F(`M${o.x + 4} ${o.y - 8}H${o.x + o.w - 4}V${o.y + 6}H${o.x + 4}z`, '#A9713F', gd, 2)}${b(2)}${F(`M${o.x} ${o.y}H${o.x + o.w}L${o.x + o.w - 4} ${o.y + o.h}H${o.x + 4}z`, '#E0AE70', gd, 2.5).replace('/>', ' pointer-events="none"/>')}${L(`M${o.x} ${o.y}L${o.x - 13} ${o.y + 13}L${o.x + 3} ${o.y + 21}M${o.x + o.w} ${o.y}L${o.x + o.w + 13} ${o.y + 13}L${o.x + o.w - 3} ${o.y + 21}`, gd, 2.5)}${R(o.x + 24, o.y + 20, 22, 14, 3, '#fff', gd, 1.5)}
      ${ST.H.cat(DO.meo.x, DO.meo.y, DO.meo.c, 'grey')}${b(3)}
      ${ST.nguoi(DO.be.x, DO.be.y, DO.be.c, { ao: 'yellow', quan: 'blue', toc: '#2E2320', tay: [[-16, -40], [16, -40]], khuyu: [[-22, -40], [22, -40]], chan: [[-8, -3], [8, -3]] })}${b(5)}</svg>`;
  };
})();
