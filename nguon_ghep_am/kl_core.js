/* ---------- Kể lại truyện: bé nhìn tranh và kể bằng tiếng Anh. Bản ghi âm chỉ nằm trong IndexedDB của máy, không vào phần tiến độ đồng bộ ---------- */
MODE_NAME.kelai = 'Kể lại truyện';
const KLV = {
  bia: 'Bé kể lại truyện này bằng tiếng Anh cho cả nhà nghe nhé.', ke: 'Bé nhìn tranh và kể nhé.', gy: 'Bé chạm vào từ để nghe.', dang: 'Bingo đang nghe bé kể', bam: 'Bấm micro rồi kể nhé',
  nho: 'Bingo chưa nghe rõ. Bé bấm micro và nói to hơn nhé.', chon: 'Bé vừa nói được từ nào? Chạm vào từ đó nhé.', them: 'Bé kể theo cách của bé cũng rất hay. Mình xem thêm gợi ý nhé.', hong: 'Máy này chưa dùng được micro. Bé kể cùng bố mẹ nhé.',
  het: 'Bé kể xong cả truyện rồi! Cả nhà cùng nghe nhé.'
};
const KLP = ['Great!', 'Well done!', 'Yes!'];
/* Kho bản ghi trong máy */
const KLDB = {
  mem: {}, db: null,
  open() { if (this.db) return this.db; return this.db = new Promise((res, rej) => { try { const q = indexedDB.open('bingoKeLai', 1); q.onupgradeneeded = () => q.result.createObjectStore('r'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); q.onblocked = () => rej(0); } catch (e) { rej(e); } }); },
  async tx(m, f) { const d = await this.open(); return new Promise((res, rej) => { const t = d.transaction('r', m), q = f(t.objectStore('r')); t.oncomplete = () => res(q && q.result); t.onerror = t.onabort = () => rej(t.error); }); },
  key: (u, i) => `${S.cur}|${u}|${i}`,
  async put(u, i, blob) { const k = this.key(u, i); this.mem[k] = blob; try { const buf = await blob.arrayBuffer(); await this.tx('readwrite', s => s.put({ type: blob.type, buf, t: Date.now() }, k)); return true; } catch (e) { return false; } },
  async get(u, i) { const k = this.key(u, i); if (this.mem[k]) return this.mem[k]; try { const r = await this.tx('readonly', s => s.get(k)); return r && r.buf ? new Blob([r.buf], { type: r.type }) : null; } catch (e) { return null; } },
  async all(u) { return Promise.all([0, 1, 2, 3, 4, 5].map(i => this.get(u, i))); },
  async del(u) { for (let i = 0; i < 6; i++) { const k = this.key(u, i); delete this.mem[k]; try { await this.tx('readwrite', s => s.delete(k)); } catch (e) {} } }
};
/* Ghi âm: một lượt tối đa 25 giây. Đo độ to để vẽ thanh sóng; chỉ nhắc bé nói lại khi đo được mà im hẳn, máy không đo được thì vẫn giữ bản ghi */
const KLR = {
  bad: false, cur: null,
  can() { try { return !this.bad && !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); } catch (e) { return false; } },
  type() { return ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) || ''; },
  async start(onLv) {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }); const c = { st, ch: [], on: 0, t0: Date.now() };
    const ty = this.type(); c.r = new MediaRecorder(st, ty ? { mimeType: ty } : undefined); c.r.ondataavailable = e => { if (e.data && e.data.size) c.ch.push(e.data); };
    c.p = new Promise(res => { c.r.onstop = () => { clearInterval(c.iv); clearTimeout(c.tm); st.getTracks().forEach(t => t.stop()); try { if (c.ax) c.ax.close(); } catch (e) {} res(c); }; });
    try { const X = window.AudioContext || window.webkitAudioContext; c.ax = new X(); const an = c.ax.createAnalyser(); an.fftSize = 512; c.ax.createMediaStreamSource(st).connect(an); const b = new Uint8Array(an.fftSize); if (c.ax.state === 'suspended') c.ax.resume().catch(() => {});
      c.iv = setInterval(() => { an.getByteTimeDomainData(b); let s = 0; for (const v of b) s += (v - 128) * (v - 128); const lv = Math.sqrt(s / b.length) / 128; if (c.ax.state === 'running' && lv > 0) c.me = true; if (lv > .015) c.on += 80; if (onLv) onLv(Math.min(1, lv * 6)); }, 80); } catch (e) {}
    c.r.start(); this.cur = c; return c;
  },
  async stop(drop) { const c = this.cur; this.cur = null; if (!c) return null; try { if (c.r.state !== 'inactive') c.r.stop(); else return null; } catch (e) { return null; } await c.p; if (drop) return null; const blob = new Blob(c.ch, { type: c.r.mimeType || (c.ch[0] && c.ch[0].type) || 'audio/webm' }); return { blob, ms: Date.now() - c.t0, voiced: c.me ? c.on : null }; }
};
const KLA = { a: null, url: null,
  stop() { try { if (this.a) { this.a.onended = this.a.onerror = null; this.a.pause(); } } catch (e) {} if (this.fin) { const f = this.fin; this.fin = null; f(false); } if (this.url) { URL.revokeObjectURL(this.url); this.url = null; } },
  play(blob) { this.stop(); const a = this.a || (this.a = new Audio()); return new Promise(res => { this.fin = res; const done = v => { if (this.fin === res) { this.fin = null; res(v); } }; this.url = URL.createObjectURL(blob); a.onended = () => done(true); a.onerror = () => done(false); a.src = this.url; const p = a.play(); if (p && p.catch) p.catch(() => done(false)); }); }
};
let KL = null;
const klLive = t => KL === t && !!$('.kl-play');
function klQuiet() { KLA.stop(); NOI.stop(); const c = KLR.cur; if (c) KLR.stop(true); if (KL) KL.on = false; }
function klStart(k) { const s = TR_ST[k]; if (!s || !KL_D[s.u]) return renderTruyen(); KL = { k, s, d: KL_D[s.u], step: -1, told: {}, lit: {}, lv: {}, run: 0 }; CUR = { L: 'en', kl: 1 }; klDraw(); }
function klDraw() {
  const t = KL, s = t.s, i = t.step; klQuiet(); Speech.stop(); t.run++; app.className = 's-eng';
  let h = topbar('Kể lại truyện', `${s.en} · ${s.vi}`) + `<div class="wrap trplay kl-play" style="${trVar(s)}">`;
  if (i >= 0 && i < 6) h += `<div class="tldots">${s.pages.map((_, j) => `<i class="${j < i ? 'd' : j === i ? 'c' : ''}"></i>`).join('')}</div>`;
  h += i < 0 ? klCover(t) : i < 6 ? klPage(t, i) : klEnd(t); app.innerHTML = h + '</div>'; window.scrollTo(0, 0);
  if (i < 0 || i > 5) klHasRec(t); else klBox();
  const run = t.run; if (gestured) setTimeout(() => { if (!klLive(t) || t.run !== run || t.on) return; Speech.say(i < 0 ? [{ t: KLV.bia, lang: 'vi' }] : i < 6 ? (i ? [{ t: 'What can you see?', lang: 'en' }] : [{ t: 'What can you see?', lang: 'en' }, { t: KLV.ke, lang: 'vi' }]) : [{ t: KLV.het, lang: 'vi' }]); }, 280);
}
function klCover(t) {
  const L = LU(), m = [];
  if (KLR.can()) m.push(['rec', '🎙️', 'Ghi âm để nghe lại', 'Bản ghi chỉ nằm trong máy này']);
  if (NOI.auto(L, true)) m.push(['nghe', '🦜', 'Bingo nghe và khen', 'Cần mạng, trình duyệt nhận giọng bé']);
  m.push(['bm', '👨‍👩‍👦', 'Kể cùng bố mẹ', 'Không cần micro']);
  return `<div class="trcov"><div class="trbook">${TA.scene(t.s.pages[t.s.cv])}</div><h2 lang="en">Tell the story</h2><p>${KLV.bia}</p><div id="klold"></div>
    <div class="kl-modes">${m.map((x, j) => `<button class="gv-step${j ? '' : ' now'}" data-act="klgo" data-m="${x[0]}"><span class="emo">${x[1]}</span><span class="t"><b>${x[2]}</b><small>${x[3]}</small></span></button>`).join('')}</div></div>
    ${parentBox([['Khi con kể', 'Con nói được một từ cũng là kể rồi. Bố mẹ gật đầu, nhắc lại cả câu cho con nghe, đừng dừng lại để sửa từng chỗ.'], ['Ba mức gợi ý', 'Bấm Gợi ý lần đầu hiện từ khoá, lần hai hiện đầu câu, lần ba hiện cả câu. Để con thử trước rồi hãy bấm.'], ['Bản ghi âm', 'Giọng của con được lưu ngay trong trình duyệt trên máy này, app không gửi đi đâu. Bố mẹ xoá được bất cứ lúc nào ở trang này. Riêng cách Bingo nghe và khen dùng bộ nhận giọng của trình duyệt: hãng trình duyệt có thể xử lý tiếng nói trên máy chủ của họ, app chỉ nhận lại chữ và không giữ bản ghi.']]).replace('class="pd"', 'class="pd" style="margin-top:18px"')}`;
}
async function klHasRec(t) {
  const run = t.run, a = await KLDB.all(t.s.u); if (!klLive(t) || t.run !== run) return; t.recs = a; const n = a.filter(Boolean).length, o = $('#klold');
  if (o && n) o.innerHTML = `<div class="kl-old"><b>Bé đã ghi ${n}/6 tranh</b><div class="row"><button class="btn sm" data-act="klshow"><span class="emo">▶️</span> Nghe lại</button><button class="btn white sm" data-act="kldel">Xoá bản ghi</button></div></div>`;
  $$('.kl-th').forEach((e, j) => e.classList.toggle('rec', !!a[j]));
  const b = $('#klall'); if (b && n) b.lastChild.textContent = ' Nghe truyện của bé';
}
function klPage(t, i) {
  const p = t.s.pages[i];
  return `<div class="trbook turn">${TA.scene(p)}<span class="trpg">${i + 1}/6</span></div>
    <div class="kl-hint" id="klh"></div><div id="klbox"></div><div class="feedback" id="fb" role="status"></div>
    <div class="kl-nav"><button class="btn white" data-act="klprev" aria-label="Tranh trước">${ICON_BACK}</button><button class="btn soft" data-act="klhint" id="klhb"><span class="emo">💡</span> Gợi ý</button><button class="btn go" data-act="klnext" id="klgo">Tiếp</button></div>`;
}
const klWords = t => t.d[t.step].w;
function klBox() {
  const t = KL, i = t.step, lv = t.lv[i] || 0, d = t.d[i], lit = t.lit[i] || (t.lit[i] = new Set()), rec = t.has && t.has[i], H = $('#klh'), B = $('#klbox'); if (!H || !B) return;
  const chip = w => `<button class="kl-w${lit.has(w) ? ' on' : ''}" data-act="klw" data-w="${esc(w)}">${lit.has(w) ? '<i class="emo">⭐</i>' : ''}${esc(w)}</button>`, ask = t.told[i] && t.mode !== 'nghe';
  H.innerHTML = (lv > 0 || t.told[i] ? `<div class="kl-ws" lang="en">${d.w.map(chip).join('')}</div>` : '') + (lv > 1 ? `<button class="kl-s" lang="en" data-act="kls">${lv > 2 ? esc(t.s.pages[i].en) : esc(d.s) + ' …'} <span class="emo">🔊</span></button>` : '') + (lv > 2 ? `<p class="kl-vi">${esc(t.s.pages[i].vi)}</p>` : '') + (ask ? `<p class="kl-vi">${KLV.chon}</p>` : !lv && !t.told[i] ? `<p class="kl-vi big"><span lang="en">What can you see?</span><br>${KLV.ke}</p>` : '');
  const hb = $('#klhb'); if (hb) { hb.disabled = lv > 2; hb.lastChild.textContent = lv ? ` Gợi ý ${Math.min(lv + 1, 3)}` : ' Gợi ý'; }
  if (t.mode === 'bm') B.innerHTML = t.told[i] ? '' : `<button class="btn block kl-told" data-act="kltold"><span class="emo">👏</span> Bé kể xong tranh này</button>`;
  else B.innerHTML = `<div class="nomic kl-mic"><button class="mic${t.on ? ' on' : ''}" data-act="klmic" aria-label="${t.on ? 'Dừng' : 'Bấm rồi kể'}"><span class="emo">${t.on ? '⏹️' : '🎤'}</span></button><div class="kl-lv"><i id="kllv"></i></div><div class="nost">${t.on ? KLV.dang : t.told[i] ? 'Bấm để kể lại lần nữa' : KLV.bam}</div>${rec && !t.on ? `<button class="btn soft sm" data-act="klplay"><span class="emo">▶️</span> Nghe bé kể</button>` : ''}</div>`;
  const g = $('#klgo'); if (g) g.classList.toggle('ready', !!t.told[i]);
}
/* Khen: nêu đúng những từ bé nói được. Không có tiếng báo sai, không trừ sao */
function klPraise(words, extra) {
  const t = KL, i = t.step; t.told[i] = true; words.forEach(w => t.lit[i].add(w)); klBox(); Sfx.ok(); const pr = pick(KLP);
  luFb(words.length ? `${pr} Bé nói được: ${words.join(', ')}` : pr + ' ⭐'); Speech.say([{ t: pr, lang: 'en' }].concat(words.slice(0, 4).map(w => ({ t: w, lang: 'en' })), extra || []));
}
ACT.klgo = el => { const t = KL; Sfx.tap(); t.mode = el.dataset.m; t.step = 0; klDraw(); if (t.mode === 'rec') KLDB.all(t.s.u).then(a => { if (KL !== t) return; t.has = Object.assign(a.map(Boolean), t.has || {}); if (!t.on && t.step > -1 && t.step < 6) klBox(); }); };
ACT.klprev = () => { const t = KL; if (!t) return; t.step--; klDraw(); };
ACT.klnext = () => { const t = KL; if (!t) return; Sfx.tap(); if (KLR.cur) { klMicStop(t).then(() => { if (KL === t) { t.step++; klDraw(); } }); return; } t.step++; klDraw(); };
ACT.klhint = () => { const t = KL, i = t.step; t.lv[i] = Math.min(3, (t.lv[i] || 0) + 1); klBox(); if (t.on) return; const d = t.d[i]; Speech.say(t.lv[i] === 1 ? d.w.map(w => ({ t: w, lang: 'en' })) : t.lv[i] === 2 ? [{ t: d.s, lang: 'en' }] : sentences(t.s.pages[i].en).map(x => ({ t: x, lang: 'en' }))); };
ACT.kls = () => { const t = KL, i = t.step; if (t.on) return; Speech.say(t.lv[i] > 2 ? sentences(t.s.pages[i].en).map(x => ({ t: x, lang: 'en' })) : [{ t: t.d[i].s, lang: 'en' }]); };
ACT.klw = el => { const t = KL, i = t.step, w = el.dataset.w; if (t.on) return; if (t.told[i] && t.mode !== 'nghe') { t.lit[i].add(w); klBox(); Sfx.tap(); } Speech.say([{ t: w, lang: 'en' }]); };
ACT.kltold = () => klPraise([]);
ACT.klmic = () => { const t = KL; if (!t || t.wait) return; if (t.on) return t.mode === 'nghe' ? klSrStop() : klMicStop(t); t.mode === 'nghe' ? klSr(t) : klMic(t); };
ACT.klplay = async () => { const t = KL, i = t.step; Speech.stop(); const b = await KLDB.get(t.s.u, i); if (KL === t && b) KLA.play(b); };
async function klMic(t) {
  Speech.stop(); KLA.stop(); const run = t.run; t.wait = true; let c = null;
  try { c = await KLR.start(v => { const e = $('#kllv'); if (e) e.style.width = v * 100 + '%'; }); } catch (e) { KLR.bad = true; }
  t.wait = false; if (!klLive(t) || t.run !== run) { KLR.stop(true); return; }
  if (!c) { t.mode = 'bm'; klBox(); luFb(KLV.hong, true); Speech.say([{ t: KLV.hong, lang: 'vi' }]); return; }
  t.on = true; luFb(''); klBox(); c.tm = setTimeout(() => { if (KLR.cur === c) klMicStop(t); }, 25000);
}
async function klMicStop(t) {
  const i = t.step, run = t.run, r = await KLR.stop(); t.on = false; if (!r || !r.blob.size) { if (klLive(t) && t.run === run) klBox(); return; }
  if (r.ms < 500 || r.voiced === 0) { if (klLive(t) && t.run === run) { klBox(); luFb(KLV.nho); Speech.say([{ t: KLV.nho, lang: 'vi' }]); } return; }
  const sv = KLDB.put(t.s.u, i, r.blob); (t.has = t.has || {})[i] = true; if (klLive(t) && t.run === run) klPraise([], [{ t: KLV.chon, lang: 'vi' }]); else t.told[i] = true; await sv;
}
/* Nhận giọng: tìm các từ khoá bé đã nói */
function klMatch(ws, alts) { const H = uniq((alts || []).flatMap(noToks)); return ws.filter(w => { const T = noToks(w); return T.length && T.every(x => H.some(h => strSim(x, h) >= (x.length < 4 ? .99 : .7) || h === x + 's' || x === h + 's')); }); }
function klSrStop() { try { if (NOI.rec) NOI.rec.stop(); } catch (e) {} }
function klSr(t) {
  Speech.stop(); NOI.stop(); const run = t.run; let r; try { r = new SRC(); } catch (e) { return klSrBad(t); }
  NOI.rec = r; t.on = true; let got = [], err = ''; r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false; const tm = setTimeout(() => { try { r.stop(); } catch (e) {} }, 12000);
  r.onresult = e => { for (let a = 0; a < e.results.length; a++) for (let b = 0; b < e.results[a].length; b++) got.push(e.results[a][b].transcript); };
  r.onerror = e => { err = (e && e.error) || 'x'; };
  r.onend = () => { clearTimeout(tm); if (NOI.rec === r) NOI.rec = null; t.on = false; if (!klLive(t) || t.run !== run) return; got = uniq(got.filter(Boolean));
    if (got.length) { const w = klMatch(klWords(t), got); if (!w.length) t.lv[t.step] = Math.min(3, (t.lv[t.step] || 0) + 1); klPraise(w, w.length ? [] : [{ t: KLV.them, lang: 'vi' }]); if (!w.length) luFb(KLV.them); return; }
    klBox(); if (/network|not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(err)) return klSrBad(t); luFb(KLV.nho); Speech.say([{ t: KLV.nho, lang: 'vi' }]); };
  try { r.start(); luFb(''); klBox(); } catch (e) { clearTimeout(tm); t.on = false; NOI.rec = null; klSrBad(t); }
}
/* Không nhận được giọng: chuyển sang ghi âm, không ghi âm được nữa thì kể cùng bố mẹ */
function klSrBad(t) { NOI.bad = true; t.on = false; if (KLR.can()) { t.mode = 'rec'; klBox(); luFb(NOV.fall + ' Mình ghi âm nhé.'); Speech.say([{ t: NOV.fall, lang: 'vi' }]); } else { t.mode = 'bm'; klBox(); luFb(KLV.hong); Speech.say([{ t: KLV.hong, lang: 'vi' }]); } }
function klEnd(t) {
  return `<div class="trcov"><h2 lang="en">My story</h2><p>${KLV.het}</p><div class="trbook" id="klbig">${TA.scene(t.s.pages[0])}<span class="trpg" id="klpg">1/6</span></div><div class="kl-ths">${t.s.pages.map((p, j) => `<button class="kl-th" data-act="klone" data-i="${j}" aria-label="Tranh ${j + 1}">${TA.scene(p)}</button>`).join('')}</div>
    <button class="btn block" id="klall" data-act="klall" style="background:var(--trc);box-shadow:0 5px 0 var(--trd)"><span class="emo">▶️</span> Nghe cả truyện</button><div class="row mt"><button class="btn soft" data-act="klredo"><span class="emo">🔁</span> Kể lại từ đầu</button><button class="btn" data-act="klfin">Xong</button></div></div>`;
}
/* Phát lại: tranh nào bé có ghi thì phát giọng bé, tranh nào chưa có thì Bingo đọc câu của truyện */
async function klPlayAll(t, from, to) {
  klQuiet(); Speech.stop(); const my = t.pl = (t.pl || 0) + 1, run = t.run, live = () => klLive(t) && t.run === run && t.pl === my, a = t.recs || await KLDB.all(t.s.u), any = a.some(Boolean);
  for (let i = from; i < to; i++) {
    if (!live()) return; const b = $('#klbig'); if (b) b.innerHTML = TA.scene(t.s.pages[i], true) + `<span class="trpg">${i + 1}/6</span>`; $$('.kl-th').forEach((e, j) => e.classList.toggle('cur', j === i));
    if (a[i]) await KLA.play(a[i]); else await Speech.say(sentences(t.s.pages[i].en).map(x => ({ t: x, lang: 'en' }))); if (!live()) return; await trWait(any ? 350 : 500);
  }
  if (live()) { $$('.kl-th').forEach(e => e.classList.remove('cur')); if (to - from > 1) { confetti(); Sfx.clap(16); } }
}
ACT.klall = () => klPlayAll(KL, 0, 6);
ACT.klone = el => klPlayAll(KL, +el.dataset.i, +el.dataset.i + 1);
ACT.klshow = () => { KL.step = 6; KL.look = true; klDraw(); };
ACT.klredo = () => { const t = KL; t.told = {}; t.lit = {}; t.lv = {}; t.look = false; t.step = -1; klDraw(); };
ACT.kldel = el => { if (el.dataset.ok !== '1') { el.dataset.ok = '1'; el.textContent = 'Chạm lần nữa để xoá'; return; } const t = KL; KLDB.del(t.s.u).then(() => { if (KL === t) { t.recs = null; t.has = {}; const o = $('#klold'); if (o) o.innerHTML = '<p class="small">Đã xoá bản ghi của truyện này.</p>'; } }); };
/* Sao theo số tranh bé đã kể: kể một tranh cũng có sao, đủ sáu tranh thì ba sao */
ACT.klfin = () => { const t = KL, n = Object.values(t.told).filter(Boolean).length; klQuiet(); Speech.stop(); if (!n) return go('truyen/' + t.k); KL = null; finishSession({ it: IDX[t.s.u], subj: 'eng', mode: 'kelai', kl: { k: t.k, n } }, n >= 6 ? 6 : n >= 4 ? 5 : 3, 6); const g = prof().log[0]; if (g && g.m === 'kelai') { g.c = n; save(); } };
document.addEventListener('visibilitychange', () => { if (document.hidden && KL) { const on = KL.on; klQuiet(); if (on && klLive(KL) && KL.step < 6) klBox(); } });
{
  const r0 = render, b0 = back, f0 = finishSession, c0 = trCover;
  window.removeEventListener('hashchange', r0);
  render = function () {
    klQuiet(); KL = null; const r = route(); if (r[0] !== 'kelai' || !prof()) return r0();
    Speech.stop(); stopConfetti(); CUR = null; TR = null; const ov = $('.overlay'); if (ov) ov.remove(); try { return klStart(+r[1]); } finally { window.scrollTo(0, 0); }
  };
  window.addEventListener('hashchange', render);
  back = function () { const r = route(); if (r[0] !== 'kelai') return b0(); if (KL && KL.step > -1) { KL.step = -1; return klDraw(); } go('truyen/' + r[1]); };
  const btn = (k, st) => `<button class="btn soft block kl-btn" data-act="go" data-to="kelai/${k}"><span class="emo">🎙️</span> Kể lại truyện${st ? ' ' + starTxt(st) : ''}</button>`;
  trCover = function (s, k) { const h = c0(s, k), b = btn(k, bestStars(s.u, 'kelai')), a = h.indexOf('</button></div>'); return a < 0 ? h + b : h.slice(0, a + 9) + b + h.slice(a + 9); };
  finishSession = function (cfg, c, n, ex) {
    const out = f0(cfg, c, n, ex), ov = $$('.overlay').pop(); if (!ov) return out; const row = $('.row', ov), p = $('.result p', ov);
    if (cfg.mode === 'truyen' && cfg.subj === 'eng') { const k = TR_ST.findIndex(s => s.u === cfg.it.id); if (k >= 0 && row) row.insertAdjacentHTML('afterbegin', btn(k)); }
    if (cfg.mode === 'kelai') { if (p) p.textContent = `Bé kể được ${cfg.kl.n}/6 tranh bằng tiếng Anh. Bé có tất cả ${prof().stars} ngôi sao.`; const a = $('[data-act="again"]', row), b = $('[data-act="back"]', row); if (a) a.innerHTML = '<span class="emo">🎙️</span> Kể lần nữa'; if (b) { b.textContent = 'Về truyện'; b.dataset.act = 'go'; b.dataset.to = 'truyen/' + cfg.kl.k; } }
    return out;
  };
}
