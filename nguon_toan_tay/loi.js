/* ===== Toán bằng tay: hình vẽ, sân kéo thả, trình chạy một bài ===== */
const btN = (x, k = 1) => +x.toFixed(k);
const btTxt = (x, y, t, s, f, m) => `<text x="${btN(x)}" y="${btN(y)}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f || '#1B2350'}"${m || ''}>${t}</text>`;
const btRect = (x, y, w, h, r, f, m) => `<rect x="${btN(x)}" y="${btN(y)}" width="${btN(w)}" height="${btN(h)}" rx="${r}" fill="${f}"${m || ''}/>`;
/* Hình có sẵn của phần truyện tranh, thu về một khung vuông, tâm ở (0,0) */
const btBox = {};
function btPic(k, size, o) {
  const id = k + JSON.stringify(o || '');
  if (!btBox[id]) {
    const h = document.createElement('div'); h.style.cssText = 'position:absolute;left:-9999px;top:0;width:10px;height:10px;overflow:hidden';
    h.innerHTML = `<svg viewBox="0 0 10 10" width="10" height="10"><g>${TA.A[k](o || {})}</g></svg>`; document.body.appendChild(h);
    let b; try { b = h.querySelector('g').getBBox(); } catch (e) { b = { x: -30, y: -60, width: 60, height: 60 }; } h.remove();
    btBox[id] = [b.x + b.width / 2, b.y + b.height / 2, Math.max(b.width, b.height, 1)];
  }
  const [cx, cy, m] = btBox[id], s = size / m;
  return `<g transform="scale(${s.toFixed(3)}) translate(${btN(-cx)} ${btN(-cy)})">${TA.A[k](o || {})}</g>`;
}
const BTA = {
  carrot: s => `<g transform="scale(${s / 50}) rotate(24)"><path d="M-3 -14Q-16 -26 -9 -30Q-3 -26 -1 -18Q-3 -32 2 -32Q7 -30 3 -17Q8 -28 13 -25Q14 -19 5 -13Z" fill="#4FB04F"/><path d="M-10 -13Q0 -20 10 -13Q11 6 0 25Q-11 6 -10 -13Z" fill="#FF8A2A"/><path d="M-8 -5h7M2 3h6M-5 9h6" stroke="#D96A12" stroke-width="2" stroke-linecap="round"/></g>`,
  rabbit: s => `<g transform="scale(${s / 74}) translate(0 6)"><ellipse cx="-9" cy="-32" rx="6.5" ry="17" fill="#fff" stroke="#D9DFEE" stroke-width="1.5"/><ellipse cx="9" cy="-32" rx="6.5" ry="17" fill="#fff" stroke="#D9DFEE" stroke-width="1.5"/><ellipse cx="-9" cy="-30" rx="3" ry="11" fill="#FFB7C8"/><ellipse cx="9" cy="-30" rx="3" ry="11" fill="#FFB7C8"/><ellipse cx="0" cy="22" rx="20" ry="15" fill="#fff" stroke="#D9DFEE" stroke-width="1.5"/><ellipse cx="0" cy="-3" rx="23" ry="19" fill="#fff" stroke="#D9DFEE" stroke-width="1.5"/><circle cx="-9" cy="-5" r="3.2" fill="#2B2540"/><circle cx="9" cy="-5" r="3.2" fill="#2B2540"/><circle cx="-8" cy="-6" r="1.1" fill="#fff"/><circle cx="10" cy="-6" r="1.1" fill="#fff"/><path d="M-3 2h6L0 5.5Z" fill="#FF7A95"/><path d="M0 5.5Q-4 10 -7 7M0 5.5Q4 10 7 7" fill="none" stroke="#2B2540" stroke-width="1.6" stroke-linecap="round"/><circle cx="-15" cy="3" r="3.4" fill="rgba(255,122,149,.35)"/><circle cx="15" cy="3" r="3.4" fill="rgba(255,122,149,.35)"/></g>`,
  frog: s => `<g transform="scale(${s / 50})"><ellipse cx="0" cy="20" rx="20" ry="4" fill="rgba(20,60,90,.16)"/><path d="M-17 17Q-28 6 -18 1Q-10 4 -8 16ZM17 17Q28 6 18 1Q10 4 8 16Z" fill="#3E9E4A"/><ellipse cx="0" cy="6" rx="18" ry="14" fill="#6CC655"/><ellipse cx="0" cy="11" rx="11" ry="8" fill="#DDF3B5"/><circle cx="-9" cy="-11" r="7.5" fill="#6CC655"/><circle cx="9" cy="-11" r="7.5" fill="#6CC655"/><circle cx="-9" cy="-12" r="5" fill="#fff"/><circle cx="9" cy="-12" r="5" fill="#fff"/><circle cx="-8" cy="-12" r="2.6" fill="#2B2540"/><circle cx="10" cy="-12" r="2.6" fill="#2B2540"/><path d="M-9 0Q0 8 9 0" fill="none" stroke="#24602E" stroke-width="2.2" stroke-linecap="round"/><path d="M-14 19h9M5 19h9" stroke="#3E9E4A" stroke-width="5" stroke-linecap="round"/></g>`,
  basket: (w, h) => { let s = `<path d="M${-w * .36} ${-h * .3}Q0 ${-h * .98} ${w * .36} ${-h * .3}" fill="none" stroke="#B9783F" stroke-width="9"/><path d="M${-w / 2} ${-h * .3}H${w / 2}L${w * .41} ${h / 2}Q0 ${h * .56} ${-w * .41} ${h / 2}Z" fill="#E3A765"/>`; for (let i = 1; i < 4; i++) s += `<path d="M${-w * (.5 - i * .022)} ${-h * .3 + i * h * .2}H${w * (.5 - i * .022)}" stroke="#CB8A49" stroke-width="3"/>`; for (let i = -3; i <= 3; i++) s += `<path d="M${i * w * .14} ${-h * .3}L${i * w * .118} ${h / 2}" stroke="#CB8A49" stroke-width="2.4"/>`; return s + `<rect x="${-w / 2 - 6}" y="${-h * .35}" width="${w + 12}" height="13" rx="6.5" fill="#C98548"/>`; },
  plate: (w, h, c) => `<ellipse cx="0" cy="${h * .06}" rx="${w / 2}" ry="${h / 2}" fill="rgba(60,40,20,.14)"/><ellipse cx="0" cy="0" rx="${w / 2}" ry="${h / 2}" fill="${c}"/><ellipse cx="0" cy="0" rx="${w * .42}" ry="${h * .41}" fill="#fff"/>`,
  dot: (c, r) => `<circle cx="0" cy="2" r="${r}" fill="rgba(30,40,80,.18)"/><circle cx="0" cy="0" r="${r}" fill="${c}"/><ellipse cx="${-r * .3}" cy="${-r * .4}" rx="${r * .34}" ry="${r * .22}" fill="rgba(255,255,255,.55)"/>`,
  stick: (h, w) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${w / 2}" fill="#F2C661" stroke="#C98A2B" stroke-width="1.3"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h * .16}" rx="${w / 2}" fill="#E5703A"/>`,
  bundle: (h, w) => { let s = ''; for (let i = 0; i < 5; i++) s += `<rect x="${btN(-w / 2 + i * w / 5)}" y="${-h / 2 + (i % 2 ? 2 : 0)}" width="${btN(w / 5)}" height="${h - 3}" rx="${btN(w / 10)}" fill="${i % 2 ? '#E9B44C' : '#F5CE72'}" stroke="#C98A2B" stroke-width="1"/><rect x="${btN(-w / 2 + i * w / 5)}" y="${-h / 2 + (i % 2 ? 2 : 0)}" width="${btN(w / 5)}" height="${btN(h * .14)}" rx="${btN(w / 10)}" fill="#E5703A"/>`; return s + `<rect x="${-w / 2 - 2}" y="${-h * .02}" width="${w + 4}" height="${btN(h * .17)}" rx="3" fill="#E5484D"/>`; },
  block: (w, h, c) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="${c}" stroke="rgba(20,30,70,.28)" stroke-width="1.4"/><rect x="${-w / 2 + 3}" y="${-h / 2 + 2.5}" width="${w - 6}" height="${h * .26}" rx="2" fill="rgba(255,255,255,.35)"/>`,
  card: (t, w, h, c, s) => `<rect x="${-w / 2}" y="${-h / 2 + 4}" width="${w}" height="${h}" rx="13" fill="${c || '#1A5FCC'}" opacity=".9"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="13" fill="#fff" stroke="${c || '#2D7FF9'}" stroke-width="3"/>${btTxt(0, (s || 32) * .36, t, s || 32, '#1B2350')}`,
  clip: u => { const w = u - 3; return `<path d="M${-w / 2 + 9} -8H${w / 2 - 8}A8 8 0 0 1 ${w / 2 - 8} 8H${-w / 2 + 6}A6 6 0 0 1 ${-w / 2 + 6} -4H${w / 2 - 12}A4 4 0 0 1 ${w / 2 - 12} 4H${-w / 2 + 14}" fill="none" stroke="#2D7FF9" stroke-width="3.4" stroke-linecap="round"/>`; },
  quetinh: u => `<rect x="${-u / 2 + 1}" y="-5" width="${u - 2}" height="10" rx="5" fill="#F2C661" stroke="#C98A2B" stroke-width="1.5"/><rect x="${-u / 2 + 1}" y="-5" width="13" height="10" rx="5" fill="#E5703A"/>`,
  span: u => { const k = u / 100, f = [[-45, 6], [-23, -23], [-2, -30], [19, -25], [45, -2]], l = (w, c) => f.map(([x, y]) => `<path d="M${btN(x * .3)} 14L${x} ${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join(''); return `<g transform="scale(${k})">${l(14, '#C98557')}<ellipse cx="0" cy="16" rx="20" ry="17" fill="#C98557"/>${l(10, '#FFD3AA')}<ellipse cx="0" cy="16" rx="18" ry="15" fill="#FFD3AA"/><rect x="-16" y="24" width="32" height="11" rx="5" fill="#2D7FF9"/></g>`; },
  rod: (len, c) => `<rect x="${-len / 2}" y="-9" width="${len}" height="18" rx="7" fill="#C98A4E" stroke="#8C5630" stroke-width="2"/><path d="M${-len / 2 + 12} -3H${len / 2 - 14}" stroke="#E5B27C" stroke-width="3" stroke-linecap="round"/><rect x="${-len / 2 + 16}" y="-9" width="22" height="18" fill="${c}"/><rect x="${len / 2 - 38}" y="-9" width="22" height="18" fill="${c}"/>`,
  pencil: (len, c) => { const x = -len / 2, t = Math.min(20, len * .3); return `<rect x="${x}" y="-12" width="12" height="24" rx="4" fill="#F7A1B5"/><rect x="${x + 9}" y="-12" width="6" height="24" fill="#C6CEDD"/><rect x="${x + 14}" y="-12" width="${len - t - 14}" height="24" fill="${c}"/><rect x="${x + 14}" y="-4" width="${len - t - 14}" height="8" fill="rgba(255,255,255,.3)"/><path d="M${x + len - t} -12L${x + len} 0L${x + len - t} 12Z" fill="#F6D8AA" stroke="#D9A96A" stroke-width="1.4" stroke-linejoin="round"/><path d="M${x + len - 7} -4.2L${x + len} 0L${x + len - 7} 4.2Z" fill="#2B2540"/>`; },
  ribbon: (len, c) => `<path d="M${-len / 2} -11H${len / 2}L${len / 2 - 8} 0L${len / 2} 11H${-len / 2}Z" fill="${c}"/><path d="M${-len / 2} -5H${len / 2 - 6}M${-len / 2} 5H${len / 2 - 6}" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-dasharray="7 5"/>`,
  coin: r => `<circle cx="0" cy="2.5" r="${r}" fill="#C98A1E"/><circle cx="0" cy="0" r="${r}" fill="#FFC83D"/><circle cx="0" cy="0" r="${r * .76}" fill="none" stroke="#E5A21C" stroke-width="2.2"/>${btTxt(0, r * .4, 1, r * 1.12, '#7A5200')}`,
  coin5: r => `<circle cx="0" cy="2.5" r="${r}" fill="#8593AF"/><circle cx="0" cy="0" r="${r}" fill="#D3DCEC"/><circle cx="0" cy="0" r="${r * .78}" fill="none" stroke="#A9B7D0" stroke-width="2.4"/>${btTxt(0, r * .38, 5, r * 1.1, '#27367A')}`,
  note: (w, h) => `<rect x="${-w / 2}" y="${-h / 2 + 2.5}" width="${w}" height="${h}" rx="6" fill="#2F8A57"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="#8ED6A8"/><rect x="${-w / 2 + 4}" y="${-h / 2 + 4}" width="${w - 8}" height="${h - 8}" rx="4" fill="none" stroke="#DDF6E7" stroke-width="2"/><circle cx="0" cy="0" r="${h * .34}" fill="#DDF6E7"/>${btTxt(0, h * .16, 10, h * .44, '#0B5A32')}`,
  table: () => '<rect x="-78" y="-58" width="156" height="16" rx="7" fill="#E0A366"/><rect x="-78" y="-46" width="156" height="5" rx="2" fill="#C2824A"/><path d="M-68 -42h13l-3 90h-9ZM68 -42h-13l3 90h9Z" fill="#C98A4E"/>',
  cubeS: (k, c, w) => `<g transform="scale(${w / 100}) translate(-50 -51)">${solidSVG(k, c)}</g>`,
  hand: () => '<path d="M-3 -22Q-3 -27 1.5 -27Q6 -27 6 -22V-7Q12 -10 14 -5Q20 -7 21 -1Q27 -2 27 5Q27 20 17 26H2Q-6 20 -14 7Q-16 2 -12 1Q-8 0 -3 6Z" fill="#fff" stroke="#27367A" stroke-width="2.6" stroke-linejoin="round"/>'
};
/* đồ vật có dạng hình phẳng, hình khối */
const BTO = {
  circle: [s => `<circle r="${s * .5}" fill="#27367A"/><circle r="${s * .42}" fill="#fff"/><path d="M0 ${-s * .28}V0L${s * .18} ${s * .1}" fill="none" stroke="#E5484D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`, s => `<circle r="${s * .5}" fill="#fff" stroke="#9FB4D6" stroke-width="3"/><circle r="${s * .32}" fill="#DCEBFF"/>`],
  square: [s => `<rect x="${-s * .45}" y="${-s * .45}" width="${s * .9}" height="${s * .9}" fill="#FFB7C8" stroke="#E0708C" stroke-width="3" stroke-linejoin="round"/><path d="M${-s * .45} ${-s * .16}H${s * .45}M${-s * .45} ${s * .16}H${s * .45}M${-s * .16} ${-s * .45}V${s * .45}M${s * .16} ${-s * .45}V${s * .45}" stroke="#fff" stroke-width="3"/>`],
  rect: [s => `<rect x="${-s * .3}" y="${-s * .56}" width="${s * .6}" height="${s * 1.12}" fill="#B97A48" stroke="#7F4E2A" stroke-width="3" stroke-linejoin="round"/><rect x="${-s * .19}" y="${-s * .44}" width="${s * .38}" height="${s * .36}" fill="#D49A66"/><circle cx="${s * .18}" cy="${s * .1}" r="3" fill="#FFD34D"/>`, s => `<rect x="${-s * .58}" y="${-s * .34}" width="${s * 1.16}" height="${s * .68}" fill="#FFF3D6" stroke="#D9A93A" stroke-width="3" stroke-linejoin="round"/><path d="M${-s * .58} ${-s * .34}L0 ${s * .08}L${s * .58} ${-s * .34}" fill="none" stroke="#D9A93A" stroke-width="3"/>`],
  tri: [s => `<path d="M0 ${-s * .48}L${s * .54} ${s * .44}H${-s * .54}Z" fill="#FFD34D" stroke="#E5484D" stroke-width="6" stroke-linejoin="round"/><rect x="-2.6" y="${-s * .16}" width="5.2" height="${s * .3}" rx="2.6" fill="#2B2540"/><circle cy="${s * .27}" r="3.4" fill="#2B2540"/>`]
};
function btShape(t, w, h, c, r) {
  const st = `fill="${c}" stroke="${c === 'none' ? '#7F8DB5' : shade(c, -.28)}" stroke-width="2.6" stroke-linejoin="round"`;
  const g = t === 'circle' ? `<circle r="${w / 2}" ${st}/>` : t === 'tri' ? `<path d="M0 ${-h / 2}L${w / 2} ${h / 2}H${-w / 2}Z" ${st}/>` : `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" ${st}/>`;
  return r ? `<g transform="rotate(${r})">${g}</g>` : g;
}
/* nền sân chơi */
const BTB = {
  san: h => `<rect width="360" height="${h}" fill="#CDEBFF"/><circle cx="318" cy="40" r="22" fill="#FFE07A"/><path d="M34 52q4-16 20-13q8-14 24-5q16-2 14 12q12 8-2 14H40q-14-1-6-8Z" fill="#fff" opacity=".85"/><path d="M0 ${h * .42}Q90 ${h * .32} 190 ${h * .4}T360 ${h * .36}V${h}H0Z" fill="#B9E39A"/><path d="M0 ${h * .6}Q120 ${h * .5} 230 ${h * .58}T360 ${h * .54}V${h}H0Z" fill="#9FD67F"/>${[[26, .9], [332, .84], [300, .95], [60, .97]].map(([x, k]) => `<g transform="translate(${x} ${h * k})"><path d="M-6 0q2-9 4 0q2-13 4 0q2-8 4 0Z" fill="#6DB357"/></g>`).join('')}`,
  ban: h => `<rect width="360" height="${h}" fill="#F6D3A2"/>${[...Array(Math.ceil(h / 62))].map((_, i) => `<path d="M0 ${i * 62 + 60}H360" stroke="#E8BD84" stroke-width="3"/><path d="M${40 + i * 53 % 200} ${i * 62 + 30}q40 7 88 0" fill="none" stroke="#EDC593" stroke-width="3" stroke-linecap="round"/>`).join('')}`,
  ho: h => `<rect width="360" height="${h}" fill="#C7ECC0"/><path d="M0 0H360V${h}H0Z" fill="#BFE8B4"/>${[[18, 20], [344, 60], [14, h - 60], [346, h - 30], [180, 14]].map(([x, y]) => `<path d="M${x - 8} ${y}q3-14 6 0q3-18 6 0q3-12 6 0Z" fill="#7DC06A"/>`).join('')}`,
  phong: h => `<rect width="360" height="${h}" fill="#E4EEFF"/>${[...Array(9)].map((_, i) => `<rect x="${i * 42}" y="0" width="18" height="${h * .62}" fill="#EDF4FF"/>`).join('')}<rect y="${h * .62}" width="360" height="${h * .38}" fill="#EBC79C"/><rect y="${h * .62}" width="360" height="7" fill="#fff"/>`,
  giay: h => `<rect width="360" height="${h}" fill="#F3F8FF"/>${[...Array(Math.floor(h / 24))].map((_, i) => `<path d="M0 ${i * 24 + 24}H360" stroke="#E1EBFA" stroke-width="1.4"/>`).join('')}${[...Array(14)].map((_, i) => `<path d="M${i * 24 + 24} 0V${h}" stroke="#E1EBFA" stroke-width="1.4"/>`).join('')}`,
  dem: h => `<rect width="360" height="${h}" fill="#DDE8FF"/><path d="M0 ${h * .7}Q180 ${h * .6} 360 ${h * .7}V${h}H0Z" fill="#C9D9FB"/>`
};
const btTray = (x, y, w, h, c) => `<rect x="${x}" y="${y + 4}" width="${w}" height="${h}" rx="20" fill="rgba(40,60,110,.16)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${c || 'rgba(255,255,255,.72)'}"/>`;
/* chia n vật thành hàng trong khung, trả về tâm từng vật */
const btGrid = (x, y, w, h, per, cw, ch) => n => { const rows = Math.max(1, Math.ceil(n / per)), y0 = y + h / 2 - (rows - 1) * ch / 2; return Array.from({ length: n }, (_, k) => { const r = Math.floor(k / per), c = Math.min(per, n - r * per); return [x + w / 2 + (k % per - (c - 1) / 2) * cw, y0 + r * ch]; }); };
const btVib = ms => { try { if (navigator.vibrate && S.set.sfx !== false) navigator.vibrate(ms); } catch (e) {} };

