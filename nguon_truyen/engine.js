/* ---------- Trình đọc truyện ---------- */
MODE_NAME.truyen = 'Truyện tranh';
const TR_NW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const TR_NM = { ben: 'boy', anna: 'girl', mum: 'mum', dad: 'dad', grandma: 'grandma', baby: 'baby', bingo: 'Bingo', tshirt: 'T-shirt', boot: 'boots' };
const TR_MUTE = new Set(['plus', 'splat', 'tear', 'splash', 'frame', 'hot', 'mat', 'line', 'tail', 'num', 'easel', 'cloud', 'crayon', 'ruler', 'rainbow', 'paint']);
const trShade = (h, k) => '#' + [1, 3, 5].map(i => Math.round(k < 0 ? parseInt(h.slice(i, i + 2), 16) * (1 + k) : parseInt(h.slice(i, i + 2), 16) + (255 - parseInt(h.slice(i, i + 2), 16)) * k).toString(16).padStart(2, '0')).join('');
const trVar = s => `--trc:${s.col};--trd:${trShade(s.col, -.35)};--trs:${trShade(s.col, .86)}`;
const trNow = () => { const w = curWeek(); const i = TR_ST.findIndex(s => inWeek(IDX[s.u], w)); return i < 0 ? TR_ST.length - 1 : i; };
let TR = null;
const trLive = t => TR === t && !!$('.trplay');
const trWait = ms => new Promise(r => setTimeout(r, ms));
function trCard() {
  const i = trNow(), s = TR_ST[i], st = bestStars(s.u, 'truyen');
  return `<button class="trhome" data-act="go" data-to="truyen">${TA.scene(s.pages[s.cv])}<span class="t"><small>TRUYỆN TRANH TIẾNG ANH</small><b>${esc(s.en)}</b><small>${st ? starTxt(st) + ' · ' : ''}${esc(s.vi)}</small></span></button>`;
}
function renderTruyen() {
  TR = null; const now = trNow(), p = prof();
  app.className = 's-eng';
  const nd = TR_ST.filter(s => bestStars(s.u, 'truyen')).length;
  app.innerHTML = topbar('Story time', `Truyện tranh tiếng Anh · đã đọc ${nd}/12`) + `<div class="wrap">
    <button class="mascot" ${sayAttr('Bé chọn một truyện để nghe và chơi cùng Bingo nhé.')}><span class="parrot sm emo">🦜</span><span class="bubble">Bé chọn một truyện nhé!</span></button>
    <div class="trshelf">${TR_ST.map((s, i) => { const st = bestStars(s.u, 'truyen'); return `<button class="trc${i === now ? ' now' : ''}" data-act="go" data-to="truyen/${i}">${TA.scene(s.pages[s.cv])}${i === now ? '<span class="nw">Tuần này</span>' : ''}<b>${esc(s.en)}</b><small>${esc(s.vi)}</small><small>Unit ${i + 1}${st ? ` <span class="ts">${starTxt(st)}</span>` : ''}${s.math ? ' · có Toán' : ''}</small></button>`; }).join('')}</div>
    ${parentBox([['Đọc cùng con', 'Mỗi truyện khoảng 4 đến 6 phút. Lần đầu con chỉ cần nghe và chạm vào tranh. Lần hai bố mẹ dừng ở mỗi trang cho con nói trước một từ. Lần ba con kể lại theo tranh, thiếu từ nào bố mẹ nhắc từ đó.'], ['Khi con chạm nhầm', 'App đọc tên vật con vừa chạm rồi hỏi lại, không trừ sao đang có. Con đọc lại cùng một truyện nhiều lần là rất tốt.']]).replace('class="pd"', 'class="pd" style="margin-top:18px"')}
  </div>${footer()}`;
  if (gestured && p) setTimeout(() => { if (route()[0] === 'truyen' && !route()[1]) sayVi('Bé chọn một truyện để nghe và chơi cùng Bingo nhé.'); }, 150);
}
function runTruyen(k) {
  const s = TR_ST[k]; if (!s) return renderTruyen();
  TR = { k, s, step: -1, c: 0, okp: {}, miss: 0, n: 0, seq: null };
  trDraw();
}
const TR_Q = s => 6 + s.q.length;
function trDraw() {
  const t = TR, s = t.s, i = t.step; Speech.stop(); clearTimeout(t.hint); t.miss = 0; t.n = 0; t.busy = false; t.run = (t.run || 0) + 1;
  app.className = 's-eng';
  const total = TR_Q(s) + 1;
  const dots = i < 0 ? '' : `<div class="tldots">${Array.from({ length: total }, (_, j) => `<i class="${j < i ? 'd' : j === i ? 'c' : ''}"></i>`).join('')}</div>`;
  let h = topbar(s.en, `Unit ${t.k + 1} · ${s.vi}`) + `<div class="wrap trplay" style="${trVar(s)}">${dots}`;
  if (i < 0) h += trCover(s, t.k); else if (i < 6) h += trPage(s, i); else if (i < TR_Q(s)) h += trQuiz(s, i - 6); else h += trSeq(s);
  app.innerHTML = h + '</div>'; window.scrollTo(0, 0);
  if (i < 0) { if (gestured) setTimeout(() => { if (trLive(t) && t.step < 0) Speech.say([{ t: s.en + '.', lang: 'en' }, { t: s.vi + '.', lang: 'vi' }]); }, 250); }
  else if (i < 6) trRead(true); else trSayQ();
}
function trCover(s, k) {
  const u = IDX[s.u], d = (prof() || {}).trdo, go = d && d.k === k && d.step > 0;
  return `<div class="trcov"><div class="trbook">${TA.scene(s.pages[s.cv])}</div><h2>${esc(s.en)}</h2><p>${esc(s.vi)}</p>
    <span class="trtag">Unit ${k + 1} · ${esc(u.en)}</span>${s.math ? `<span class="trtag">Toán · ${esc(s.math)}</span>` : ''}
    ${go ? `<button class="btn block" data-act="trresume" style="background:var(--trc);box-shadow:0 5px 0 var(--trd);margin-bottom:12px">Read on · Đọc tiếp</button>` : ''}<button class="btn block${go ? ' white' : ''}" data-act="trnext"${go ? '' : ' style="background:var(--trc);box-shadow:0 5px 0 var(--trd)"'}>${go ? 'Đọc lại từ đầu' : 'Read · Đọc truyện'}</button></div>
    ${parentBox([['Nói chuyện sau khi đọc', s.bm]]).replace('class="pd"', 'class="pd" style="margin-top:18px"')}`;
}
function trPage(s, i) {
  const p = s.pages[i], done = TR.okp[i] != null;
  const ch = sentences(p.en); let w = 0;
  const txt = ch.map((c, ci) => c.split(' ').map(x => `<span data-act="trword" data-c="${ci}" data-w="${w++}">${esc(x)}</span>`).join(' ')).join(' ');
  return `<div class="trbook turn" id="trbk">${TA.scene(p, true)}<span class="trpg">${i + 1}/6</span></div>
    <div class="trtext" id="trtx" lang="en">${txt}</div><p class="trvi" id="trvi"${TR.vi ? '' : ' hidden'}>${esc(p.vi)}</p>
    <button class="trask${done ? ' done' : ''}" id="trask" data-act="trask"><i class="emo">${done ? '✓' : p.ask.count ? '🔢' : '👆'}</i><span><b lang="en">${esc(p.ask.en)}</b><small>${esc(p.ask.vi)}</small></span></button>
    <div class="trnav"><button class="btn white" data-act="trprev" aria-label="Trang trước">${ICON_BACK}</button><button class="btn white" data-act="trvi" aria-label="Nghe tiếng Việt" style="font-size:16px">Việt</button><button class="btn go${done ? ' ready' : ''}" id="trgo" data-act="trnext"${done ? '' : ' disabled'}>Next · Tiếp</button></div>`;
}
/* Chữ sáng dần theo giọng đọc: có tiếng thu sẵn thì theo đúng thời gian của tệp, giọng máy thì ước lượng theo độ dài chữ */
function trRead(ask) {
  const t = TR, i = t.step, run = t.run, p = t.s.pages[i], ch = sentences(p.en), sp = $$('#trtx span');
  let cur = -1, t0 = 0, raf = 0;
  const lit = n => sp.forEach((e, j) => e.classList.toggle('on', j === n));
  let tk = 0;
  const tick = () => {
    if (!trLive(t) || t.run !== run || cur < 0) return;
    if (Speech.token !== tk) { lit(-1); return; }
    const ws = sp.filter(e => +e.dataset.c === cur), tot = ws.reduce((a, e) => a + e.textContent.length + 1, 0);
    const a = VOX.el, f = a && !a.paused && a.duration ? a.currentTime / a.duration : (performance.now() - t0) / (tot * 82 / (+S.set.rate || .85));
    let acc = 0, w = ws[ws.length - 1]; for (const e of ws) { acc += e.textContent.length + 1; if (f * tot < acc) { w = e; break; } }
    lit(w ? +w.dataset.w : -1); raf = requestAnimationFrame(tick);
  };
  const go = async () => {
    if (!gestured) { if (ask) trHint(); return; }
    await trWait(ask ? 380 : 0); if (!trLive(t) || t.run !== run) return;
    const my = tk = Speech.token + 1;
    if (ask) trHint(16000);
    await Speech.say(ch.map((c, j) => ({ t: c, lang: 'en', i: j })), { onPart: j => { cancelAnimationFrame(raf); if (t.run !== run) return; cur = j; t0 = performance.now(); if (j < 0) lit(-1); else tick(); } });
    lit(-1); if (!trLive(t) || t.run !== run || Speech.token !== my) return;
    if (ask && t.okp[i] == null) { await trWait(350); if (!trLive(t) || t.run !== run || Speech.token !== my || t.okp[i] != null) return; Speech.say([{ t: p.ask.en, lang: 'en' }]); trHint(); }
  };
  go();
}
function trHint(ms) { const t = TR, run = t.run; clearTimeout(t.hint); t.hint = setTimeout(() => { if (trLive(t) && t.run === run && t.okp[t.step] == null) trTargets().filter(e => !e.dataset.got).forEach(e => e.firstElementChild.classList.add('hint')); }, ms || 9000); }
const trTargets = () => { const a = TR.s.pages[TR.step].ask; return $$(`#trbk [data-id="${a.count ? 'c' : a.id}"]`); };
const trSayQ = () => { const t = TR, s = t.s, j = t.step - 6; if (!gestured) return; const run = t.run;
  setTimeout(() => { if (!trLive(t) || t.run !== run) return; Speech.say(j < s.q.length ? [{ t: s.q[j].en, lang: 'en' }, { t: s.q[j].vi, lang: 'vi' }] : [{ t: 'What happened first?', lang: 'en' }, { t: 'Bé chạm ba bức tranh theo đúng thứ tự trong truyện nhé.', lang: 'vi' }]); }, 300); };
