/* ===== HN · Đường đi hôm nay: một nút lớn, ba chặng (Toán, Tiếng Việt, tiếng Anh), xong thì Bingo đi ngủ. Các thẻ cũ nằm ở #/tatca ===== */
const HN_LOI = {
  dau: 'Hôm nay mình đi ba chặng nhé.', mot: 'Xong một chặng rồi.', hai: 'Còn một chặng nữa thôi.', het: 'Hôm nay xong rồi.', ngu: 'Bingo đi ngủ đây.', mai: 'Mai mình gặp lại nhé!',
  toan: 'Bây giờ mình học Toán nhé.', tv: 'Bây giờ mình học Tiếng Việt nhé.', en: 'Bây giờ mình học tiếng Anh nhé.'
};
const HN_NHOM = { toan: x => x.s === 'vung' || x.s === 'toan' || x.s === 'maths' || x.s === 'kn' || ((x.s === 'luyen' || x.s === 'chan') && x.m === 'm'), tv: x => x.s === 'tv', en: x => x.s === 'eng' || x.s === 'gv' || x.s === 'ot' || ((x.s === 'luyen' || x.s === 'chan') && x.m === 'e') };
const hnCo = f => { try { return !!f(); } catch (e) { return false; } };
/* Lịch trong tuần, chủ nhật là 0. Mỗi ngày một cách học khác nhau cho đỡ chán, việc hẹn làm lại bằng tay được xếp trước */
const HN_TOAN = ['kn', 'luyen', 'bt', 'vung', 'luyen', 'bt', 'vung'], HN_EN = ['ot', 'ot', 'gv', 'luyen', 'gv', 'ot', 'tr'];
function hnChonToan(p, d) {
  const L = LU(p), c = p.cn;
  if (c && c.id && c.d !== todayKey() && !c.xong && IDX[c.id] && BTL[c.id]) return { k: 'bt', to: `p/toan/${c.id}/bt`, sub: btName(IDX[c.id]), bai: c.id, cn: 1 };
  if (!L.diag.m) return { k: 'luyen', to: 'chan/m', sub: 'Trò chơi khám phá' };
  let k = HN_TOAN[d]; if (k === 'kn' && !hnCo(() => typeof knDL === 'function')) k = 'vung';
  if (k === 'bt') { const b = btNow(); if (BTL[b.id]) return { k, to: `p/toan/${b.id}/bt`, sub: 'Làm bằng tay', bai: b.id }; k = 'vung'; }
  if (k === 'kn') return { k, to: 'nhinnhanh', sub: 'Nhìn nhanh' };
  if (k === 'luyen') return { k, to: 'luyen/m', sub: 'Luyện 5 phút' };
  return { k: 'vung', to: 'vung/' + vCurrent(p), sub: VL[vCurrent(p)].ten };
}
function hnChonTV(p, d) {
  const i = tdvNext(), s = TDV_ST[i];
  if ((d === 3 || d === 6 || d === 0) && s && tdvOpen(i) && !tdvStars(s)) return { k: 'tdv', to: 'tdv/' + i, sub: s.t, i };
  const u = suggest('tv', curWeek()).item;
  return { k: 'tv', to: `l/tv/${u.id}`, sub: itemTitle('tv', u).replace(/^Bài \d+[.:]\s*/, ''), bai: u.id };
}
function hnChonEn(p, d) {
  const L = LU(p);
  if (!L.diag.e) return { k: 'luyen', to: 'chan/e', sub: 'Trò chơi khám phá' };
  let k = HN_EN[d]; if (k === 'ot' && !hnCo(() => otCan(p) > 0)) k = 'gv';
  if (k === 'gv') { const n = gvNow(), c = GV_CH[n], st = GV_ST.find(s => !gvStars(c, s.k)); return { k, to: `ghepam/${n + 1}${st ? '/' + st.k : ''}`, sub: 'Ghép âm' }; }
  if (k === 'ot') return { k, to: 'ontu', sub: 'Ôn từ' };
  if (k === 'tr') { const i = trNow(); return { k, to: 'truyen/' + i, sub: TR_ST[i].en, i }; }
  return { k: 'luyen', to: 'luyen/e', sub: 'Luyện 5 phút' };
}
/* Đường đi của hôm nay: chọn một lần rồi giữ nguyên cả ngày */
function hnDuong(p) {
  const d = todayKey(), w = new Date().getDay();
  if (!p.hn || p.hn.d !== d || !Array.isArray(p.hn.b) || p.hn.b.length !== 3) {
    p.hn = { d, b: [Object.assign({ n: 'toan' }, hnChonToan(p, w)), Object.assign({ n: 'tv' }, hnChonTV(p, w)), Object.assign({ n: 'en' }, hnChonEn(p, w))] };
    Store.save(S);
  }
  const log = (p.log || []).filter(x => dayOf(x.t) === d);
  /* Được một sao là xong chặng; hai lần chưa được sao cũng cho qua để bé không bị kẹt lại */
  return p.hn.b.map(b => { const L = log.filter(HN_NHOM[b.n]); return Object.assign({}, b, { ok: L.some(x => (x.st || 0) >= 1) || L.length >= 2 }); });
}
const HN_TEN = { toan: 'Toán', tv: 'Tiếng Việt', en: 'English' };
/* ----- Hình ----- */
const hnV = (s, v) => `<svg viewBox="${v || '0 0 100 100'}" aria-hidden="true">${s}</svg>`;
function hnHinh(b) {
  if (b.n === 'toan') {
    if (b.k === 'bt' && b.bai && BTL[b.bai]) return btIc(btSub(IDX[b.bai])[0], 78);
    if (b.k === 'kn') return hnV('<rect x="16" y="16" width="68" height="68" rx="15" fill="#fff" stroke="#1A5FCC" stroke-width="4"/>' + [[33, 33], [67, 33], [50, 50], [33, 67], [67, 67]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="7.5" fill="#1A5FCC"/>`).join(''));
    if (b.k === 'vung') return hnV([0, 1, 2].map(i => `<rect x="${14 + i * 25}" y="${64 - i * 20}" width="22" height="${22 + i * 20}" rx="5" fill="${['#8EC1FF', '#2D7FF9', '#1A5FCC'][i]}"/>`).join('') + '<path d="M75 6l3.4 6.8 7.6 1.1-5.5 5.3 1.3 7.5-6.8-3.5-6.8 3.5 1.3-7.5-5.5-5.3 7.6-1.1z" fill="#FFC233" transform="translate(-0 -4)"/>');
    return hnV(['1', '2', '3'].map((n, i) => `<g transform="translate(${27 + i * 23} ${i === 1 ? 34 : 62})"><rect x="-17" y="-19" width="34" height="38" rx="9" fill="${['#FFC233', '#2D7FF9', '#F2603A'][i]}"/><text y="10" text-anchor="middle" font-size="28" font-weight="800" fill="${i ? '#fff' : '#33270A'}">${n}</text></g>`).join(''));
  }
  if (b.n === 'tv') {
    if (b.k === 'tdv' && TDV_ST[b.i]) { const s = TDV_ST[b.i]; return TA.scene(s.pages[s.cv]); }
    const u = IDX[b.bai], a = u && u.am && u.am.length && u.loai !== 'doc' ? u.am[0] : 'a';
    return `<span class="hnchu">${esc(a)}</span>`;
  }
  if (b.k === 'gv') return gvPic('cat');
  if (b.k === 'tr' && TR_ST[b.i]) { const s = TR_ST[b.i]; return TA.scene(s.pages[s.cv]); }
  if (b.k === 'ot') return hnV('<g transform="rotate(-9 40 52)"><rect x="17" y="22" width="44" height="58" rx="8" fill="#BFE8CF" stroke="#0B7C43" stroke-width="3"/></g><g transform="rotate(7 60 52)"><rect x="38" y="22" width="44" height="58" rx="8" fill="#fff" stroke="#0B7C43" stroke-width="3"/><circle cx="60" cy="50" r="13" fill="#E5484D"/><path d="M60 38c1-6 5-8 9-8" fill="none" stroke="#7A4B1E" stroke-width="3" stroke-linecap="round"/><path d="M61 36c-2-5-7-6-10-5 1 4 5 6 10 5z" fill="#1FA45B"/></g>');
  return '<span class="hnchu en">Aa</span>';
}
const HN_BINGO = (nh, ngu) => { let g = TA.A.bingo({ wave: nh }); if (ngu) g = g.replace(/<g class="tblink">[\s\S]*?<\/g>/g, '').replace(/$/, '<path d="M-15 -68q7 6 13 0M2 -68q7 6 13 0" fill="none" stroke="#2B2540" stroke-width="2.6" stroke-linecap="round"/>'); return `<svg class="hnb${ngu ? ' ngu' : ''}" viewBox="-52 -108 104 114" aria-hidden="true">${g}</svg>`; };
/* Hai khung cảnh: dọc cho điện thoại, ngang cho máy tính bảng và máy tính. Mốc ba chặng tính theo phần trăm */
const HN_KHUNG = {
  doc: { v: [360, 452], b: [[84, 92], [276, 226], [84, 360]], d: 'M84 92C84 180 150 208 276 226S330 344 84 360', cong: 'M84 360C190 368 280 392 372 430' },
  ngang: { v: [760, 430], b: [[136, 252], [380, 176], [624, 252]], d: 'M-10 330C50 330 70 262 136 252S290 176 380 176S560 246 624 252', cong: 'M624 252C690 258 720 300 780 306' }
};
function hnCanh(k, dem) {
  const K = HN_KHUNG[k], [w, h] = K.v, doc = k === 'doc';
  const cay = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-16" width="8" height="18" rx="3" fill="#A9763F"/><circle cx="0" cy="-32" r="19" fill="#5DBB6A"/><circle cx="-12" cy="-22" r="12" fill="#6FCB7B"/><circle cx="12" cy="-22" r="12" fill="#4FAE5E"/></g>`;
  const hoa = (x, y, c) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-5" rx="3" ry="4.6" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="2.7" fill="#FFC233"/></g>`;
  const may = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse rx="26" ry="11"/><circle cx="-9" cy="-8" r="11"/><circle cx="8" cy="-11" r="14"/></g>`;
  const dat = doc ? `<path d="M0 128Q90 96 190 122T360 112V452H0Z" fill="#CBEFC9"/><path d="M0 262Q110 226 220 258T360 250V452H0Z" fill="#B7E6B4"/><path d="M0 378Q120 352 230 384T360 372V452H0Z" fill="#A3DBA2"/>` : `<path d="M0 232Q190 172 400 214T760 196V430H0Z" fill="#CBEFC9"/><path d="M0 340Q220 298 420 334T760 320V430H0Z" fill="#B7E6B4"/>`;
  const them = doc ? cay(322, 118, .95) + cay(30, 246, .8) + cay(334, 300, .85) + hoa(200, 108, '#FF8FB1') + hoa(228, 338, '#fff') + hoa(26, 408, '#FF8FB1') + hoa(300, 268, '#FFE07A') + may(280, 58, .9) : cay(36, 236, 1.1) + cay(256, 214, .9) + cay(508, 212, 1) + cay(726, 210, 1.2) + hoa(256, 372, '#FF8FB1') + hoa(300, 396, '#fff') + hoa(500, 380, '#FFE07A') + hoa(728, 392, '#FF8FB1') + hoa(34, 396, '#fff') + may(170, 62, 1.3) + may(620, 54, 1.1);
  return `<svg class="hncanh ${k}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${w}" height="${h}" fill="#DDF0FF"/>${doc ? '<circle cx="334" cy="34" r="17" fill="#FFD766"/>' : '<circle cx="300" cy="52" r="24" fill="#FFD766"/>'}${dat}${them}<path d="${K.d}" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" opacity=".85"/><path d="${K.cong}" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" opacity=".85"/><path d="${K.d}" fill="none" stroke="#E5B04A" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 15"/><path d="${K.cong}" fill="none" stroke="#E5B04A" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 15"/></svg>`;
}
const hnDem = () => { const sao = [[40, 40], [92, 74], [150, 30], [214, 62], [300, 34], [330, 96], [24, 118], [270, 108]]; return `<svg class="hndem" viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="360" height="300" fill="#1E2A5E"/>${sao.map(([x, y], i) => `<path class="hnsao" style="animation-delay:${i * .35}s" d="M${x} ${y - 6}l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z" fill="#FFE9A8"/>`).join('')}<path d="M0 214Q90 186 190 210T360 200V300H0Z" fill="#2C4A6E"/><path d="M0 252Q120 226 230 250T360 244V300H0Z" fill="#25405F"/></svg>`; };
const HN_TRANG = '<svg class="hntrang" viewBox="0 0 60 60" aria-hidden="true"><path d="M40 6A26 26 0 1 0 55 42A22 22 0 1 1 40 6Z" fill="#FFE9A8"/></svg>';
const HN_TO = '<svg class="hnto" viewBox="-92 -10 184 48" aria-hidden="true"><ellipse cy="14" rx="86" ry="22" fill="#8A5A2B"/><path d="M-80 4q20 12 40 5M-34 10q28 9 60 0M34 9q24 4 46-6" fill="none" stroke="#C08A4C" stroke-width="5" stroke-linecap="round"/><path d="M-82 18q82 26 164 0" fill="none" stroke="#6E4520" stroke-width="5" stroke-linecap="round"/></svg>';
/* ----- Lời Bingo ----- */
function hnNoi(p, B) {
  const nd = B.filter(b => b.ok).length, nx = B.find(b => !b.ok);
  if (!nx) return [HN_LOI.het, HN_LOI.ngu, HN_LOI.mai];
  return [nd === 0 ? HN_LOI.dau : nd === 1 ? HN_LOI.mot : HN_LOI.hai, HN_LOI[nx.n]];
}
const hnDoc = (p, B, chao) => Speech.say((chao ? [`Chào ${p.name}!`] : []).concat(hnNoi(p, B)).map(t => ({ t, lang: 'vi' })));
ACT.hnloi = () => { const p = prof(); hnDoc(p, hnDuong(p), true); };
/* ----- Trang chủ mới ----- */
let hnTruoc = null;   /* số chặng đã xong ở lần vẽ trước, để Bingo bước sang chặng mới */
function hnHome() {
  const p = prof(), B = hnDuong(p), nd = B.filter(b => b.ok).length, nx = B.findIndex(b => !b.ok), xong = nx < 0;
  const st = (p.log || []).filter(x => dayOf(x.t) === todayKey()).reduce((a, x) => a + (x.st || 0), 0), sc = stickerCount(p), con = STAR_PER_STICKER - (p.stars % STAR_PER_STICKER);
  app.className = 's-par home hn';
  document.body.classList.remove('hasside'); { const sd = document.getElementById('bside'); if (sd) sd.hidden = true; }
  const vt = (i, k) => { const K = HN_KHUNG[k]; return `${(K.b[i][0] / K.v[0] * 100).toFixed(2)}%`; }, vy = (i, k) => { const K = HN_KHUNG[k]; return `${(K.b[i][1] / K.v[1] * 100).toFixed(2)}%`; };
  const tram = B.map((b, i) => `<button class="hntr n${i + 1} ${b.n}${b.ok ? ' ok' : ''}${i === nx ? ' nay' : ''}" data-act="go" data-to="${b.to}" style="--x:${vt(i, 'doc')};--y:${vy(i, 'doc')};--xn:${vt(i, 'ngang')};--yn:${vy(i, 'ngang')}" aria-label="Chặng ${i + 1}: ${HN_TEN[b.n]}, ${esc(b.sub)}${b.ok ? ', đã xong' : ''}"><span class="hnv">${hnHinh(b)}</span>${b.ok ? '<i class="hnck"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></i>' : `<i class="hnso">${i + 1}</i>`}<span class="hnt"><b>${HN_TEN[b.n]}</b><small>${b.ok ? 'Xong rồi' : esc(b.sub)}</small></span></button>`).join('');
  const than = xong
    ? `<section class="hnmap het" aria-label="Hôm nay xong rồi">${hnDem()}${HN_TRANG}<div class="hnngu">${HN_BINGO(0, 1)}${HN_TO}<span class="hnz">z</span><span class="hnz z2">z</span></div><h2>Hôm nay xong rồi!</h2></section>
       <div class="hnhq"><span class="hnba">${B.map(b => `<i class="${b.n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></i>`).join('')}</span><span class="t"><b>${esc(p.name)} được ${st} ngôi sao hôm nay</b><small>Toán, Tiếng Việt và English đều xong</small></span></div>`
    : `<section class="hnmap" aria-label="Đường đi hôm nay, xong ${nd} trong 3 chặng">${hnCanh('doc')}${hnCanh('ngang')}${tram}<button class="hnbg" data-act="hnloi" aria-label="Nghe Bingo nói" data-o="${nx}" style="--x:${vt(nx, 'doc')};--y:${vy(nx, 'doc')};--xn:${vt(nx, 'ngang')};--yn:${vy(nx, 'ngang')}">${HN_BINGO(1)}</button></section>
       <button class="hngo ${B[nx].n}" data-act="go" data-to="${B[nx].to}"><i>${PLAY_SVG}</i><span><b>${nd ? 'Đi tiếp' : 'Bắt đầu'}</b><small>${HN_TEN[B[nx].n]} · ${esc(B[nx].sub)}</small></span></button>`;
  app.innerHTML = `<header class="vhead"><span class="lg"><img src="${LOGO}" alt="Victoria School"></span><h1>Hôm nay<small>${['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][new Date().getDay()]}, ${dm(new Date())}</small></h1><button class="chip-star" data-act="go" data-to="stickers" aria-label="${p.stars} ngôi sao, ${sc} nhãn dán"><span class="emo">⭐</span>${p.stars}</button><button class="ph" data-act="hnloi" aria-label="Nghe lời chào">${avH(p)}</button></header>
  <div class="wrap hnw">${than}
    <div class="hnduoi"><button class="hnnho" data-act="go" data-to="tatca"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#2D7FF9"><rect x="3" y="3" width="8" height="8" rx="2.4"/><rect x="13" y="13" width="8" height="8" rx="2.4" fill="#13A15A"/><rect x="13" y="3" width="8" height="8" rx="2.4" fill="#F2603A"/><rect x="3" y="13" width="8" height="8" rx="2.4" fill="#EEB742"/></g></svg><b>Tất cả các môn</b></button>
    <button class="hnnho" data-act="go" data-to="stickers"><span class="emo">📒</span><b>Nhãn dán</b><small>${sc >= STICKERS.length ? 'Đủ bộ' : `Thêm ${con} sao`}</small></button>
    <button class="hnnho" data-act="go" data-to="parent"><span class="emo">📋</span><b>Bố mẹ</b></button></div>
    ${S.profiles.length > 1 ? '<button class="hndoi" data-act="go" data-to="who">Đổi bé</button>' : ''}</div>`;
  const buoc = hnTruoc != null && nd > hnTruoc; hnTruoc = nd;
  if (xong && p.cel !== todayKey()) { p.cel = todayKey(); save(); confetti(); Sfx.win(); }
  else if (buoc && !xong && !RM) { const g = $('.hnbg'), tu = B.findIndex((b, i) => i !== nx && b.ok && i === nx - 1); if (g && tu >= 0) { const o = ['--x', '--y', '--xn', '--yn'], den = o.map(k => g.style.getPropertyValue(k)), A = [vt(tu, 'doc'), vy(tu, 'doc'), vt(tu, 'ngang'), vy(tu, 'ngang')]; o.forEach((k, j) => g.style.setProperty(k, A[j])); void g.offsetWidth; g.classList.add('di'); requestAnimationFrame(() => o.forEach((k, j) => g.style.setProperty(k, den[j]))); setTimeout(() => g.classList.remove('di'), 1300); } }
  if (gestured) setTimeout(() => { if (route()[0] === 'home' || !route().length) hnDoc(p, B, !nd); }, 250);
}
/* ----- Tất cả các môn: trang chủ cũ, bỏ ba lời mời bắt đầu trùng nhau ----- */
function hnTatCa(f) {
  const p = prof(), giu = p.cel; p.cel = todayKey(); f(); if (giu === undefined) delete p.cel; else p.cel = giu;
  Speech.stop(); app.classList.add('hntc');
  $$('.mascot, .idc, .mis .mh, .mis .mrow', app).forEach(e => e.remove());
  const h = $('.vhead', app); if (h) h.outerHTML = topbar('Tất cả các môn', '');
  const g = $('.hgrid', app), r = $('.hgrid .hr', app); if (g && r) g.insertBefore(r, g.firstChild);
}
/* ----- Nối vào app ----- */
renderHome = (f => function () { const r = route(); if (r[0] === undefined || r[0] === 'home') return hnHome(); if (r[0] === 'tatca') return hnTatCa(() => f.apply(this, arguments)); return f.apply(this, arguments); })(renderHome);
missions = function (p) { const B = hnDuong(p), IC = { toan: '🧮', tv: '📖', en: '🔤' }; return B.map(b => ({ ok: b.ok, ic: IC[b.n], t: HN_TEN[b.n], sub: b.sub, to: b.to, say: b.n === 'en' ? 'tiếng Anh' : HN_TEN[b.n] })); };
dayParty = function () { hnHome(); };
/* Màn kết quả của mọi trò: vừa xong một chặng thì nút đầu tiên là đi tiếp */
new MutationObserver(L => { for (const m of L) for (const e of m.addedNodes) {
  if (!e.classList || !e.classList.contains('overlay') || !$('.result .row', e) || $('.hntiep', e)) continue;
  const p = prof(), x = p && p.log && p.log[0]; if (!x || Date.now() - x.t > 4000) continue;
  const B = hnDuong(p); if (!Object.values(HN_NHOM).some(f => f(x)) || !B.some(b => b.ok && HN_NHOM[b.n](x))) continue;
  const row = $('.result .row', e); $$('.btn', row).forEach(b => { if (!/\b(soft|white)\b/.test(b.className)) b.classList.add('soft'); }); const hm = $('[data-act="home"]', row); if (hm) hm.remove();
  row.insertAdjacentHTML('afterbegin', `<button class="btn block hntiep" data-act="home">${B.every(b => b.ok) ? 'Về nhà với Bingo' : 'Đi tiếp'}</button>`);
} }).observe(document.body, { childList: true });
