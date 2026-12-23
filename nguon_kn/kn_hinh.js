/* ===== KN · Nhìn nhanh và bù mục tiêu Maths (23/12/2026). Gắn thêm, không sửa mã lõi ===== */
/* --- Hình vẽ --- */
const KN_NET = '#2A2140', KN_MAU = { red: '#E5484D', blue: '#2D7FF9', yellow: '#FFC233' };
const knSvg = (w, h, s, cls) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" class="${cls || ''}" aria-hidden="true">${s}</svg>`;
const knBox = s => `<div class="svgbox">${s}</div>`;
const knEmo = (e, x, y, z) => `<text x="${x}" y="${(y + z * .36).toFixed(1)}" text-anchor="middle" font-size="${z}" style="font-family:var(--emo)">${e}</text>`;
const knChu = (t, x, y, z, f, a) => `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}" font-size="${z}" font-weight="800" fill="${f || KN_NET}" style="font-family:inherit">${t}</text>`;
const knSao = (x, y, r, f) => `<polygon points="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1); }).join(' ')}" fill="${f}" stroke="${KN_NET}" stroke-width="2" stroke-linejoin="round"/>`;
/* chấm có số ẩn bên trong, số hiện dần khi đếm */
const knCham = (x, y, r, f) => `<g class="knd"><circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><text x="${x}" y="${(y + r * .42).toFixed(1)}" text-anchor="middle" font-size="${(r * 1.25).toFixed(1)}" font-weight="900" fill="#fff" style="font-family:inherit"></text></g>`;
function knXuc(n, f) {
  const c = [30, 65, 100];
  return knSvg(130, 130, `<rect x="4" y="4" width="122" height="122" rx="26" fill="#fff" stroke="${KN_NET}" stroke-width="5"/>` + (DICE[n] || []).map(k => knCham(c[k % 3], c[Math.floor(k / 3)], 14, f)).join(''), 'knxuc');
}
function knKhung(n, o, f) {
  const h = o / 5; let s = `<rect x="3" y="3" width="260" height="${h * 52}" rx="10" fill="#fff" stroke="${KN_NET}" stroke-width="5"/>`;
  for (let i = 1; i < 5; i++) s += `<path d="M${3 + i * 52} 3v${h * 52}" stroke="${KN_NET}" stroke-width="2.5"/>`;
  if (h > 1) s += `<path d="M3 55h260" stroke="${KN_NET}" stroke-width="2.5"/>`;
  for (let i = 0; i < n; i++) s += knCham(29 + i % 5 * 52, 29 + Math.floor(i / 5) * 52, 19, f);
  return knSvg(266, h * 52 + 6, s, 'knkhung');
}
const knTay = n => n > 5 ? twoHands(n, 112) : `<div class="hands">${handSVG(n, { w: 112 })}</div>`;
/* kiểu: xx xúc xắc, tay, k5, k10, nhom (hai nhóm) */
function knVe(k, n) {
  if (k === 'xx') return knXuc(n, KN_NET);
  if (k === 'tay') return knTay(n);
  if (k === 'k5') return knKhung(n, 5, KN_MAU.red);
  if (k === 'k10') return knKhung(n, 10, KN_MAU.red);
  const a = rnd(Math.max(1, n - 5), Math.min(5, n - 1));
  return `<div class="knhai">${knXuc(a, KN_MAU.blue)}${knXuc(n - a, '#D9480F')}</div>`;
}
/* Dãy mẫu */
const KN_VAT = [
  () => sample(['#E5484D', '#2D7FF9', '#FFC233', '#7A3FD0'], 4).map(c => (x, y, z) => `<circle cx="${x}" cy="${y}" r="${z * .4}" fill="${c}" stroke="${KN_NET}" stroke-width="2"/><ellipse cx="${x - z * .13}" cy="${y - z * .17}" rx="${z * .1}" ry="${z * .06}" fill="#fff" opacity=".7"/>`),
  () => { const c = shuffle(['#E5484D', '#2D7FF9', '#FFC233', '#1FA45B']); return shuffle(['circle', 'square', 'triangle', 'sao']).map((k, i) => (x, y, z) => k === 'sao' ? knSao(x, y, z * .44, c[i]) : `<g transform="translate(${x - z / 2} ${y - z / 2}) scale(${z / 100})">${shapeInner(k, c[i], 0)}</g>`); },
  () => shuffle(pick([['🍎', '🍌', '🍇', '🍉'], ['🐸', '🐥', '🐷', '🐘'], ['🚗', '🚲', '⛵', '🚀'], ['🌸', '🍄', '🌳', '⭐']])).map(e => (x, y, z) => knEmo(e, x, y, z * .8))
];
const KN_MAU_KIEU = { ab: [0, 1], aab: [0, 0, 1], abb: [0, 1, 1], abc: [0, 1, 2] };
/* n ô, hoi: vị trí dấu hỏi (-1 là không có), nhom: độ dài một nhóm khi cần khoanh nhóm lặp */
function knDay(v, kieu, n, hoi, nhom) {
  const u = KN_MAU_KIEU[kieu], z = 50; let s = `<path d="M8 32H${n * z - 8}" stroke="#D8CFE8" stroke-width="5" stroke-linecap="round"/>`;
  if (nhom) for (let i = 0; i < n; i += u.length) { const k = Math.min(u.length, n - i); s += `<rect x="${i * z + 2}" y="3" width="${k * z - 4}" height="58" rx="14" fill="${i / u.length % 2 ? '#DCEBFF' : '#FFF1C9'}" stroke="${i / u.length % 2 ? '#7FA9E8' : '#E0B040'}" stroke-width="2"/>`; }
  for (let i = 0; i < n; i++) { const x = i * z + z / 2; s += i === hoi ? `<rect x="${x - 21}" y="11" width="42" height="42" rx="12" fill="#fff" stroke="#7A3FD0" stroke-width="3.5" stroke-dasharray="7 5"/>${knChu('?', x, 42, 28, '#7A3FD0')}` : v[u[i % u.length]](x, 32, 46); }
  return knSvg(n * z, 64, s, 'knday');
}
/* Tên lửa, mũi hướng lên khi g = 0 */
const knTen = (x, y, z, g, mo) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${z / 100})" ${mo ? 'opacity=".28"' : ''}><path d="M-9 30Q-12 44 0 50Q12 44 9 30z" fill="#FFB020"/><path d="M-16 6L-32 30L-14 26zM16 6L32 30L14 26z" fill="#E5484D" stroke="${KN_NET}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -48C18 -30 20 0 13 30H-13C-20 0 -18 -30 0 -48z" fill="#fff" stroke="${KN_NET}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -48C9 -39 13.500 -29 15.500 -18H-15.500C-13.500 -29 -9 -39 0 -48z" fill="#E5484D" stroke="${KN_NET}" stroke-width="3" stroke-linejoin="round"/><circle cy="0" r="7.500" fill="#8CCBFF" stroke="${KN_NET}" stroke-width="3"/></g>`;
/* cung mũi tên quay quanh tâm, từ góc a, quay d độ (dương là theo chiều kim đồng hồ) */
function knCung(cx, cy, r, a, d, mau) {
  const P = g => { const t = (g - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }, s = d > 0 ? 1 : -1, b = a + d - s * 9, [x1, y1] = P(a), [x2, y2] = P(b), [tx, ty] = P(a + d);
  const t = (b - 90) * Math.PI / 180, nx = Math.cos(t) * 9, ny = Math.sin(t) * 9;
  return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 ${Math.abs(d) > 185 ? 1 : 0} ${s > 0 ? 1 : 0} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${mau}" stroke-width="6" stroke-linecap="round"/><polygon points="${(x2 + nx).toFixed(1)},${(y2 + ny).toFixed(1)} ${(x2 - nx).toFixed(1)},${(y2 - ny).toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}" fill="${mau}" stroke="${mau}" stroke-width="3" stroke-linejoin="round"/>`;
}
function knQuay(g, d, giai) {   /* giai: vẽ cả hướng sau khi quay */
  const s = `<circle cx="100" cy="100" r="92" fill="#F4F8FF" stroke="#C7D6F2" stroke-width="3"/>` + [0, 90, 180, 270].map(a => `<circle cx="${100 + 84 * Math.sin(a * Math.PI / 180)}" cy="${100 - 84 * Math.cos(a * Math.PI / 180)}" r="4" fill="#9DB4DE"/>`).join('');
  return knBox(knSvg(200, 200, s + (giai ? knTen(100, 100, 104, g, true) + knCung(100, 100, 72, g, d, '#7A3FD0') + knTen(100, 100, 104, g + d) : knTen(100, 100, 118, g)), 'knquay'));
}
/* Lưới rô-bốt: 5 cột, 4 hàng, rô-bốt ở cột 2 hàng 3, nhìn lên */
const KN_O = 56;
function knLuoi(vat, duong) {
  const w = KN_O, X = c => c * w + w / 2 + 3, Y = r => r * w + w / 2 + 3; let s = `<rect x="1.500" y="1.500" width="${5 * w + 3}" height="${4 * w + 3}" rx="12" fill="#fff" stroke="${KN_NET}" stroke-width="3"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) s += `<rect x="${c * w + 6}" y="${r * w + 6}" width="${w - 6}" height="${w - 6}" rx="8" fill="${(r + c) % 2 ? '#EAF2FF' : '#F7F9FF'}"/>`;
  if (duong) s += `<path d="M${duong.map(([c, r]) => X(c) + ' ' + Y(r)).join('L')}" fill="none" stroke="#7A3FD0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 12"/>`;
  vat.forEach(v => { s += knEmo(v.e, X(v.c), Y(v.r), 36); });
  const x = X(2), y = Y(3);
  s += `<polygon points="${x},${y - 27} ${x - 9},${y - 16} ${x + 9},${y - 16}" fill="#FFB020" stroke="${KN_NET}" stroke-width="2" stroke-linejoin="round"/><rect x="${x - 19}" y="${y - 15}" width="38" height="36" rx="10" fill="#6FB6F7" stroke="${KN_NET}" stroke-width="2.500"/><rect x="${x - 13}" y="${y - 9}" width="26" height="14" rx="7" fill="#fff" stroke="${KN_NET}" stroke-width="2"/><circle cx="${x - 5.500}" cy="${y - 2}" r="2.800" fill="${KN_NET}"/><circle cx="${x + 5.500}" cy="${y - 2}" r="2.800" fill="${KN_NET}"/><path d="M${x - 6} ${y + 12}h12" stroke="${KN_NET}" stroke-width="3" stroke-linecap="round"/>`;
  return knSvg(5 * w + 6, 4 * w + 6, s, 'knluoi');
}
const knLenh = (k, n) => k === 'len' ? `<span class="knl"><svg viewBox="0 0 40 40" width="32" aria-hidden="true"><path d="M20 34V10M10 19L20 8L30 19" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${n}</b></span>` : `<span class="knl r"><svg viewBox="0 0 40 40" width="32" aria-hidden="true"><path d="M12 35V21Q12 14 19 14H31M23 5L32 14L23 23" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" ${k === 'trai' ? 'transform="matrix(-1 0 0 1 40 0)"' : ''}/></svg></span>`;
/* Dụng cụ đo */
const knDung = {
  ruler: () => `<g transform="rotate(-28 50 50)"><rect x="4" y="34" width="92" height="30" rx="4" fill="#FFD66B" stroke="${KN_NET}" stroke-width="3"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${13 + i * 8.200} 34v${i % 3 ? 9 : 16}" stroke="${KN_NET}" stroke-width="2.500"/>`).join('')}</g>`,
  scales: () => `<path d="M12 24H88Q84 40 66 40H34Q16 40 12 24z" fill="#C9D6EA" stroke="${KN_NET}" stroke-width="3" stroke-linejoin="round"/><path d="M50 40v8" stroke="${KN_NET}" stroke-width="6"/><path d="M26 48H74L84 92H16z" fill="#E5484D" stroke="${KN_NET}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="69" r="16" fill="#fff" stroke="${KN_NET}" stroke-width="3"/><path d="M50 69L59 60M50 57v3M38 69h3M62 69h-3" stroke="${KN_NET}" stroke-width="3" stroke-linecap="round"/>`,
  jug: () => `<path d="M72 34H84Q92 34 92 44V60Q92 70 82 70H70" fill="none" stroke="${KN_NET}" stroke-width="6"/><path d="M12 12H74L70 90H22z" fill="#F4FAFF" stroke="${KN_NET}" stroke-width="3" stroke-linejoin="round"/><path d="M19 48H72L69.800 88.500H23.500z" fill="#6DBDF7"/><path d="M12 12H74L70 90H22z" fill="none" stroke="${KN_NET}" stroke-width="3" stroke-linejoin="round"/><path d="M30 30h13M30 44h9M30 58h13M30 72h9" stroke="${KN_NET}" stroke-width="3" stroke-linecap="round"/>`,
  thermometer: () => `<rect x="40" y="6" width="20" height="66" rx="10" fill="#fff" stroke="${KN_NET}" stroke-width="3"/><circle cx="50" cy="79" r="16" fill="#E5484D" stroke="${KN_NET}" stroke-width="3"/><path d="M50 76V34" stroke="#E5484D" stroke-width="8" stroke-linecap="round"/><path d="M66 18h9M66 30h6M66 42h9M66 54h6" stroke="${KN_NET}" stroke-width="3" stroke-linecap="round"/>`
};
function knNhiet(do_) {
  const y = v => 160 - v * 3.500; let s = `<rect x="46" y="10" width="28" height="172" rx="14" fill="#fff" stroke="${KN_NET}" stroke-width="4"/><circle cx="60" cy="188" r="25" fill="#E5484D" stroke="${KN_NET}" stroke-width="4"/><path d="M60 186V${y(do_)}" stroke="#E5484D" stroke-width="13" stroke-linecap="round"/>`;
  for (let v = 0; v <= 40; v += 10) s += `<path d="M78 ${y(v)}h12" stroke="${KN_NET}" stroke-width="3.500" stroke-linecap="round"/>${knChu(v, 96, y(v) + 7, 20, KN_NET, 'start')}`;
  return knBox(knSvg(130, 218, s, 'kncao'));
}
function knCaDong(n) {
  const y = v => 186 - v * 26; let s = `<path d="M150 62H172Q188 62 188 80V118Q188 138 168 138H148" fill="none" stroke="${KN_NET}" stroke-width="9"/><path d="M20 12H154L146 188H34z" fill="#F7FBFF"/>`;
  const xl = v => 34 - (188 - v) * 14 / 176, xr = v => 146 + (188 - v) * 8 / 176;
  s += `<polygon points="${xl(y(n)).toFixed(1)},${y(n)} ${xr(y(n)).toFixed(1)},${y(n)} 146,188 34,188" fill="#6DBDF7"/><path d="M${xl(y(n)).toFixed(1)} ${y(n)}H${xr(y(n)).toFixed(1)}" stroke="#1F78C8" stroke-width="4"/><path d="M20 12H154L146 188H34z" fill="none" stroke="${KN_NET}" stroke-width="5" stroke-linejoin="round"/>`;
  for (let v = 1; v <= 6; v++) s += `<path d="M52 ${y(v)}h26" stroke="${KN_NET}" stroke-width="3.500" stroke-linecap="round"/>${knChu(v, 92, y(v) + 7, 20)}`;
  return knBox(knSvg(196, 200, s, 'kncao'));
}
function knCan(n) {
  let s = `<polygon points="160,112 136,196 184,196" fill="#8C7B5E"/><rect x="104" y="194" width="112" height="12" rx="6" fill="#6F6046"/><path d="M62 112H258" stroke="#6F6046" stroke-width="9" stroke-linecap="round"/><circle cx="160" cy="112" r="9" fill="#FFC233" stroke="#6F6046" stroke-width="3"/>`;
  [62, 258].forEach(x => { s += `<path d="M${x - 54} 98H${x + 54}Q${x + 44} 112 ${x + 24} 112H${x - 24}Q${x - 44} 112 ${x - 54} 98z" fill="#C9B48A" stroke="#6F6046" stroke-width="3" stroke-linejoin="round"/>`; });
  s += knEmo('🧸', 62, 63, 66);
  for (let i = 0; i < n; i++) { const r = Math.floor(i / 4), k = Math.min(4, n - r * 4), x = 258 - k * 12.500 + i % 4 * 25; s += `<rect x="${x + 1}" y="${72 - r * 25}" width="23" height="23" rx="4" fill="${i % 2 ? '#2D7FF9' : '#FFB020'}" stroke="${KN_NET}" stroke-width="2"/>`; }
  return knBox(knSvg(320, 210, s));
}
/* Cốc nước: v từ 0 đến 1 */
function knCoc(v) {
  const T0 = 10, B = 96, x1 = y => 14 + (y - T0) * 12 / 86, x2 = y => 86 - (y - T0) * 12 / 86, y = B - (B - T0 - 5) * v; let s = '';
  if (v > 0) s += `<polygon points="${x1(y).toFixed(1)},${y} ${x2(y).toFixed(1)},${y} ${x2(B)},${B} ${x1(B)},${B}" fill="#5DB7F5"/><path d="M${(x1(y) + 1).toFixed(1)} ${y}H${(x2(y) - 1).toFixed(1)}" stroke="#1F78C8" stroke-width="4"/>`;
  return knSvg(100, 104, s + `<path d="M14 ${T0}L26 ${B}H74L86 ${T0}" fill="none" stroke="${KN_NET}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`);
}
/* Phân loại: vùng a (trái), ab (giữa), b (phải), o (ngoài). Sơ đồ Venn và bảng Carroll dùng chung tên vùng */
const knHinh = (it, x, y, z) => `<g transform="translate(${x - z / 2} ${y - z / 2}) scale(${z / 100})">${shapeInner(it.h, KN_MAU[it.m], 0)}</g>`;
const knVenh = (h, x, y, z) => `<g transform="translate(${x - z / 2} ${y - z / 2}) scale(${z / 100})">${shapeInner(h, '#fff', 0).replace(/stroke="[^"]*"/, `stroke="${KN_NET}"`).replace(/stroke-width="3"/, 'stroke-width="7"')}</g>`;
/* giọt sơn: nhãn chỉ màu, không lẫn với hình tròn */
const knGiot = (m, x, y, r) => `<path transform="translate(${x} ${y}) scale(${(r / 10).toFixed(2)})" d="M0 -14C7 -5 11 0 11 5A11 11 0 0 1 -11 5C-11 0 -7 -5 0 -14z" fill="${KN_MAU[m]}" stroke="${KN_NET}" stroke-width="1.500"/>`;
function knVenn(m, h, ds, to, L) {   /* ds: hình đã xếp {vùng: [hình]}; to: vùng có dấu hỏi */
  const A = 118, B = 222, R = 82, Y = 118, V = { a: [84, Y], ab: [170, Y], b: [256, Y], o: [318, 196] };
  let s = `<rect x="2" y="2" width="336" height="222" rx="16" fill="#fff" stroke="#CBD7F0" stroke-width="3"/><circle cx="${A}" cy="${Y}" r="${R}" fill="#7A3FD0" fill-opacity=".10" stroke="#7A3FD0" stroke-width="4.500"/><circle cx="${B}" cy="${Y}" r="${R}" fill="#0E8A8F" fill-opacity=".12" stroke="#0E8A8F" stroke-width="4.500"/>`;
  s += knGiot(m, 20, 21, 9) + knChu(KN_CHU[m][L], 34, 27, 17, '#5B2BAA', 'start') + knVenh(h, 320, 21, 22) + knChu(KN_CHU[h][L], 305, 27, 17, '#0A6468', 'end');
  for (const k in ds) ds[k].forEach((it, i) => { const n = ds[k].length; s += knHinh(it, V[k][0], V[k][1] + (n > 1 ? (i ? 27 : -27) : 0), k === 'o' ? 32 : 40); });
  if (to) s += knHoi(V[to][0], V[to][1], to === 'o' ? 34 : 44);
  return knBox(knSvg(340, 226, s));
}
const knHoi = (x, y, z) => `<rect x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}" rx="${z * .28}" fill="#FFF3C4" stroke="#C27A00" stroke-width="3.500" stroke-dasharray="7 5"/>${knChu('?', x, y + z * .26, z * .72, '#9A5B00')}`;
function knVennNho(k, m, h) {
  const id = 'kv' + (++UID), A = [44, 48, 30], B = [76, 48, 30], C = ([x, y, r], e) => `<circle cx="${x}" cy="${y}" r="${r}" ${e}/>`;
  let s = `<defs><clipPath id="${id}">${C(A, '')}</clipPath></defs><rect x="2" y="2" width="116" height="92" rx="10" fill="${k === 'o' ? '#27367A' : '#fff'}" stroke="#9DB4DE" stroke-width="2.500"/>`;
  s += C(A, `fill="${k === 'a' ? '#27367A' : '#fff'}"`) + C(B, `fill="${k === 'b' ? '#27367A' : '#fff'}"`) + `<g clip-path="url(#${id})">${C(B, `fill="${k === 'ab' ? '#27367A' : '#fff'}"`)}</g>`;
  s += C(A, 'fill="none" stroke="#7A3FD0" stroke-width="3.500"') + C(B, 'fill="none" stroke="#0E8A8F" stroke-width="3.500"');
  return knSvg(120, 96, s + `<circle cx="15" cy="16" r="11" fill="#fff"/><circle cx="105" cy="16" r="11" fill="#fff"/>` + knGiot(m, 15, 17, 6) + knVenh(h, 105, 16, 16));
}
function knCarroll(m, h, ds, to, L) {
  const X = [148, 262], Y = [92, 176], V = { ab: [0, 0], a: [1, 0], b: [0, 1], o: [1, 1] }, Kh = L === 'en' ? 'not a ' : 'không ', Km = L === 'en' ? 'not ' : 'không ';
  let s = `<rect x="92" y="50" width="226" height="168" rx="4" fill="#fff" stroke="${KN_NET}" stroke-width="4"/><path d="M205 50V218M92 134H318" stroke="${KN_NET}" stroke-width="4"/>`;
  s += knVenh(h, 148, 15, 24) + knChu(KN_CHU[h][L], 148, 43, 16) + knVenh(h, 262, 15, 24) + `<path d="M249 28L275 2" stroke="#D9383F" stroke-width="4.500" stroke-linecap="round"/>` + knChu(Kh + KN_CHU[h][L], 262, 43, 16);
  s += knGiot(m, 46, 78, 12) + knChu(KN_CHU[m][L], 46, 115, 16) + knGiot(m, 46, 162, 12) + `<path d="M32 176L60 148" stroke="${KN_NET}" stroke-width="4.500" stroke-linecap="round"/>` + knChu(Km + KN_CHU[m][L], 46, 199, 16);
  for (const k in ds) ds[k].forEach((it, i) => { const n = ds[k].length; s += knHinh(it, X[V[k][0]] + (n > 1 ? (i ? 26 : -26) : 0), Y[V[k][1]], 44); });
  if (to) s += knHoi(X[V[to][0]], Y[V[to][1]], 48);
  return knBox(knSvg(326, 222, s));
}
function knCarNho(k, m, h) {
  const V = { ab: [30, 26], a: [73, 26], b: [30, 59], o: [73, 59] }[k];
  return knSvg(120, 96, `<rect x="30" y="26" width="86" height="66" fill="#fff"/><rect x="${V[0]}" y="${V[1]}" width="43" height="33" fill="#27367A"/><path d="M30 26H116V92H30zM73 26V92M30 59H116" fill="none" stroke="${KN_NET}" stroke-width="3.500"/>` + knVenh(h, 51, 13, 18) + knVenh(h, 94, 13, 18) + '<path d="M85 22L103 4" stroke="#D9383F" stroke-width="3.500" stroke-linecap="round"/>' + knGiot(m, 15, 43, 6) + knGiot(m, 15, 76, 6) + `<path d="M6 84L24 66" stroke="${KN_NET}" stroke-width="3.500" stroke-linecap="round"/>`);
}
/* Hàng con vật: hai hàng năm con, cùng đi từ trái sang phải, bắt đầu từ lá cờ */
function knHang(an, vang, so) {
  const X = i => 62 + i % 5 * 58, Y = i => 36 + Math.floor(i / 5) * 84; let s = `<path d="M22 60H320" stroke="#D8CFE8" stroke-width="5" stroke-linecap="round"/>`;
  if (an.length > 5) s += `<path d="M320 60Q334 60 334 72Q334 82 320 82H40Q22 82 22 98V130Q22 144 36 144H${X(an.length - 1) + 24}" fill="none" stroke="#D8CFE8" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>`;
  s += knEmo('🏁', 20, 36, 28);
  an.forEach((x, i) => { if (i === vang) s += `<rect x="${X(i) - 27}" y="${Y(i) - 27}" width="54" height="54" rx="14" fill="#FFE27A" stroke="#C27A00" stroke-width="3"/>`; s += knEmo(x.e, X(i), Y(i), 40); if (so) s += `<circle cx="${X(i) + 18}" cy="${Y(i) + 18}" r="11" fill="#27367A"/>${knChu(i + 1, X(i) + 18, Y(i) + 23, 14, '#fff')}`; });
  return knBox(knSvg(344, an.length > 5 ? 156 : 72, s));
}
