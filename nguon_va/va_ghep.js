/* --- 6. Ghép tiếng: mọi cách ghép bé có thể tạo ra đều sạch, đúng chính tả, không có hai đáp án nghe như nhau --- */
const VA_THANH = /[\u0300\u0301\u0303\u0309\u0323]/g;
const vaBoDau = s => s.normalize('NFD').replace(VA_THANH, '').normalize('NFC');
/* Âm đọc giọng Bắc: d, gi, r như nhau; ch, tr như nhau; s, x như nhau; ươu đọc như iêu, ưu như iu */
function vaAm(tu) {
  let s = tu.normalize('NFC').toLowerCase(); const th = (s.normalize('NFD').match(VA_THANH) || [''])[0];
  s = vaBoDau(s).replace(/^ngh/, 'ng').replace(/^gh/, 'g').replace(/^gi(?=[aăâeêoôơuư])/, 'd').replace(/^gi/, 'di').replace(/^r/, 'd').replace(/^qu/, 'cu').replace(/^k(?!h)/, 'c').replace(/^tr/, 'ch').replace(/^s/, 'x')
    .replace(/yê/, 'iê').replace(/ươu$/, 'iêu').replace(/ưu$/, 'iu').replace(/^([^aăâeêoôơuư]*)y$/, '$1i');
  return s + th;
}
const vaCam = tu => VA_CHAN.has(fnv(vaAm(tu), 0x811c9dc5));
/* Âm đầu i ghép với vần r có viết đúng chính tả không (vần đã có sẵn dấu thanh) */
function vaDung(i, r) {
  const v = vaBoDau(r), truoc = /^[ieêy]/.test(v), tron = /^(o[aăe]|u[âêyơ])/.test(v);
  if (i === 'k' || i === 'gh' || i === 'ngh') return truoc && !(v[0] === 'y' && v !== 'y') && !(v === 'y' && i !== 'k');
  if (i === 'c') return !truoc && !tron;
  if (i === 'g' || i === 'ng') return !truoc;
  if (i === 'qu') return /^[aăâeêơ]/.test(v) || /^y/.test(v);
  if (i === 'gi') return !/^[iyê]/.test(v) && !tron;
  if (v[0] === 'y') return v === 'y' && ['h', 'k', 'l', 'm', 't'].includes(i);
  if (/^êng$/.test(v)) return false;
  if (tron && ['b', 'm', 'ph', 'v', 'p'].includes(i)) return false;
  return true;
}
const vaGhepDuoc = (i, r) => vaDung(i, r) && !vaCam(i + r);
/* Chọn 3 âm đầu, 3 vần sao cho cả 9 cách ghép đều dùng được. Trong nhiều cách chọn, lấy cách có nhiều tiếng đã thu nhất */
function vaChonO(lI, lR, ini, rh) {
  const dich = vaAm(ini + rh); let tot = null, diem = -1;
  const kI = lI.filter(x => x !== ini), kR = lR.filter(x => x !== rh), cI = COMMON_INITS.filter(x => x !== ini && !kI.includes(x)), cR = ALL_RHYMES.filter(x => x !== rh && !kR.includes(x));
  for (let lan = 0; lan < 14; lan++) {
    const I = [ini], R = [rh], sI = shuffle(kI).concat(shuffle(cI)), sR = shuffle(kR).concat(shuffle(cR));
    const themI = () => { for (const x of sI) { if (I.includes(x) || I.some(y => vaAm(y + 'a') === vaAm(x + 'a')) || !R.every(r => (r === rh && x === ini) || (vaGhepDuoc(x, r) && vaAm(x + r) !== dich))) continue; I.push(x); return; } };
    const themR = () => { for (const x of sR) { if (R.includes(x) || vaCam(x) || R.some(y => vaAm('b' + y) === vaAm('b' + x)) || !I.every(i => vaGhepDuoc(i, x) && vaAm(i + x) !== dich)) continue; R.push(x); return; } };
    themR(); themI(); themR(); themI();
    let d = (I.length + R.length) * 100; for (const i of I) { if (kI.includes(i)) d += 1; for (const r of R) if (VOX.has[vkey('vi', i + r)]) d += 2; } R.forEach(r => { if (kR.includes(r)) d += 1; });
    if (d > diem) { diem = d; tot = { iO: I, rO: R }; }
  }
  return tot;
}
/* Từ đích dùng được: bản thân tiếng và phần vần đọc riêng đều sạch */
const vaDich = u => ghepTargets(u).filter(w => { const x = splitSyl(w); return x && !vaCam(x[1]); });

