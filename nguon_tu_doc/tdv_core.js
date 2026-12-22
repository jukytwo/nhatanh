/* ---------- Bé tự đọc: danh sách truyện, trang đọc, câu hỏi, xếp tranh, kể lại ---------- */
MODE_NAME.tdv = 'Bé tự đọc';
const TDV_LOI = {
  hub: 'Bé chọn một truyện rồi tự đọc nhé.', bia: 'Bé thử đọc tên truyện nhé.', doc: 'Bé đọc trước, rồi mình nghe lại cùng nhau nhé.', cham: 'Tiếng nào khó, bé chạm vào tiếng đó nhé.',
  voi: 'Bé chỉ tay vào từng tiếng và đọc to lên nhé.', mic: 'Bingo đang nghe bé đọc.', het: 'Bé đọc đúng hết rồi!', nhieu: 'Bingo nghe rõ nhiều tiếng bé đọc rồi!', it: 'Mình nghe lại câu này cùng nhau nhé.',
  im: 'Bingo chưa nghe rõ. Bé đọc to hơn một chút nhé.', hong: 'Bé cứ đọc to, đọc xong thì bấm nút Bé đọc xong nhé.', sai: 'Bé nhớ lại truyện rồi chọn tiếp nhé.', xep: 'Bé chạm ba bức tranh theo đúng thứ tự trong truyện nhé.',
  xepsai: 'Chưa đến tranh này. Bé nhớ lại xem chuyện gì xảy ra trước nhé.', ke: 'Bây giờ bé kể cho bố mẹ nghe nhé.', khoa: 'Truyện này có vần bé chưa học. Bé học tới bài đó thì truyện sẽ mở.'
};
TDV_ST.forEach(s => s.pages.forEach(p => { p.vi = p.t; }));
let TDV = null;
const tdvP = () => { const p = prof(); return p ? p.tdv || (p.tdv = { n: {}, w: {} }) : { n: {}, w: {} }; };
const tdvU = s => IDX[s.u], tdvBai = s => tdvU(s).ten.split('.')[0], tdvStars = s => bestStars(s.u, 'tdv');
const tdvOpen = i => { const u = tdvU(TDV_ST[i]); return !!tdvP().all || u.tuan <= curWeek() || isDone(u.id); };
const tdvNext = () => { const o = TDV_ST.map((s, i) => i).filter(tdvOpen); const n = o.find(i => !tdvStars(TDV_ST[i])); return n != null ? n : o.length ? o[o.length - 1] : 0; };
const tdvLive = t => TDV === t && !!$('.tdvplay'), tdvCho = ms => new Promise(r => setTimeout(r, ms));
const tdvVar = s => `--tdc:${s.col};--tdd:${trShade(s.col, -.38)};--tds:${trShade(s.col, .87)}`;
const tdvTu = t => t.normalize('NFC').match(/[^\s]+/g) || [];
const tdvChu = x => x.replace(/[^\p{L}]/gu, '');
/* lời đọc: bỏ dấu ngoặc kép để mỗi câu là một tệp giọng riêng */
const tdvCau = t => sentences(t.replace(/[“”]/g, ''));
function tdvLine(t, cls) {
  let w = 0; const c = tdvCau(t), cum = []; c.forEach((x, i) => tdvTu(x).forEach(() => cum.push(i)));
  return `<div class="tdvtext ${cls || ''}" id="tdvtx" lang="vi">${tdvTu(t).map(x => { const m = /^([^\p{L}]*)(\p{L}+)(.*)$/u.exec(x); if (!m) return esc(x); const k = w++; return `<span class="tdvg">${m[1] ? `<i class="mo">${esc(m[1])}</i>` : ''}<button class="tdvw" data-act="tdvw" data-w="${k}" data-c="${cum[k]}" data-p="${/[,:;.!?…]/.test(m[3]) ? 1 : 0}">${esc(m[2])}</button>${m[3] ? `<i>${esc(m[3])}</i>` : ''}</span>`; }).join(' ')}</div>`;
}
/* ----- Lối vào ----- */
function tdvCard() {
  const i = tdvNext(), s = TDV_ST[i], n = TDV_ST.filter(tdvStars).length;
  return `<button class="tdvcard" data-act="go" data-to="tdv">${TA.scene(s.pages[s.cv])}<span class="t"><b>Bé tự đọc</b><small>${TDV_ST.length} truyện ngắn chỉ gồm những tiếng bé đã học</small><small class="n">${n ? `Đã đọc ${n} truyện. ` : ''}Đọc tiếp: ${esc(s.t)}</small></span></button>`;
}
const tdvEntry = i => { const s = TDV_ST[i], st = tdvStars(s); return `<button class="tdvcard les" data-act="go" data-to="tdv/${i}">${TA.scene(s.pages[s.cv])}<span class="t"><small>Bé tự đọc</small><b>${esc(s.t)}</b><small>${tdvOpen(i) ? (st ? starTxt(st) : 'Học xong bài này là đọc được truyện') : 'Đọc được khi học tới tuần ' + tdvU(s).tuan}</small></span></button>`; };
function renderTdv() {
  TDV = null; const now = tdvNext(), P = tdvP(), kho = Object.entries(P.w || {}).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 8).map(x => x[0]);
  app.className = 's-tv'; const nd = TDV_ST.filter(tdvStars).length, khoa = TDV_ST.filter((s, i) => !tdvOpen(i)).length;
  app.innerHTML = topbar('Bé tự đọc', nd ? `Đã đọc ${nd} trong ${TDV_ST.length} truyện` : 'Truyện ngắn theo bài học Tiếng Việt') + `<div class="wrap tdvhub">
    <button class="mascot" ${sayAttr(TDV_LOI.hub)}><span class="parrot sm emo">🦜</span><span class="bubble">${TDV_LOI.hub}</span></button>
    <div class="tdvshelf">${TDV_ST.map((s, i) => { const st = tdvStars(s), o = tdvOpen(i); return `<button class="tdvc${i === now ? ' now' : ''}${o ? '' : ' lk'}" data-act="go" data-to="tdv/${i}"${o ? '' : ` aria-label="${esc(s.t)}, chưa mở"`}><span class="pc">${TA.scene(s.pages[s.cv])}${o ? '' : '<i class="emo">🔒</i>'}</span>${i === now ? `<span class="nw">${st ? 'Đọc lại' : 'Đọc tiếp'}</span>` : ''}<b>${esc(s.t)}</b><small>${esc(tdvBai(s))}, tuần ${tdvU(s).tuan}</small>${st ? `<small class="ts">${starTxt(st)}</small>` : ''}</button>`; }).join('')}</div>
    ${parentBox([['Truyện viết theo sách', 'Mỗi tiếng trong truyện chỉ gồm âm, vần và dấu thanh con đã học tới bài ghi dưới tên truyện, nên con có thể tự đọc từ chữ đầu tới chữ cuối.'], ['Ngồi cạnh con', 'Để con đọc trước, bố mẹ đừng đọc hộ ngay. Con vấp ở tiếng nào thì chạm vào tiếng đó để nghe đánh vần. Đọc lại một truyện cũ hai, ba lần giúp con đọc trơn hơn là đọc nhiều truyện mới.'], ['Những tiếng con hay chạm', kho.length ? kho.join(', ') + '. Bố mẹ viết các tiếng này ra giấy cho con đọc lại vào hôm sau.' : ''], ['Khi con mệt', 'Cứ dừng lại, app nhớ trang đang đọc. Mỗi ngày một truyện là đủ.']]).replace('class="pd"', 'class="pd" style="margin-top:18px"')}
    ${khoa || P.all ? `<div class="tdvbm"><button class="btn white sm" data-act="tdvall">${P.all ? 'Bố mẹ: mở theo tiến độ như cũ' : 'Bố mẹ: mở hết các truyện'}</button><div id="tdvgate"></div></div>` : ''}
  </div>${footer()}`;
  if (gestured) setTimeout(() => { const r = route(); if (r[0] === 'tdv' && r[1] == null) sayVi(TDV_LOI.hub); }, 150);
}
/* Cổng nhỏ cho bố mẹ: một phép nhân, đã mở Góc bố mẹ thì khỏi hỏi */
let tdvGQ = null;
function tdvGate(done) {
  if (parentOK) return done(); const h = $('#tdvgate'); if (!h) return; tdvGQ = [rnd(6, 9), rnd(6, 9), done];
  h.innerHTML = `<label for="tdvgi">Xin bố mẹ tính giúp: ${tdvGQ[0]} × ${tdvGQ[1]} = ?</label><span class="r"><input id="tdvgi" class="field" inputmode="numeric" pattern="[0-9]*" autocomplete="off"><button class="btn sm" data-act="tdvgok">Mở</button></span><span class="feedback bad" id="tdvgf" role="status"></span>`;
  const i = $('#tdvgi'); i.focus(); i.addEventListener('keydown', e => { if (e.key === 'Enter') ACT.tdvgok(); });
}
ACT.tdvgok = () => { const i = $('#tdvgi'); if (!i || !tdvGQ) return; if (+i.value === tdvGQ[0] * tdvGQ[1]) { const f = tdvGQ[2]; tdvGQ = null; f(); } else { $('#tdvgf').textContent = 'Chưa đúng, bố mẹ thử lại nhé.'; i.value = ''; i.focus(); } };
ACT.tdvall = () => { const P = tdvP(); if (P.all) { delete P.all; save(); return renderTdv(); } tdvGate(() => { tdvP().all = 1; save(); const r = route(); r[1] != null ? runTdv(+r[1]) : renderTdv(); }); };
/* ----- Đọc truyện ----- */
function runTdv(k) {
  const s = TDV_ST[k]; if (!s) return renderTdv();
  if (!tdvOpen(k)) { TDV = null; app.className = 's-tv';
    app.innerHTML = topbar(s.t, `${tdvBai(s)} · Tuần ${tdvU(s).tuan}`) + `<div class="wrap tdvplay" style="${tdvVar(s)}"><div class="tdvcov lk"><div class="trbook">${TA.scene(s.pages[s.cv])}</div><p>${TDV_LOI.khoa}</p><button class="btn block" data-act="back">Chọn truyện khác</button><div class="tdvbm"><button class="btn white sm" data-act="tdvall">Bố mẹ: mở hết các truyện</button><div id="tdvgate"></div></div></div></div>${footer()}`;
    if (gestured) setTimeout(() => sayVi(TDV_LOI.khoa), 150); return; }
  TDV = { k, s, step: -1, ok: {}, c: 0, run: 0 }; tdvDraw();
}
const tdvN = s => s.pages.length, tdvTong = s => tdvN(s) + 4;
function tdvDraw() {
  const t = TDV, s = t.s, i = t.step, n = tdvN(s); Speech.stop(); NOI.stop(); t.run++; t.busy = false; t.miss = 0; t.mic = false; t.warn = false; t.taps = 0; t.t0 = performance.now(); CUR = { L: 'vi' };
  app.className = 's-tv';
  let h = topbar(i < 0 ? 'Bé tự đọc' : s.t, `${tdvBai(s)} · Tuần ${tdvU(s).tuan}`) + `<div class="wrap tdvplay" style="${tdvVar(s)}">` + (i < 0 ? '' : `<div class="tdvdots" role="img" aria-label="Phần ${i + 1} trong ${tdvTong(s)}">${Array.from({ length: tdvTong(s) }, (_, j) => `<i class="${j < i ? 'd' : j === i ? 'c' : ''}"></i>`).join('')}</div>`);
  h += i < 0 ? tdvBia(s) : i < n ? tdvTrang(s, i) : i < n + 2 ? tdvHoi(s, i - n) : i === n + 2 ? tdvXep(s) : tdvKe(s);
  app.innerHTML = h + '</div>'; window.scrollTo(0, 0); const run = t.run;
  const loi = i < 0 ? [TDV_LOI.bia] : i < n ? (i === 0 && !t.ok[0] ? [TDV_LOI.doc, TDV_LOI.cham] : []) : i < n + 2 ? [s.q[i - n].q] : i === n + 2 ? [TDV_LOI.xep] : [TDV_LOI.ke, s.ke];
  if (gestured && loi.length) setTimeout(() => { if (tdvLive(t) && t.run === run && !t.mic && !t.taps && !t.warn && !t.miss && !t.busy && !(i >= 0 && i < n && t.ok[i] != null)) Speech.say(loi.map(x => ({ t: x, lang: 'vi' }))); }, 260);
}
function tdvBia(s) {
  const u = tdvU(s), d = tdvP().do, go = d && d.k === TDV.k && d.step > 0, st = tdvStars(s);
  return `<div class="tdvcov"><div class="trbook" id="tdvbk">${TA.scene(s.pages[s.cv], true)}</div>${tdvLine(s.t, 'ten')}<div class="tdvtach" id="tdvtach" aria-live="polite"></div>
    ${st ? `<p class="ts">${starTxt(st)}</p>` : ''}${tdvThu(s).length ? `<p class="lb">Bé đọc thử mấy tiếng này trước nhé</p><div class="tdvthu">${tdvThu(s).map(w => `<button class="tdvw" data-act="tdvw">${esc(w)}</button>`).join('')}</div>` : ''}
    ${go ? '<button class="btn block go" data-act="tdvtiep">Đọc tiếp trang đang dở</button><button class="btn block white" data-act="tdvnext">Đọc lại từ đầu</button>' : '<button class="btn block go" data-act="tdvnext">Bé vào đọc truyện</button>'}</div>
    ${parentBox([['Truyện dùng âm, vần tới', u.ten], ['Trò chuyện cùng con', s.bm]]).replace('class="pd"', 'class="pd" style="margin-top:18px"')}`;
}
/* vài tiếng mang âm, vần mới nhất của bài để bé đọc thử trước */
function tdvThu(s) {
  if (s._thu) return s._thu; const i = TV.units.indexOf(tdvU(s)), am = TV.units.slice(Math.max(0, i - 4), i + 1).filter(u => u.loai !== 'doc').flatMap(u => u.am), seen = new Set(), o = [];
  const ws = uniq(s.pages.flatMap(p => tdvTu(p.t)).map(x => tdvChu(x).toLowerCase())).map(w => [w, tdvTach(w)]);
  am.slice().reverse().forEach(a => { const x = ws.find(([w, r]) => (r[1] === a || r[0] === a) && !seen.has(w) && !o.some(z => tdvTach(z)[1] === r[1])); if (x && o.length < 4) { seen.add(x[0]); o.push(x[0]); } });
  return s._thu = o;
}
function tdvTrang(s, i) {
  const ok = TDV.ok[i] != null;
  return `<div class="trbook turn" id="tdvbk">${TA.scene(s.pages[i], true)}<span class="trpg">${i + 1}/${tdvN(s)}</span></div>${tdvLine(s.pages[i].t)}<div class="tdvtach" id="tdvtach" aria-live="polite"></div><div class="feedback tdvst" id="tdvst" role="status"></div><div id="tdvnav">${tdvNav(ok)}</div>`;
}
function tdvNav(ok) {
  const back = `<button class="btn white sq" data-act="tdvprev" aria-label="Trang trước">${ICON_BACK}</button>`;
  if (ok) return `<div class="tdvnav">${back}<button class="btn white sq emo" data-act="tdvnghe" aria-label="Nghe đọc mẫu">🔊</button><button class="btn go rd" data-act="tdvnext">Tiếp</button></div>`;
  const mic = NOI.auto(LU(), true);
  return `<div class="tdvnav">${back}${mic ? '<button class="btn white sq emo" id="tdvmic" data-act="tdvmic" aria-label="Đọc cho Bingo nghe">🎤</button>' : ''}<button class="btn go" data-act="tdvxong">Bé đọc xong</button></div>${mic ? '<p class="tdvnote">Bấm micro nếu bé muốn Bingo nghe bé đọc.</p>' : ''}`;
}
const tdvBao = (x, bad) => { const f = $('#tdvst'); if (f) { f.className = 'feedback tdvst' + (bad ? ' bad' : ''); f.textContent = x; } };
/* chạm một tiếng: tách âm đầu, vần, thanh, đánh vần rồi đọc trơn */
ACT.tdvw = el => {
  const t = TDV; if (!t || t.mic) return; const w = tdvChu(el.textContent).toLowerCase(), [i, v, th, s] = tdvTach(w), steps = tdvDanhVan(w), b = $('#tdvtach'); t.taps++; Sfx.tap();
  if (t.step >= 0) { const P = tdvP(); P.w = P.w || {}; P.w[w] = (P.w[w] || 0) + 1; const ks = Object.keys(P.w); if (ks.length > 80) ks.sort((a, z) => P.w[a] - P.w[z]).slice(0, ks.length - 80).forEach(k => delete P.w[k]); save(); }
  $$('.tdvw.pk').forEach(e => e.classList.remove('pk')); el.classList.add('pk');
  const o = (k, c, x, l, a) => `<button class="o ${c}" data-k="${k}" data-act="tdvo" data-w="${esc(w)}" aria-label="${esc(a)}"><b>${esc(x)}</b><small>${l}</small></button>`;
  const DD = { huyền: 'ˋ', sắc: 'ˊ', hỏi: 'ˀ', ngã: '˜', nặng: '.' };
  b.innerHTML = `<div class="ts${w.length > 4 ? ' dai' : ''}">${i ? o(0, 'a', i, 'âm đầu', 'âm ' + amSay(i)) : ''}${o(1, 'v', v, 'vần', 'vần ' + v)}${th !== 'ngang' ? o(2, 'h', DAU[th] ? DD[th] : th, th, 'dấu ' + th) : ''}<i>=</i>${o(3, 'c', w, 'đọc trơn', w)}</div>`;
  const ts = b.firstChild, run = t.run; const lit = k => $$('.o', ts).forEach(e => e.classList.toggle('on', +e.dataset.k === k));
  Speech.say(steps.map(([k, x], j) => ({ t: x, lang: 'vi', i: j, rate: .8 })), { onPart: j => { if (!document.contains(ts)) return; lit(j < 0 ? -1 : steps[j][0]); } });
  if (t.run === run && b.getBoundingClientRect().bottom > innerHeight - 8) b.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
};
/* chạm từng ô: nghe riêng âm đầu, đánh vần riêng phần vần */
ACT.tdvo = el => { if (TDV && TDV.mic) return; const w = el.dataset.w, k = +el.dataset.k, [i, v, th] = tdvTach(w); $$('.tdvtach .o').forEach(e => e.classList.toggle('on', e === el)); Speech.say((k === 0 ? [amSay(i)] : k === 1 ? tdvDanhVanVan(v) : k === 2 ? ['dấu ' + th] : [w]).map(x => ({ t: x, lang: 'vi', rate: .8 }))).then(() => el.classList.remove('on')); };
/* Bé đọc xong: ghi nhận rồi mới đọc mẫu */
ACT.tdvxong = () => {
  const t = TDV; if (!t || t.step >= tdvN(t.s) || t.ok[t.step] != null) return; if (t.mic) return tdvMicStop();
  const n = $$('#tdvtx .tdvw').length, du = performance.now() - t.t0 > n * 320 + 600;
  if (!du && !t.taps && !t.warn) { t.warn = true; tdvBao(TDV_LOI.voi); sayVi(TDV_LOI.voi); return; }
  tdvGhi(du || t.taps ? 1 : 0, []);
};
function tdvGhi(diem, loi) {
  const t = TDV, i = t.step; t.ok[i] = diem; tdvNho(); const nv = $('#tdvnav'); if (nv) nv.innerHTML = tdvNav(true); Sfx.ok(); tdvMau(loi);
}
function tdvNho() { const t = TDV, p = prof(); if (!t || !p || t.step < 0) return; tdvP().do = { k: t.k, step: t.step, ok: t.ok, c: t.c }; save(); }
/* Đọc mẫu, chữ sáng theo giọng: có tệp thu sẵn thì theo thời gian của tệp, giọng máy thì ước lượng theo số tiếng */
async function tdvMau(truoc) {
  const t = TDV, run = t.run, sp = $$('#tdvtx .tdvw'), ch = tdvCau(t.s.pages[t.step].t); let cur = -1, t0 = 0, raf = 0, tk = 0;
  const lit = e => sp.forEach(x => x.classList.toggle('on', x === e));
  const tick = () => {
    if (!tdvLive(t) || t.run !== run || cur < 0) return; if (Speech.token !== tk) return lit(null);
    const ws = sp.filter(e => +e.dataset.c === cur), wt = e => 1 + (+e.dataset.p ? .55 : 0), tot = ws.reduce((a, e) => a + wt(e), 0), a = VOX.el;
    const f = a && !a.paused && a.duration ? a.currentTime / a.duration : (performance.now() - t0) / (tot * 290 / (+S.set.rate || .85));
    let ac = 0, w = ws[ws.length - 1]; for (const e of ws) { ac += wt(e); if (f * tot < ac) { w = e; break; } } lit(w); raf = requestAnimationFrame(tick);
  };
  $$('.tdvw.pk').forEach(e => e.classList.remove('pk')); if (truoc && truoc.length) { await Speech.say(truoc.map(x => ({ t: x, lang: 'vi' }))); if (!tdvLive(t) || t.run !== run) return; }
  tk = Speech.token + 1;
  await Speech.say(ch.map((c, j) => ({ t: c, lang: 'vi', i: j })), { onPart: j => { cancelAnimationFrame(raf); if (t.run !== run) return; cur = j; t0 = performance.now(); if (j < 0) lit(null); else tick(); } });
  if (t.run === run) lit(null);
}
ACT.tdvnghe = () => { if (TDV) tdvMau(); };
/* ----- Bingo nghe bé đọc: dùng chung phần Nói của app, không nhận được giọng thì vẫn đọc bình thường ----- */
const TDV_SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
const tdvNghe1 = x => { x = x.toLowerCase().normalize('NFC').replace(/[^\p{L}\d]/gu, ''); if (/^\d+$/.test(x)) x = TDV_SO[+x] || x; const [i, v, th] = tdvTach(x); const I = { gi: 'd', r: 'd', s: 'x', tr: 'ch', k: 'c', gh: 'g', ngh: 'ng' }; return (I[i] || i) + '|' + v.replace(/^y/, 'i') + '|' + th; };
function tdvKhop(ws, alts) {
  const A = ws.map(tdvNghe1), hit = ws.map(() => false);
  alts.forEach(a => { const B = tdvTu(a).map(tdvNghe1), n = A.length, m = B.length, D = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = A[i] === B[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
    let i = 0, j = 0; while (i < n && j < m) { if (A[i] === B[j]) { hit[i] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; } });
  return hit;
}
function tdvMicStop() { const t = TDV; if (!t || !t.mic) return; try { NOI.rec && NOI.rec.stop(); } catch (e) {} const run = t.run; setTimeout(() => { if (tdvLive(t) && t.run === run && t.mic) t.het(); }, 1500); }
ACT.tdvmic = () => {
  const t = TDV; if (!t || t.ok[t.step] != null) return; if (t.mic) return tdvMicStop(); Speech.stop(); NOI.stop();
  const sp = $$('#tdvtx .tdvw'), ws = sp.map(e => e.textContent), run = t.run, alts = []; let err = '', xong = false, rec;
  const hong = () => { NOI.bad = true; NOI.stop(); t.mic = false; const nv = $('#tdvnav'); if (nv && t.ok[t.step] == null) nv.innerHTML = tdvNav(false); tdvBao(TDV_LOI.hong); sayVi(TDV_LOI.hong); };
  try { rec = new SRC(); } catch (e) { return hong(); }
  const ui = on => { t.mic = on; const b = $('#tdvmic'); if (b) b.classList.toggle('on', on); };
  t.het = () => { if (xong) return; xong = true; clearTimeout(tm); if (NOI.rec === rec) NOI.stop(); if (!tdvLive(t) || t.run !== run) return; ui(false);
    if (/network|not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(err)) return hong();
    if (!alts.length) { tdvBao(TDV_LOI.im); sayVi(TDV_LOI.im); return; }
    const h = tdvKhop(ws, alts), n = h.filter(Boolean).length; sp.forEach((e, i) => e.classList.toggle('dg', h[i]));
    const loi = n === ws.length ? TDV_LOI.het : n >= ws.length / 2 ? TDV_LOI.nhieu : TDV_LOI.it; tdvBao(n === ws.length ? `${TDV_LOI.het} ⭐` : n >= ws.length / 2 ? `Bingo nghe rõ ${n} tiếng bé đọc rồi! ⭐` : TDV_LOI.it); tdvGhi(1, [loi]); };
  NOI.rec = rec; rec.lang = 'vi-VN'; rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
  const tm = setTimeout(() => tdvMicStop(), 5000 + ws.length * 1400);
  rec.onresult = e => { alts.length = 0; const R = Array.from(e.results || []); for (let k = 0; k < 3; k++) { const a = R.map(r => (r[k] || r[0] || {}).transcript || '').join(' ').trim(); if (a) alts.push(a); } if (tdvLive(t) && t.run === run) { const h = tdvKhop(ws, alts); sp.forEach((x, i) => x.classList.toggle('dg', h[i])); } };
  rec.onerror = e => { err = (e && e.error) || 'x'; }; rec.onend = () => t.het();
  try { rec.start(); ui(true); tdvBao(TDV_LOI.mic); } catch (e) { clearTimeout(tm); hong(); }
};
/* ----- Chạm vào tranh ----- */
document.addEventListener('click', e => {
  const bk = TDV && e.target.closest('#tdvbk'); if (!bk) return; const x = e.clientX, y = e.clientY;
  let g = e.target.closest('[data-ti]'); if (!g) g = $$('[data-ti]', bk).filter(el => { const b = el.getBoundingClientRect(); return x > b.left - 8 && x < b.right + 8 && y > b.top - 8 && y < b.bottom + 8; }).pop();
  const sv = $('svg', bk), r = sv.getBoundingClientRect(), f = 360 / r.width; sv.insertAdjacentHTML('beforeend', `<g class="tdvno" transform="translate(${((x - r.left) * f).toFixed(1)} ${((y - r.top) * f).toFixed(1)})">${[0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})"><circle cy="-10" r="4" fill="${a % 120 ? '#FFC233' : '#FF7AA2'}"/></g>`).join('')}</g>`); const no = sv.lastElementChild; setTimeout(() => no.remove(), 620);
  Sfx.tap(); if (!g) return; const pg = TDV.s.pages[TDV.step < 0 ? TDV.s.cv : TDV.step], it = pg && pg.it[+g.dataset.ti]; if (!it) return; trAnim(g, 'x-' + (it.an || 'jump'), 1600); if (it.v && !TDV.mic) sayVi(it.v);
});
/* ----- Hai câu hỏi hiểu ----- */
const tdvLoi = (q, sub) => `<button class="trq tdvq" data-act="tdvlai"><b>${esc(q)} <span class="emo">🔊</span></b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
function tdvHoi(s, j) {
  const q = s.q[j], od = TDV['o' + j] || (TDV['o' + j] = shuffle([0, 1, 2])), can = q.o.some(o => o[0][0] === '#');
  return tdvLoi(q.q) + `<div class="tropts tdvopts${can ? ' to' : ''}">${od.map(o => `<button class="tropt" data-act="tdvch" data-o="${o}"><span class="hp">${tdvPic(s, q.o[o][0], q.o[o][2])}</span><span>${esc(q.o[o][1])}</span></button>`).join('')}</div><div class="feedback" id="tdvst" role="status"></div>`;
}
ACT.tdvlai = () => { const t = TDV; if (!t) return; const n = tdvN(t.s), i = t.step - n; Speech.say([{ t: i < 2 ? t.s.q[i].q : i === 2 ? TDV_LOI.xep : t.s.ke, lang: 'vi' }]); };
ACT.tdvch = el => {
  const t = TDV; if (!t || t.busy || el.classList.contains('no')) return; const q = t.s.q[t.step - tdvN(t.s)], o = +el.dataset.o, run = t.run;
  if (o === q.a) { t.busy = true; if (!t.miss) t.c++; el.classList.add('ok'); Sfx.ok(); const pr = pick(PRAISE.vi); tdvBao(`${pr} ⭐`); Speech.say([{ t: q.o[o][1], lang: 'vi' }, { t: pr, lang: 'vi' }]).then(() => tdvCho(500)).then(() => { if (tdvLive(t) && t.run === run) tdvDi(); }); }
  else { t.miss++; el.classList.add('no'); Sfx.no(); tdvBao(TDV_LOI.sai, true); Speech.say([{ t: q.o[o][1], lang: 'vi' }, { t: TDV_LOI.sai, lang: 'vi' }]); }
};
/* ----- Xếp ba tranh ----- */
function tdvXep(s) {
  let od = TDV.od; if (!od) { do od = shuffle([0, 1, 2]); while (od[0] === 0 && od[1] === 1); TDV.od = od; } TDV.seq = 0;
  return tdvLoi('Chuyện gì xảy ra trước?', TDV_LOI.xep) + `<div class="tropts tdvseq">${od.map(o => `<button class="tropt" data-act="tdvsq" data-o="${o}" aria-label="${esc(s.pages[s.seq[o]].t)}">${TA.scene(s.pages[s.seq[o]])}</button>`).join('')}</div><div class="feedback" id="tdvst" role="status"></div>`;
}
ACT.tdvsq = el => {
  const t = TDV, o = +el.dataset.o; if (!t || t.busy || el.classList.contains('ok')) return;
  if (o !== t.seq) { t.miss++; Sfx.no(); el.classList.add('rung'); setTimeout(() => el.classList.remove('rung'), 500); tdvBao(TDV_LOI.xepsai, true); sayVi(TDV_LOI.xepsai); return; }
  t.seq++; el.classList.add('ok'); el.insertAdjacentHTML('beforeend', `<span class="od">${t.seq}</span>`); tdvBao(''); const run = t.run, het = t.seq === 3; if (het) { t.busy = true; if (!t.miss) t.c++; Sfx.ok(); } else Sfx.tap();
  const sp = Speech.say(tdvCau(t.s.pages[t.s.seq[o]].t).map(x => ({ t: x, lang: 'vi' }))); if (het) sp.then(() => tdvCho(500)).then(() => { if (tdvLive(t) && t.run === run) tdvDi(); });
};
/* ----- Kể cho bố mẹ nghe ----- */
function tdvKe(s) {
  return tdvLoi('Kể cho bố mẹ nghe', s.ke) + `<div class="tdv3">${s.seq.map((p, i) => `<div>${TA.scene(s.pages[p])}<span class="od">${i + 1}</span></div>`).join('')}</div><p class="tdvnote">Bé nhìn ba bức tranh và kể bằng lời của mình. Không có câu trả lời sai đâu.</p><button class="btn block go" data-act="tdvhet">Bé kể xong rồi</button>
    ${parentBox([['Trò chuyện cùng con', s.bm], ['Khi con kể', 'Bố mẹ chỉ hỏi thêm rồi sao nữa, vì sao con nghĩ thế, đừng vội sửa câu. Con kể thiếu cũng không sao.']]).replace('class="pd"', 'class="pd" style="margin-top:18px"')}`;
}
function tdvDi() { const t = TDV; t.step++; tdvDraw(); tdvNho(); }
ACT.tdvnext = () => { const t = TDV; if (!t) return; if (t.step >= 0 && t.step < tdvN(t.s) && t.ok[t.step] == null) return; Sfx.tap(); if (t.step < 0) { t.ok = {}; t.c = 0; } tdvDi(); };
ACT.tdvprev = () => { const t = TDV; if (!t || t.step < 0) return; t.step--; tdvDraw(); };
ACT.tdvtiep = () => { const t = TDV, d = tdvP().do; if (!t || !d) return; Sfx.tap(); t.step = clamp(d.step, 0, tdvTong(t.s) - 1); t.ok = Object.assign({}, d.ok); t.c = d.c || 0; tdvDraw(); };
ACT.tdvhet = () => {
  const t = TDV; if (!t || t.done) return; t.done = true; const s = t.s, c = t.c + Object.values(t.ok).reduce((a, x) => a + x, 0), P = tdvP(); delete P.do; P.n = P.n || {}; P.n[t.k] = (P.n[t.k] || 0) + 1; TDV = null;
  finishSession({ it: tdvU(s), subj: 'tv', mode: 'tdv' }, c, tdvN(s) + 3);
};
/* ----- Gắn vào app: bọc hàm có sẵn, không sửa mã lõi ----- */
renderHome = (f => function () { const r = route(); if (r[0] === 'tdv') return r[1] != null ? runTdv(+r[1]) : renderTdv(); TDV = null; return f.apply(this, arguments); })(renderHome);
back = (f => function () { const r = route(); if (r[0] === 'tdv') return go(r[1] != null ? 'tdv' : 's/tv'); return f.apply(this, arguments); })(back);
renderList = (f => function (subj) { TDV = null; const r = f.apply(this, arguments); if (subj === 'tv') { const c = $('#curwk'), w = $('.wrap'); if (c) c.insertAdjacentHTML('afterend', tdvCard()); else if (w) w.insertAdjacentHTML('afterbegin', tdvCard()); } return r; })(renderList);
lessonTV = (f => function (u) { TDV = null; const r = f.apply(this, arguments), i = TDV_ST.findIndex(s => s.u === u.id), m = $('.wrap .mascot'); if (i >= 0 && m) m.insertAdjacentHTML('afterend', tdvEntry(i)); return r; })(lessonTV);