/* Chạm vào tranh: so điểm chạm với khung của vật cần tìm (nới thêm mép cho ngón tay bé), kể cả khi vật nằm khuất phía sau */
document.addEventListener('click', e => {
  if (!TR || TR.step < 0 || TR.step > 5 || !e.target.closest('#trbk')) return;
  const t = TR, i = t.step, a = t.s.pages[i].ask, x = e.clientX, y = e.clientY; if (t.okp[i] != null) { trPoke(x, y); return; }
  const inb = (el, m) => { const b = el.getBoundingClientRect(); const px = Math.max(m, (46 - b.width) / 2), py = Math.max(m, (46 - b.height) / 2); return x >= b.left - px && x <= b.right + px && y >= b.top - py && y <= b.bottom + py; };
  const dist = el => { const b = el.getBoundingClientRect(); return Math.hypot(x - (b.left + b.right) / 2, y - (b.top + b.bottom) / 2); };
  const hit = trTargets().filter(el => !el.dataset.got && inb(el, 6)).sort((p, q) => dist(p) - dist(q))[0];
  const old = trTargets().filter(el => el.dataset.got && inb(el, 0)).sort((p, q) => dist(p) - dist(q))[0];
  if (old && (!hit || dist(old) < dist(hit))) return;
  if (hit) return a.count ? trCount(hit, a) : trOk(hit, a);
  const w = trPoke(x, y);
  if (w) { t.miss++; Speech.say([{ t: w, lang: 'en' }, { t: a.en, lang: 'en' }]); trHint(t.miss > 1 ? 200 : 5000); }
});
function trPoke(x, y) {
  const g = $$('#trbk [data-ti]').filter(el => { const b = el.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; }).pop(); if (!g) return null;
  const it = TR.s.pages[TR.step].it[+g.dataset.ti]; trAnim(g, 'x-no', 600);
  const nm = TR_MUTE.has(it.k) ? null : TR_NM[it.k] || it.k; if (nm && TR.okp[TR.step] != null) Speech.say([{ t: nm, lang: 'en' }]); return nm;
}
function trAnim(g, c, ms) { const el = g.firstElementChild; el.classList.remove('hint', c); void el.getBoundingClientRect(); el.classList.add(c); setTimeout(() => el.classList.remove(c), ms || 1600); }
function trCount(g, a) {
  const t = TR, run = t.run; g.dataset.got = 1; t.n++; Sfx.tap(); trAnim(g, 'x-got', 700);
  const sv = $('#trbk svg'), b = g.getBoundingClientRect(), r = sv.getBoundingClientRect(), k = 360 / r.width;
  const cx = (b.left + b.width / 2 - r.left) * k, cy = (b.top + b.height / 2 - r.top) * k;
  sv.insertAdjacentHTML('beforeend', `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})"><g class="trbadge"><circle r="14" fill="#1FA45B" stroke="#fff" stroke-width="3"/><text class="trnum" text-anchor="middle" y="6.5">${t.n}</text></g></g>`);
  const last = t.n >= a.count; if (last) trMark();
  Speech.say([{ t: TR_NW[t.n], lang: 'en' }]).then(() => { if (last && trLive(t) && t.run === run) trDone(); }); if (!last) trHint(6000); else clearTimeout(t.hint);
}
function trOk(g, a) { if (TR.busy) return; TR.busy = true; clearTimeout(TR.hint); trTargets().forEach(e => trAnim(e, 'x-' + (a.an || 'jump'), 1700)); trMark(); trDone(); }
/* Ghi kết quả ngay ở lần chạm cuối; một lần chạm nhầm vì tò mò thì chưa tính là sai */
function trMark() { const t = TR, i = t.step; if (i < 0 || i > 5 || t.okp[i] != null) return; t.okp[i] = t.miss > 1 ? 0 : 1; clearTimeout(t.hint); trKeep(); }
/* Nhớ chỗ đang đọc để bé thoát ra vẫn đọc tiếp được */
function trKeep() { const t = TR, p = prof(); if (!t || !p || t.step < 0) return; p.trdo = { k: t.k, step: t.step, okp: t.okp, c: t.c }; save(); }
function trDone() {
  clearTimeout(TR.hint);
  Sfx.ok(); const b = $('#trask'); if (b) { b.classList.add('done'); b.querySelector('i').textContent = '✓'; }
  const g = $('#trgo'); if (g) { g.disabled = false; g.classList.add('ready'); }
  Speech.say([{ t: pick(['Well done!', 'Great!', 'Yes!']), lang: 'en' }]);
}
function trQuiz(s, j) {
  const q = s.q[j], od = TR['od' + j] || (TR['od' + j] = shuffle([0, 1, 2]));
  return `<button class="trq" data-act="trrep" style="width:100%;border:0"><b lang="en">${esc(q.en)} <span class="emo" style="font-size:22px">🔊</span></b><small>${esc(q.vi)}</small></button>
    <div class="tropts">${od.map(o => `<button class="tropt" data-act="tropt" data-o="${o}">${TA.pic(q.o[o][0], q.o[o][2])}<span lang="en">${esc(q.o[o][1])}</span></button>`).join('')}</div><div class="feedback" id="fb"></div>`;
}
function trSeq(s) {
  let od = TR.ods; if (!od) { do od = shuffle([0, 1, 2]); while (od[0] === 0 && od[1] === 1); TR.ods = od; } TR.seq = 0; TR.sbad = 0;
  return `<button class="trq" data-act="trrep" style="width:100%;border:0"><b lang="en">What happened first? <span class="emo" style="font-size:22px">🔊</span></b><small>Bé chạm ba bức tranh theo đúng thứ tự trong truyện nhé.</small></button>
    <div class="tropts" style="grid-template-columns:1fr;max-width:222px;margin-left:auto;margin-right:auto">${od.map(o => `<button class="tropt" style="padding:6px" data-act="trseq" data-o="${o}" aria-label="${esc(s.pages[s.seq[o]].vi)}">${TA.scene(s.pages[s.seq[o]])}</button>`).join('')}</div><div class="feedback" id="fb"></div>`;
}
ACT.trnext = () => { const t = TR; if (!t) return; Sfx.tap(); t.step++; trDraw(); trKeep(); };
ACT.trresume = () => { const t = TR, d = prof().trdo; if (!t || !d) return; Sfx.tap(); t.step = d.step; t.okp = Object.assign({}, d.okp); t.c = d.c || 0; trDraw(); };
ACT.trprev = () => { const t = TR; if (!t) return; if (t.step > -1) { t.step--; trDraw(); } };
ACT.trask = () => { const t = TR; if (!t) return; const a = t.s.pages[t.step].ask; Speech.say([{ t: a.en, lang: 'en' }, { t: a.vi, lang: 'vi' }]); if (t.okp[t.step] == null) trHint(6000); };
ACT.trvi = () => { const v = $('#trvi'); if (!v) return; TR.vi = true; v.hidden = false; trThenAsk([{ t: v.textContent, lang: 'vi' }]); };
/* Bé ngắt lời để nghe một từ hay nghe nghĩa: nghe xong thì Bingo hỏi lại việc cần làm */
function trThenAsk(parts) { const t = TR, run = t.run, my = Speech.token + 1; const q = t.s.pages[t.step].ask; if (t.okp[t.step] == null) trHint(12000);
  Speech.say(parts).then(() => trWait(700)).then(() => { if (trLive(t) && t.run === run && Speech.token === my && t.okp[t.step] == null) { Speech.say([{ t: q.en, lang: 'en' }]); trHint(7000); } }); }