/* ---------- Sân kéo thả ---------- */
function btStage(host, H, bg, R) {
  host.style.setProperty('--bth', H);
  host.innerHTML = `<svg class="btsv" viewBox="0 0 360 ${H}" role="group" aria-label="Sân kéo thả"><g>${BTB[bg](H)}</g><g class="btbk"></g><g class="btz"></g><g class="btm"></g><g class="btf"></g></svg>`;
  const svg = host.firstElementChild, gz = svg.querySelector('.btz'), gm = svg.querySelector('.btm');
  const T = { svg, H, items: [], zones: [], sel: null, lock: false, n: 0, back: svg.querySelector('.btbk'), front: svg.querySelector('.btf'), onput: null, custom: null };
  T.draw = (h, top) => { const p = top ? T.front : T.back; p.insertAdjacentHTML('beforeend', `<g>${h}</g>`); return p.lastElementChild; };
  T.zone = o => {
    gz.insertAdjacentHTML('beforeend', `<g class="btzn" tabindex="${o.off ? -1 : 0}" role="button" aria-label="${esc(o.lab || 'Chỗ đặt')}">${o.art || ''}<rect class="btring" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="${o.r == null ? 18 : o.r}"/></g>`);
    const z = Object.assign({ slots: n => btGrid(o.x, o.y, o.w, o.h, 5, 60, 60)(n) }, o, { el: gz.lastElementChild });
    z.el.__z = z; T.zones.push(z); return z;
  };
  T.z = id => T.zones.find(z => z.id === id);
  T.in = id => T.items.filter(i => i.z && i.z.id === id).sort((a, b) => a.ord - b.ord);
  T.put = (it, x, y) => { it.x = x; it.y = y; it.el.style.transform = `translate(${btN(x)}px,${btN(y)}px)`; };
  T.lay = z => { if (!z) return; const l = T.in(z.id), sl = z.slots(l.length, l); l.forEach((it, k) => { if (sl[k]) { it.sc = z.sc || 1; it.in.style.setProperty('--s', it.sc); T.put(it, sl[k][0], sl[k][1]); } }); };
  T.item = o => {
    const z = T.z(o.z);
    gm.insertAdjacentHTML('beforeend', `<g class="bti${o.lock ? ' lk' : ''}" tabindex="${o.lock ? -1 : 0}" role="button" aria-label="${esc(o.lab || (o.v != null ? String(o.v) : 'Đồ vật'))}"><g class="btin">${o.art}</g></g>`);
    const el = gm.lastElementChild, it = Object.assign({ w: 50, h: 50 }, o, { z, el, in: el.firstElementChild, ord: ++T.n }); it.home = z;
    el.__i = it; T.items.push(it); return it;
  };
  T.fix = it => { it.lock = true; it.el.classList.add('lk'); it.el.setAttribute('tabindex', -1); };
  T.rm = it => { T.items = T.items.filter(x => x !== it); it.el.remove(); };
  T.rmz = id => { const z = T.z(id); if (!z) return; T.in(id).forEach(T.rm); T.zones = T.zones.filter(x => x !== z); z.el.remove(); };
  T.close = () => { T.items.forEach(T.fix); T.zones.forEach(z => { z.off = true; z.el.setAttribute('tabindex', -1); }); };
  T.start = () => T.zones.forEach(T.lay);
  T.pt = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 360 / r.width, (e.clientY - r.top) * H / r.height]; };
  T.scr = p => { const r = svg.getBoundingClientRect(); return [r.left + p[0] * r.width / 360, r.top + p[1] * r.height / H]; };
  const dist = (z, p) => Math.hypot(Math.max(z.x - p[0], 0, p[0] - z.x - z.w), Math.max(z.y - p[1], 0, p[1] - z.y - z.h));
  T.at = (p, skip) => { let b = null, bd = 25; T.zones.forEach(z => { if (z === skip || z.off) return; const d = dist(z, p); if (d < bd || (d === bd && b && z.w * z.h < b.w * b.h)) { bd = d; b = z; } }); return b; };
  T.pick = p => { let b = null, bd = 9; T.items.forEach(it => { if (it.lock || T.hold && !T.hold(it)) return; const s = it.sc || 1, w = Math.max(it.w * s / 2 + 9, 25), h = Math.max(it.h * s / 2 + 9, 25), dx = Math.abs(p[0] - it.x) / w, dy = Math.abs(p[1] - it.y) / h; if (dx <= 1 && dy <= 1 && dx + dy < bd) { bd = dx + dy; b = it; } }); return b; };
  const hot = z => T.zones.forEach(x => x.el.classList.toggle('hot', x === z));
  T.select = it => { if (T.sel) T.sel.el.classList.remove('sel'); T.sel = it; T.zones.forEach(z => z.el.classList.toggle('may', !!it && !z.off && z !== it.z)); if (it) { it.el.classList.add('sel'); } };
  T.shake = it => { it.in.classList.remove('no'); void it.el.getBoundingClientRect(); it.in.classList.add('no'); setTimeout(() => it.in.classList.remove('no'), 600); };
  T.home = it => { T.lay(it.z); };
  /* thả vật vào một chỗ: hợp thì hít vào, chưa hợp thì tự về và gợi ý */
  T.drop = (it, z) => {
    T.select(null);
    if (!z || z === it.z) { T.home(it); return false; }
    const r = z.can ? z.can(it) : true;
    if (r !== true) { T.home(it); T.shake(it); btVib(30); if (r) R.bad(r); return false; }
    const from = it.z; it.z = z; it.ord = ++T.n; T.lay(from); T.lay(z);
    it.in.classList.remove('snap'); void it.el.getBoundingClientRect(); it.in.classList.add('snap'); btVib(12); Sfx.tap(); R.hush();
    if (T.onput) T.onput(it, z, from);
    return true;
  };
  let d = null;
  svg.addEventListener('pointerdown', e => {
    if (d || T.lock || (e.button != null && e.button > 0)) return; gestured = true; R.touch();
    const p = T.pt(e);
    if (T.custom) { if (!T.custom.down(p)) return; e.preventDefault(); d = { id: e.pointerId, c: 1 }; try { svg.setPointerCapture(e.pointerId); } catch (x) {} return; }
    const it = T.pick(p);
    if (!it && !T.sel) return;
    e.preventDefault(); d = { id: e.pointerId, it, p, z: T.at(p), mv: false };
    try { svg.setPointerCapture(e.pointerId); } catch (x) {}
    if (it) { d.ox = it.x - p[0]; d.oy = it.y - p[1]; gm.appendChild(it.el); it.el.classList.add('up'); btVib(8); }
  });
  svg.addEventListener('pointermove', e => {
    if (!d || e.pointerId !== d.id) return; const p = T.pt(e);
    if (d.c) { T.custom.move(p); return; }
    if (!d.it) return;
    if (!d.mv && Math.hypot(p[0] - d.p[0], p[1] - d.p[1]) > 7) { d.mv = true; d.it.el.classList.add('drag'); d.it.in.style.setProperty('--s', 1); if (T.sel) T.select(null); }
    if (d.mv) { const x = clamp(p[0] + d.ox, 8, 352), y = clamp(p[1] + d.oy - (e.pointerType === 'touch' ? 10 : 0), 8, H - 8); T.put(d.it, x, y); hot(T.at([x, y], d.it.z) || T.at(p, d.it.z)); if (T.ondrag) T.ondrag(d.it, x, y); }
  });
  const up = (e, cancel) => {
    if (!d || e.pointerId !== d.id) return; const c = d, p = T.pt(e); d = null;
    if (c.c) { T.custom.up(p); return; }
    hot(null);
    if (c.it) c.it.el.classList.remove('up', 'drag');
    if (cancel) { if (c.it) T.home(c.it); return; }
    if (c.mv) { const o = [c.it.x, c.it.y], z0 = c.it.z; let z = T.at(o, null); if (z === z0) z = null; if (!z && dist(z0, p) > 0) z = T.at(p, z0); T.drop(c.it, z); return; }
    if (T.sel && T.sel !== c.it) { const z = c.z; if (z && z !== T.sel.z) { T.drop(T.sel, z); return; } }
    if (c.it) { if (T.sel === c.it) T.select(null); else { T.select(c.it); Sfx.tap(); } } else T.select(null);
  };
  svg.addEventListener('pointerup', e => up(e)); svg.addEventListener('pointercancel', e => up(e, true)); svg.addEventListener('lostpointercapture', e => { if (d && e.pointerId === d.id) up(e, true); });
  svg.addEventListener('touchmove', e => { if (d) e.preventDefault(); }, { passive: false });
  svg.addEventListener('keydown', e => {
    if (T.lock || !/^(Enter| )$/.test(e.key)) return; const g = e.target.closest('.bti,.btzn'); if (!g) return; e.preventDefault(); R.touch();
    if (g.__i && !g.__i.lock && (!T.sel || T.sel.z === g.__i.z)) return T.select(T.sel === g.__i ? null : g.__i);
    const z = g.__z || (g.__i && g.__i.z); if (z && T.sel) T.drop(T.sel, z);
  });
  /* bàn tay mẫu */
  T.hand = (a, b) => {
    T.front.querySelectorAll('.bthand').forEach(x => x.remove());
    T.front.insertAdjacentHTML('beforeend', `<g class="bthand">${BTA.hand()}</g>`); const g = T.front.lastElementChild;
    const t = (p, s) => `translate(${btN(p[0] + 4)}px,${btN(p[1] + 14)}px) scale(${s})`;
    try { const an = g.animate([{ transform: t(a, 1.25), opacity: 0 }, { transform: t(a, 1.25), opacity: 1, offset: .12 }, { transform: t(a, 1), opacity: 1, offset: .25 }, { transform: t(b, 1), opacity: 1, offset: .75 }, { transform: t(b, 1.25), opacity: 1, offset: .88 }, { transform: t(b, 1.25), opacity: 0 }], { duration: 2100, easing: 'ease-in-out' }); an.onfinish = an.oncancel = () => g.remove(); } catch (e) { g.remove(); }
  };
  return T;
}