runGhep = function (u) {
  const targets = shuffle(vaDich(u)).slice(0, 6), n = targets.length;
  const cfg = { subj: 'tv', it: u, mode: 'ghep' };
  const st = { i: 0, correct: 0, tries: 0, res: [], sel: [null, null], lock: false, wait: 0, fast: 0, t0: 0 };
  const sp = uniq(u.tieng.map(splitSyl).filter(Boolean)), lI = uniq(sp.map(x => x[0])), lR = uniq(sp.map(x => x[1]));
  const emoOf = w => { const t = u.tu.find(x => x.w === w) || u.tu.find(x => x.w.split(' ').includes(w)); return t ? t.e : ''; };
  const oNut = (k, v) => $$(`[data-act="gsel"][data-k="${k}"]`).find(b => b.dataset.v === v);
  CUR = { L: 'vi', cfg };
  const speakT = () => Speech.say([{ t: 'Ghép tiếng:', lang: 'vi' }, { t: st.cur.w, lang: 'vi', rate: 0.75 }]);
  function round() {
    if (st.i >= n) return finishSession(cfg, st.correct, n, { fast: st.fast });
    const w = targets[st.i], [ini, rh] = splitSyl(w), o = vaChonO(lI, lR, ini, rh);
    st.cur = { w: w.normalize('NFC').toLowerCase(), ini, rh, iO: shuffle(o.iO), rO: shuffle(o.rO) };
    st.sel = [null, null]; st.tries = 0; st.lock = false; st.t0 = Date.now(); st.wait = 0;
    draw(); setTimeout(() => { if (CUR && CUR.cfg === cfg) speakT(); }, 250);
  }
  function draw() {
    const c = st.cur, e = emoOf(c.w), hang = (k, xs) => `<div class="gopts"${xs.length === 2 ? ' style="grid-template-columns:repeat(2,minmax(0,1fr))"' : ''}>${xs.map(x => `<button class="opt" data-act="gsel" data-k="${k}" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
    app.innerHTML = playTop(n, st.i, st.res, st.correct) + `<div class="wrap">
      <div class="qcard"><div class="qhead"><button class="parrot emo" data-act="replay" style="border:0" aria-label="Nghe lại">🦜</button><div class="qtext">Bé nghe rồi chọn âm đầu và vần để ghép thành tiếng nhé.</div></div>
      <div class="qtools"><button class="btn soft sm" data-act="replay"><span class="emo">🔊</span> Nghe lại</button></div>
      ${e ? `<div class="qvis"><span class="emo" style="font-size:64px">${e}</span></div>` : ''}
      <div class="slots"><span class="slot" id="s0">?</span><span class="op">+</span><span class="slot" id="s1">?</span><span class="op">=</span><span class="slot res" id="s2">?</span></div></div>
      <div class="feedback" id="fb" role="status"></div>
      <div class="glab">Âm đầu</div>${hang(0, c.iO)}
      <div class="glab">Vần</div>${hang(1, c.rO)}
    </div>`;
  }
  ACT.replay = speakT;
  ACT.gsel = el => {
    if (st.lock || Date.now() < st.wait || Date.now() - st.t0 < WAIT_Q) return;
    const k = +el.dataset.k, v = el.dataset.v, c = st.cur;
    st.sel[k] = v;
    $$(`[data-act="gsel"][data-k="${k}"]`).forEach(b => b.classList.toggle('sel', b === el));
    const s = $('#s' + k); s.textContent = v; s.classList.add('f');
    if (!(st.sel[0] && st.sel[1])) { Speech.say([{ t: k === 0 ? amSay(v) : v, lang: 'vi' }]); return; }
    const made = (st.sel[0] + st.sel[1]).normalize('NFC'), fb = $('#fb');
    if (made === c.w) {
      $('#s2').textContent = made;
      st.lock = true; st.res[st.i] = st.tries === 0; if (st.tries === 0) st.correct++;
      [[0, c.ini], [1, c.rh]].forEach(([kk, r]) => { const b = oNut(kk, r); if (b) { b.classList.remove('sel', 'hintme'); b.classList.add('right'); } });
      Sfx.ok(); const pr = pick(PRAISE.vi); fb.className = 'feedback'; fb.textContent = `${pr} ${made} ⭐`;
      Speech.say([{ t: made, lang: 'vi', rate: 0.75 }, { t: pr, lang: 'vi' }]);
      setTimeout(() => { if (CUR && CUR.cfg === cfg) { st.i++; round(); } }, 1900);
      return;
    }
    const sach = !vaCam(made);   /* chốt chặn cuối: danh sách ô đã lọc nên không bao giờ rơi vào đây */
    st.tries++; Sfx.no(); st.wait = Date.now() + WAIT_BAD + 600; if (Date.now() - st.t0 < 3500) st.fast++;
    fb.className = 'feedback bad'; fb.textContent = (sach ? `Ghép được "${made}". ` : '') + 'Chưa đúng rồi, thử lại nhé.';
    Speech.say((sach ? [{ t: made, lang: 'vi', rate: 0.75 }] : []).concat([{ t: 'Chưa đúng rồi. Nghe lại nhé:', lang: 'vi' }, { t: c.w, lang: 'vi', rate: 0.7 }]));
    [[0, c.ini], [1, c.rh]].forEach(([kk, right]) => {
      if (st.sel[kk] === right) return;
      const b = oNut(kk, st.sel[kk]);
      if (b) { b.classList.remove('sel'); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 1100); }
      st.sel[kk] = null; const s2 = $('#s' + kk); s2.textContent = '?'; s2.classList.remove('f');
      if (st.tries >= 2) { const g = oNut(kk, right); if (g) g.classList.add('hintme'); }
    });
    $('#s2').textContent = '?';
  };
  round();
};
/* Nghe và chọn Tiếng Việt: không để hai lựa chọn nghe như nhau (xinh, sinh) */
const vaNghe = tvNgheMaker;
tvNgheMaker = function (u) {
  const f = vaNghe(u);
  return i => { let q, g = 0; do { q = f(i); } while (new Set(q.opts.map(o => String(o.v).split(' ').map(vaAm).join(' '))).size < q.opts.length && g++ < 25); return q; };
};