ACT.trword = el => { const w = el.textContent.replace(/[^\p{L}'-]/gu, ''); el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 900); trThenAsk([{ t: /^(I|I'm|I've|Bingo|Ben|Anna|Mum|Dad|Grandma)$/.test(w) ? w : w.toLowerCase(), lang: 'en' }]); };
ACT.trrep = () => trSayQ();
ACT.tropt = el => {
  const t = TR, j = t.step - 6, q = t.s.q[j], o = +el.dataset.o; if (t.busy || el.classList.contains('no')) return;
  if (o === q.a) { t.busy = true; if (!t.miss) t.c++; el.classList.add('ok'); Sfx.ok(); const ans = q.o[o][1]; luFb('✓ ' + ans); const run = t.run;
    Speech.say([{ t: ans + '.', lang: 'en' }, { t: 'Well done!', lang: 'en' }]).then(() => trWait(450)).then(() => { if (trLive(t) && t.run === run) { t.step++; trDraw(); trKeep(); } }); }
  else { t.miss++; el.classList.add('no'); Sfx.no(); luFb('Bé nghe lại rồi chọn tiếp nhé.', true); Speech.say([{ t: q.o[o][1] + '?', lang: 'en' }, { t: 'Bé nghe lại rồi chọn tiếp nhé.', lang: 'vi' }, { t: q.en, lang: 'en' }]); }
};
ACT.trseq = el => {
  const t = TR, o = +el.dataset.o; if (t.busy || el.classList.contains('ok')) return;
  if (o === t.seq) { t.seq++; el.classList.add('ok'); el.insertAdjacentHTML('beforeend', `<span class="od">${t.seq}</span>`); const run = t.run, p = t.s.pages[t.s.seq[o]];
    if (t.seq === 3) { t.busy = true; if (!t.sbad) t.c++; Sfx.ok(); } else Sfx.tap();
    const sp = Speech.say([{ t: ['First', 'Next', 'Last'][o] + '.', lang: 'en' }, ...sentences(p.en).map(x => ({ t: x, lang: 'en' }))]);
    if (t.seq === 3) sp.then(() => trWait(500)).then(() => { if (trLive(t) && t.run === run) trFinish(); }); }
  else { t.sbad++; Sfx.no(); luFb('Chưa đến tranh này. Bé nhớ lại xem chuyện gì xảy ra trước nhé.', true); sayVi('Chưa đến tranh này. Bé nhớ lại xem chuyện gì xảy ra trước nhé.'); }
};
function trFinish() {
  const t = TR, c = t.c + Object.values(t.okp).reduce((a, x) => a + x, 0); TR = null; delete prof().trdo;
  finishSession({ it: IDX[t.s.u], subj: 'eng', mode: 'truyen' }, c, TR_Q(t.s) + 1);
}