/* ---------- Chạy một bài: 3 vòng rồi một câu hỏi nhỏ ---------- */
let BTR = null;
const btSub = b => (BTL[b.id] || []).map(x => x[0]).filter((x, i, a) => a.indexOf(x) === i);
const btName = b => btSub(b).map(k => BTX[k].ten).join(', ');
const btSay = parts => { if (gestured) return Speech.say([].concat(parts).filter(x => x != null && x !== '').map(x => ({ t: String(x), lang: 'vi' }))); };
function btTop(i, res) { return `<header class="top"><button class="ibtn" data-act="quit" aria-label="Thoát">${ICON_X}</button><div class="prog" aria-label="Vòng ${Math.min(i + 1, 4)} trên 4">${[0, 1, 2, 3].map(k => `<i class="${k < i ? (res[k] > 1 ? 'c' : 'd') : ''}"></i>`).join('')}</div><span class="chip-star"><span class="emo">⭐</span>${prof().stars}</span></header>`; }
const BT_SPK = '<svg class="btspk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="M16 8.5q3.4 3.5 0 7M18.6 6q6 6 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function runBT(b, only) {
  const spec = only ? [only, only, only] : BTL[b.id]; if (!spec) return go('l/toan/' + b.id);
  const R = BTR = { b, spec, i: 0, res: [], miss: 0, tm: null };
  CUR = { L: 'vi', cfg: { it: b, subj: 'toan', mode: 'bt' } };
  const live = () => BTR === R && !!$('#btst');
  R.touch = () => { clearTimeout(R.tm); };
  R.hush = () => { const f = $('#btfb'); if (f && !f.classList.contains('eq')) { f.className = 'btfb'; f.innerHTML = ''; } };
  R.tell = (parts, cls) => { const f = $('#btfb'); if (!f) return; f.className = 'btfb on ' + (cls || ''); f.textContent = [].concat(parts).map(x => BTT[x] || x).join(' '); btSay([].concat(parts).map(x => BTT[x] || x)); };
  R.bad = k => { R.miss++; Sfx.no(); R.tell(k, 'no'); if (R.miss >= 3 && R.miss % 2) setTimeout(() => { if (live() && !R.T.lock) R.show(); }, 1800); };
  R.good = (k) => R.tell(k, 'ok');
  /* lời dặn: câu và những con số đi kèm */
  R.ask = (k, nums, html) => {
    R.q = [BTT[k]].concat(nums == null ? [] : nums); const el = $('#btask'); if (!el) return;
    el.innerHTML = `<span>${esc(BTT[k])}</span>${html || (nums == null ? '' : [].concat(nums).map(n => /^\d+$/.test(n) ? `<b>${n}</b>` : `<em>${esc(n)}</em>`).join(''))}`; R.hush(); btSay(R.q);
  };
  R.stage = (H, bg) => (R.T = btStage($('#btst'), H, bg, R));
  R.bar = h => { const x = $('#btbar'); if (x) x.innerHTML = h; };
  R.done = (label, fn) => { R.fdone = fn; R.bar(`${R.bulb()}<button class="btn btgo" id="btdone" data-act="btdone">${label || 'Xong rồi'}</button>`); };
  R.bulb = () => '<button class="btn white bthelp" data-act="bthelp" aria-label="Chỉ cho bé cách làm"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a7 7 0 0 0-4 12.7V17h8v-1.8a7 7 0 0 0-4-12.7Z" fill="#FFC83D" stroke="#C98A1E" stroke-width="1.4"/><path d="M9 19.2h6M10 21.6h4" stroke="#8593AF" stroke-width="2" stroke-linecap="round"/></svg></button>';
  /* chọn bằng nút chạm */
  R.choose = (opts, bad, cb) => { R.fdone = null; R.opts = { opts, bad, cb }; R.bar(`<div class="btopts n${opts.length}${opts.some(o => o.wide) ? ' wd' : ''}">${opts.map((o, i) => `<button class="btopt" data-act="btopt" data-i="${i}">${o.h}</button>`).join('')}</div>`); };
  /* tay mẫu: chỉ một bước đúng kế tiếp */
  R.next = () => { try { const n = R.nx && R.nx(); return n && (n.btn || n.xy || (n.it && n.z)) ? n : null; } catch (e) { return null; } };
  R.show = () => { const n = R.next(), T = R.T; if (!n) return; if (n.it) T.hand([n.it.x, n.it.y], n.to || [n.z.x + n.z.w / 2, n.z.y + n.z.h / 2]); else if (n.xy) T.hand(n.xy[0], n.xy[1]); else if (n.btn) { const e = $(n.btn); if (e) { e.classList.remove('btblink'); void e.offsetWidth; e.classList.add('btblink'); } } };
  /* phép tính có ô trống, kéo thẻ số vào */
  R.cards = o => {
    const T = R.T, W = o.toks.map(t => /^\d+$/.test(t) || t === '?' ? (o.big ? 62 : 54) : 30), sum = W.reduce((a, x) => a + x, 0) + (W.length - 1) * 4; let x = 180 - sum / 2;
    T.draw(btTray(180 - sum / 2 - 12, o.y - 33, sum + 24, 66, '#fff')); let hx = 0;
    o.toks.forEach((t, i) => { const cx = x + W[i] / 2; if (t === '?') hx = cx; else T.draw(btTxt(cx, o.y + 12, t, 34, /^\d+$/.test(t) ? '#1B2350' : '#F2603A')); x += W[i] + 4; });
    T.close(); const hole = T.zone({ id: 'hole', x: hx - 28, y: o.y - 28, w: 56, h: 56, r: 14, lab: 'Ô trống', art: `<rect x="${hx - 27}" y="${o.y - 27}" width="54" height="54" rx="14" fill="#FFF3C4" stroke="#E59E00" stroke-width="3" stroke-dasharray="6 5"/>`, slots: () => [[hx, o.y]], can: it => it.v === o.ans ? true : typeof o.bad === 'function' ? o.bad(it.v) : o.bad });
    const cy = o.y + 71; T.zone({ id: 'the', x: 40, y: cy - 32, w: 280, h: 64, off: true, slots: n => btGrid(40, cy - 32, 280, 64, 4, 70, 60)(n) });
    o.opts.forEach(v => T.item({ z: 'the', v, w: 56, h: 54, card: 1, art: BTA.card(v, 54, 52) }));
    T.lay(T.z('the')); R.fdone = null; R.bar(R.bulb());
    R.nx = () => ({ it: T.in('the').find(i => i.v === o.ans), z: hole });
    T.onput = () => { T.lock = true; o.ok(); };
  };
  /* xong một vòng */
  R.win = (h, parts) => {
    if (R.T) R.T.lock = true; clearTimeout(R.tm); R.nx = () => ({ btn: '#btnext' });
    R.res[R.i] = R.miss <= 2 ? 2 : 1; Sfx.ok(); btVib([12, 40, 18]);
    const f = $('#btfb'); f.className = 'btfb on eq'; f.innerHTML = `<div class="bteq">${h}</div>`; R.eq = h;
    R.q = [pick(PRAISE.vi)].concat(parts); btSay(R.q);
    R.bar(`<button class="btn white bthelp" data-act="btsay" aria-label="Nghe lại">${BT_SPK}</button><button class="btn btgo ready" id="btnext" data-act="btnext">Tiếp</button>`);
    setTimeout(() => { const e = $('#btnext'); if (e && e.getBoundingClientRect().bottom > innerHeight - 6) e.scrollIntoView({ block: 'end', behavior: RM ? 'auto' : 'smooth' }); }, 120);
  };
  R.round = () => {
    const [k, sp] = R.spec[R.i], A = BTX[k]; R.k = k; R.miss = 0; R.fdone = R.opts = R.nx = R.T = null; R.d = A.gen(sp || {});
    app.className = 's-toan btpl';
    app.innerHTML = btTop(R.i, R.res) + `<div class="btwrap"><button class="btask" data-act="btsay" aria-label="Nghe lại lời dặn"><svg class="btbg" viewBox="-30 -32 60 64" aria-hidden="true">${btPic('bingo', 58)}</svg><span id="btask" class="t"></span>${BT_SPK}</button>
      <div class="btstage" id="btst"></div><div class="btfb" id="btfb" aria-live="polite"></div><div class="btbar" id="btbar"></div>
      <details class="btpar"><summary>Gợi ý cho bố mẹ</summary><p>${esc(BTN[A.nha || k])}</p></details></div>`;
    window.scrollTo(0, 0); R.bar(R.bulb()); A.start(R, R.d); R.T.start();
    if (R.i === 0) R.tm = setTimeout(() => { if (live() && !R.T.lock) R.show(); }, 3600);
  };
  R.why = () => {
    const w = BTX[R.k].why(R.d); R.w = w; R.miss = 0; R.T = null; R.opts = null;
    app.innerHTML = btTop(3, R.res) + `<div class="btwrap btwhy"><div class="bteq">${R.eq}</div><button class="btask" data-act="btsay" aria-label="Nghe lại câu hỏi"><svg class="btbg" viewBox="-30 -32 60 64" aria-hidden="true">${btPic('bingo', 58)}</svg><span class="t"><span>${esc(w.q)}</span>${w.pic || ''}</span>${BT_SPK}</button>
      <div class="btopts why${w.o.some(o => o.t.length > 6) ? ' wd' : ''}" id="btw">${w.o.map((o, i) => `<button class="btopt" data-act="btwhy" data-i="${i}">${o.h || esc(o.t)}</button>`).join('')}</div><div class="btfb" id="btfb" aria-live="polite"></div><div class="btbar" id="btbar"></div></div>`;
    window.scrollTo(0, 0); R.nx = () => ({ btn: `#btw [data-i="${w.o.findIndex(o => o.ok)}"]` });
    R.sayW = () => { if (!gestured) return; const bs = $$('#btw .btopt'); Speech.say((w.s || [w.q]).map(t => ({ t: String(t), lang: 'vi' })).concat(w.o.map((o, i) => ({ t: String(o.s || o.t), lang: 'vi', i }))), { onPart: i => bs.forEach((x, k) => x.classList.toggle('hl', k === i)) }); };
    R.sayW();
  };
  R.finish = () => {
    const c = R.res.reduce((a, x) => a + x, 0); BTR = null;
    finishSession({ it: b, subj: 'toan', mode: 'bt' }, c, 8);
    const p = $('.overlay .result p'); if (p) p.textContent = `Bé đã tự tay làm xong 3 vòng và trả lời câu hỏi. Bé có tất cả ${prof().stars} ngôi sao.`;
  };
  R.round();
}
ACT.btsay = () => { const R = BTR; if (!R) return; if (R.sayW) R.sayW(); else btSay(R.q); };
ACT.btdone = () => { const R = BTR; if (R && R.fdone && !(R.T && R.T.lock)) { R.touch(); R.fdone(); } };
ACT.bthelp = () => { const R = BTR; if (!R || (R.T && R.T.lock && !R.opts)) return; Sfx.tap(); R.miss++; R.show(); btSay(R.q); };
ACT.btopt = el => { const R = BTR, o = R && R.opts; if (!o) return; const x = o.opts[+el.dataset.i]; R.touch(); if (x.ok || o.free) { R.opts = null; o.cb(x); } else { el.classList.add('no'); R.bad(o.bad); } };
ACT.btnext = () => { const R = BTR; if (!R) return; Sfx.tap(); R.i++; if (R.i < 3) R.round(); else R.why(); };
ACT.btwhy = el => {
  const R = BTR; if (!R || !R.w || R.wd) return; const o = R.w.o[+el.dataset.i];
  if (!o.ok) { R.miss++; el.classList.add('no'); el.disabled = true; Sfx.no(); R.tell('w_nghi', 'no'); return; }
  R.wd = true; el.classList.add('ok'); $$('#btw .btopt').forEach(x => { x.classList.remove('hl'); x.disabled = true; }); R.res[3] = R.miss ? 1 : 2; Sfx.ok();
  const f = $('#btfb'); f.className = 'btfb on ok'; f.textContent = R.w.x || (o.t.length > 6 ? o.t : 'Đúng rồi!'); btSay([pick(PRAISE.vi)].concat(R.w.x || (o.s || o.t)));
  R.bar(`<button class="btn btgo ready" id="btnext" data-act="btend">Nhận sao</button>`); R.nx = () => ({ btn: '#btnext' });
};
ACT.btend = () => { if (BTR && BTR.wd) BTR.finish(); };
