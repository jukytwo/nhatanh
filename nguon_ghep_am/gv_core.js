/* ---------- Ghép âm: màn hình ---------- */
const GV_ST = [
  { k: 'am', ic: '👂', ten: 'Nghe âm', sub: 'Làm quen âm mới rồi nghe và chọn' },
  { k: 'truot', ic: '👆', ten: 'Trượt để ghép', sub: 'Đưa ốc sên qua từng chữ' },
  { k: 'xep', ic: '🧩', ten: 'Xếp chữ', sub: 'Xếp các ô chữ theo tranh' },
  { k: 'chon', ic: '🔎', ten: 'Đọc và chọn', sub: 'Đọc từ rồi chọn cho đúng' },
  { k: 'doi', ic: '✨', ten: 'Đổi một chữ', sub: 'Đổi một chữ thành từ khác' },
  { k: 'truyen', ic: '📖', ten: 'Bé tự đọc truyện', sub: '' }
];
const GVV = {
  chon: 'Bé chọn một chặng để ghép âm nhé.', am: 'Bé chạm vào từng chữ để nghe âm nhé.',
  d: 'Từ này mở đầu bằng âm nào?', c: 'Từ này kết thúc bằng âm nào?', g: 'Trong từ này có âm nào?',
  truot: 'Bé đưa ốc sên đi qua từng chữ để ghép thành từ nhé.', xep: 'Bé nhìn tranh rồi chạm các chữ theo đúng thứ tự nhé.',
  chA: 'Bé nghe rồi chọn từ đúng nhé.', chB: 'Bé đọc từ này rồi chọn tranh đúng nhé.',
  doi: 'Bé chọn chữ mới để thành từ này nhé.', lai: 'Bé nghe lại rồi chọn tiếp nhé.',
  mat: 'Những từ này bé nhìn và nhớ cả từ nhé.', doc: 'Bé thử đọc trước, rồi bấm loa để nghe nhé.'
};
GV_CH.forEach((c, i) => { c.i = i; c.id = 'gv-' + String(i + 1).padStart(2, '0'); IDX[c.id] = { id: c.id, _i: i, _s: 'gv', _w: [0, 0], ten: `Ghép âm chặng ${i + 1}: ${c.am.join(', ')}`, en: c.st.en, vi: c.st.vi, words: [] }; });
GV_ST.forEach(s => { MODE_NAME['gv-' + s.k] = s.ten; });
if (!SUBJ.gv) Object.defineProperty(SUBJ, 'gv', { value: { name: 'English', ic: '🔤' }, enumerable: false });
const GV_ALL = Object.keys(GV_AM).sort((a, b) => b.length - a.length);
function gvSeg(w) { const o = []; let i = 0; w = w.toLowerCase(); while (i < w.length) { const g = GV_ALL.find(x => w.startsWith(x, i)) || w[i]; o.push(g); i += g.length; } return o; }
const GV_VOW = new Set(['a', 'e', 'i', 'o', 'u', 'ai', 'ee', 'oa', 'oo', 'ar', 'or', 'igh', 'ow']);
/* Âm nghe giống hoặc dễ lẫn nhau: không đặt cạnh nhau làm phương án */
const GV_SAME = [['c', 'k', 'ck', 'x', 'qu'], ['s', 'ss', 'x', 'z'], ['f', 'ff', 'th'], ['l', 'll'], ['w', 'qu'], ['g', 'j'], ['ch', 'sh', 'j'], ['s', 'sh'], ['c', 'ch'], ['n', 'ng', 'm'], ['i', 'ee', 'igh', 'y'], ['i', 'e'], ['a', 'ai', 'ar'], ['a', 'e'], ['o', 'oa', 'or', 'oo', 'ow'], ['a', 'u'], ['th', 'd'], ['th', 't'], ['b', 'p'], ['v', 'w'], ['v', 'f'], ['d', 't'], ['c', 'g'], ['k', 'g']];
const gvLike = (a, b) => a === b || GV_SAME.some(g => g.includes(a) && g.includes(b));
/* Tranh dễ lẫn: không cho cùng xuất hiện khi bé phải chọn tranh */
const GV_PIC = [['kid', 'pat', 'sad', 'dig', 'run', 'kick', 'dad', 'sit', 'king', 'clown'], ['sing', 'sit', 'doll', 'swing', 'bench', 'dress'], ['cat', 'nap', 'cot', 'bed'], ['dog', 'pat'], ['moon', 'night', 'sun', 'star', 'light'], ['hat', 'cap', 'wig', 'crown', 'king'], ['rug', 'mat', 'quilt'], ['boat', 'ship'], ['frog', 'toad'], ['rock', 'hill', 'sand'], ['bug', 'ant', 'web', 'moth', 'bee'], ['jam', 'jar', 'tin'], ['pot', 'pan', 'tin'], ['van', 'bus', 'car', 'train'], ['sock', 'boot', 'feet', 'leg'], ['town', 'shop', 'farm'], ['fish', 'shark'], ['wing', 'hen', 'chick', 'duck'], ['six', 'ten'], ['tap', 'rain'], ['bell', 'horn'], ['pin', 'nail'], ['red', 'kiss'], ['log', 'bench', 'tree'], ['box', 'chest'], ['fork', 'spoon'], ['zap', 'zigzag', 'rain'], ['cuff', 'coat']];
const gvClash = (a, b) => a === b || GV_PIC.some(g => g.includes(a) && g.includes(b));
const gvKnown = i => GV_CH.slice(0, i + 1).flatMap(c => c.am);
const gvWords = i => uniq(GV_CH.slice(0, i + 1).flatMap(c => c.tu));
const gvPic = k => { const w = GV_W[k]; if (w && w[1]) return GVA.pic(w[1], w[2]); return GVA.pic(k); };
const gvVi = w => (GV_W[w] || [''])[0];
const gvStars = (c, k) => bestStars(c.id, 'gv-' + k);
const gvDone = c => GV_ST.filter(s => gvStars(c, s.k)).length;
const gvNow = () => { const i = GV_CH.findIndex(c => gvDone(c) < GV_ST.length); return i < 0 ? GV_CH.length - 1 : i; };
const gvTile = (g, m) => `<span class="gv-t${GV_VOW.has(g) ? ' v' : ''}${g.length > 1 ? ' w' : ''}" ${m || ''}>${esc(g)}</span>`;

/* ----- Tiếng: âm rời chỉ phát khi đã có tệp thu. Chưa có thì bỏ qua, không bao giờ đưa cho giọng máy ----- */
const gvHasAm = g => !!VOX.has[vkey('en', GV_AM[g].ipa)];
let gvTok = 0;
function gvFile(k, rate) {
  return new Promise(res => {
    const a = VOX.audio(); let dn = false; const fin = () => { if (dn) return; dn = true; clearTimeout(tm); setTalk(false); res(); }; const tm = setTimeout(fin, 6000);
    a.onended = fin; a.onerror = () => { VOX.has[k] = 0; fin(); };
    a.src = VOX.base + k + '.m4a'; try { a.preservesPitch = true; } catch (e) {} a.playbackRate = rate || 1; setTalk(true);
    const p = a.play(); if (p && p.catch) p.catch(fin);
  });
}
/* list: {am} âm rời, {t, lang, slow} từ hay câu, {ms} nghỉ, {f} gọi hàm. Trả về true nếu đọc hết, false nếu bị ngắt */
async function gvSay(list) {
  const my = ++gvTok; Speech.stop(); let st = Speech.token; const live = () => my === gvTok && Speech.token === st;
  for (const x of list) {
    if (!live()) return false;
    if (x.f) x.f();
    if (x.ms) await trWait(x.ms);
    if (!live()) return false;
    if (x.am) { if (gvHasAm(x.am)) await gvFile(vkey('en', GV_AM[x.am].ipa), 1); }
    else if (x.t) {
      const lang = x.lang || 'en', k = vkey(lang, x.t);
      if (x.slow && VOX.has[k]) await gvFile(k, .6);
      else { const pr = Speech.say([{ t: x.t, lang, rate: x.slow ? .45 : undefined }]); st = Speech.token; await pr; }
    }
  }
  return live();
}
/* Ghép: từng âm (nếu có tệp thu), cả từ đọc chậm, rồi đọc thường. tiles: các ô chữ để làm sáng theo */
function gvBlend(w, tiles, parts) {
  const sg = gvSeg(w), lit = j => tiles && tiles.forEach((e, n) => e.classList.toggle('on', j === 'all' || n === j)), L = [];
  const all = sg.every(gvHasAm) && parts !== false;
  if (all) sg.forEach((g, j) => L.push({ f: () => lit(j), am: g }, { ms: 90 }));
  L.push({ f: () => { if (!tiles) return; tiles.forEach((e, n) => { e.classList.remove('on'); setTimeout(() => e.classList.add('on'), 60 + n * 260); }); }, t: w, slow: 1 }, { ms: 160 }, { f: () => lit('all'), t: w });
  return gvSay(L).then(r => { if (tiles) tiles.forEach(e => e.classList.remove('on')); return r; });
}

/* ----- Trang chọn chặng ----- */
function gvCard() {
  const n = gvNow(), c = GV_CH[n], d = GV_CH.filter(x => gvDone(x) === GV_ST.length).length;
  return `<button class="gv-home" data-act="go" data-to="ghepam"><span class="gv-hp" aria-hidden="true">${gvPic('cat')}<i>${['c', 'a', 't'].map(g => gvTile(g)).join('')}</i></span><span class="t"><small>GHÉP ÂM TIẾNG ANH</small><b>Bé tự đọc được từ mới</b><small>${d === GV_CH.length ? 'Bé đã đi hết 14 chặng' : `Chặng ${n + 1}: ${esc(c.am.join(', '))}`}</small></span></button>`;
}
function renderGhepam() {
  const now = gvNow(); app.className = 's-gv';
  const d = GV_CH.filter(c => gvDone(c) === GV_ST.length).length;
  app.innerHTML = topbar('Ghép âm', `Phonics · đã xong ${d}/${GV_CH.length} chặng`) + `<div class="wrap">
    <button class="mascot" ${sayAttr(GVV.chon)}><span class="parrot sm emo">🦜</span><span class="bubble">Mỗi chặng có mấy âm mới, vài trò chơi và một truyện bé tự đọc.</span></button>
    <div class="gv-map">${GV_CH.map((c, i) => { const n = gvDone(c); return `<button class="gv-ch${i === now ? ' now' : ''}${n === GV_ST.length ? ' ok' : ''}" style="--gc:${c.col}" data-act="go" data-to="ghepam/${i + 1}"><span class="gv-no">${n === GV_ST.length ? '✓' : i + 1}</span><span class="gv-ams" lang="en">${c.am.map(g => gvTile(g)).join('')}</span><b lang="en">${esc(c.st.en)}</b><small>${esc(c.st.vi)}</small><span class="gv-bar" aria-label="Đã xong ${n} trên ${GV_ST.length} phần">${GV_ST.map(s => `<i class="${gvStars(c, s.k) ? 'd' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div>
    ${parentBox([['Vì sao học ghép âm', 'Con đang biết tên chữ cái và âm đầu của từ. Phần này đi tiếp một bước: nhớ âm của từng chữ, nối các âm lại rồi tự đọc được cả từ, không phải đoán theo tranh.'], ['Cách học', 'Mỗi ngày một, hai phần nhỏ là đủ, khoảng 5 phút. Con đọc trôi truyện của chặng này rồi hãy sang chặng sau. Quay lại đọc truyện cũ rất tốt.'], ['Khi đọc mẫu', 'Bố mẹ đọc âm thật gọn, không thêm "ờ" ở sau. Chữ s là hơi xì dài, không phải "sờ" và cũng không phải tên chữ "ét". Trong mỗi chặng có lời chỉ cách đọc từng âm.']]).replace('class="pd"', 'class="pd" style="margin-top:18px"')}
  </div>${footer()}`;
  if (gestured) setTimeout(() => { const r = route(); if (r[0] === 'ghepam' && !r[1]) sayVi(GVV.chon); }, 150);
}
function renderGvStage(i) {
  const c = GV_CH[i], nx = GV_ST.find(s => !gvStars(c, s.k)); app.className = 's-gv';
  app.innerHTML = topbar(`Chặng ${i + 1}`, `Âm mới: ${c.am.join(', ')}`) + `<div class="wrap gv-stage">
    <div class="gv-row" lang="en">${c.am.map(g => `<button class="gv-ab" data-act="gvam" data-g="${g}" aria-label="Nghe âm ${g}">${gvTile(g)}<small>${esc(GV_AM[g].k[0])}</small></button>`).join('')}</div>
    <div class="gv-steps">${GV_ST.map((s, j) => { const st = gvStars(c, s.k); return `<button class="gv-step${s === nx ? ' now' : ''}${st ? ' ok' : ''}" data-act="go" data-to="ghepam/${i + 1}/${s.k}"><span class="emo">${s.ic}</span><span class="t"><b>${s.ten}</b><small>${s.k === 'truyen' ? `<span lang="en">${esc(c.st.en)}</span> · ${esc(c.st.vi)}` : s.sub}</small></span><span class="st">${st ? starTxt(st) : s === nx ? 'Chơi' : ''}</span></button>`; }).join('')}</div>
    <div class="gv-nav">${i ? `<button class="btn white sm" data-act="go" data-to="ghepam/${i}">Chặng ${i}</button>` : ''}${i < GV_CH.length - 1 ? `<button class="btn white sm" data-act="go" data-to="ghepam/${i + 2}">Chặng ${i + 2}</button>` : ''}</div>
    ${parentBox(c.am.map(g => [`Âm ${g} như trong ${GV_AM[g].k[0]}`, GV_AM[g].tip]).concat([['Từ mắt', c.mat.length ? `${c.mat.join(', ')}. Các từ này rất hay gặp nhưng không đọc theo âm đã học, con nhìn và nhớ cả từ.` : 'Chặng này không có từ mắt mới.'], ['Chơi thêm ngoài màn hình', c.st.bm]])).replace('class="pd"', 'class="pd" style="margin-top:16px"')}
  </div>${footer()}`;
  if (gestured) setTimeout(() => { const r = route(); if (r[0] === 'ghepam' && +r[1] === i + 1 && !r[2]) sayVi(GVV.am); }, 150);
}
ACT.gvam = el => { const g = el.dataset.g, a = GV_AM[g]; Sfx.tap(); el.classList.add('on'); gvSay([{ am: g }, { ms: 120 }, { t: a.k[0] }]).then(() => el.classList.remove('on')); };

/* ----- Khung chung của các trò chơi ----- */
let GV = null;
const gvLive = g => GV === g && !!$('.gv-play');
function gvStart(i, k) {
  const c = GV_CH[i]; if (!c) return renderGhepam(); if (!GV_ST.some(s => s.k === k)) return renderGvStage(i);
  GV = { i, c, step: k, k: 0, ok: 0, res: [], miss: 0, run: 0, first: true };
  CUR = { L: 'en', gv: 1 };
  if (k === 'truyen') { GV.pg = -1; GV.c2 = 0; return gvStory(); }
  GV.items = { am: gvItAm, truot: gvItTruot, xep: gvItXep, chon: gvItChon, doi: gvItDoi }[k](c); GV.n = GV.items.length; if (k === 'am') GV.k = -1;
  gvDraw();
}
function gvShell(h, ask) { return playTop(GV.n, Math.max(0, GV.k), GV.res, GV.ok) + `<div class="wrap gv-play" data-step="${GV.step}"><button class="mascot gv-ask" data-act="gvrep"><span class="parrot sm emo">🦜</span><span class="bubble">${esc(ask)}</span></button>${h}<div class="feedback" id="fb" role="status"></div><div id="gvnx"></div></div>`; }
function gvDraw() {
  const g = GV; g.miss = 0; g.lock = false; g.run++; g.x = g.items[g.k] || null; app.className = 's-gv';
  ({ am: gvDrAm, truot: gvDrTruot, xep: gvDrXep, chon: gvDrChon, doi: gvDrDoi })[g.step](); window.scrollTo(0, 0);
  const run = g.run; if (gestured) setTimeout(() => { if (gvLive(g) && g.run === run && !g.busy) g.say && gvSay(g.say(g.first)).then(() => {}); g.first = false; }, 260);
}
ACT.gvrep = () => { const g = GV; if (g && gvLive(g) && g.say && !g.lock) gvSay(g.say(true)); };
/* Xong một lượt: ghi kết quả ngay, đọc lời khen, rồi hiện nút đi tiếp (tự chuyển nếu auto) */
function gvOk(list, auto) {
  const g = GV, run = g.run; if (g.lock) return; g.lock = true; g.res.push(!g.miss); if (!g.miss) g.ok++; Sfx.ok();
  const go = () => { if (gvLive(g) && g.run === run) gvNext(); };
  const nx = $('#gvnx'); if (nx) nx.innerHTML = `<button class="btn block gv-go" data-act="gvnext">Tiếp</button>`;
  const say = Array.isArray(list) ? gvSay(list) : list;
  Promise.resolve(say).then(r => { if (auto && r !== false) return trWait(700).then(go); });
}
function gvBad(el, list) { const g = GV; g.miss++; el.classList.add('no'); Sfx.no(); luFb(GVV.lai, true); gvSay(list); }
function gvNext() { const g = GV; g.k++; if (g.k >= g.n) { gvFin(g.ok, g.n); } else gvDraw(); }
ACT.gvnext = () => { if (GV && gvLive(GV)) { Sfx.tap(); gvNext(); } };
function gvFin(c, n) { const g = GV; GV = null; gvTok++; finishSession({ it: IDX[g.c.id], subj: 'gv', mode: 'gv-' + g.step, gv: g }, c, n); }

/* ----- 1. Nghe và nhận âm ----- */
function gvPool(i) { const m = {}; const add = (g, w, pic, at) => { (m[g] = m[g] || []).push({ g, w, pic, at }); };
  gvWords(i).forEach(w => { const s = gvSeg(w); s.forEach((g, j) => { if (s.indexOf(g) === j) add(g, w, gvPic(w), j === 0 ? 'd' : j === s.length - 1 ? 'c' : 'g'); }); });
  gvKnown(i).forEach(g => { const a = GV_AM[g]; if (!(m[g] || []).some(x => x.w === a.k[0])) add(g, a.k[0], GVA.pic(a.k[1]), a.at); });
  return m; }
function gvItAm(c) {
  const m = gvPool(c.i), kn = gvKnown(c.i), out = [], per = c.am.length >= 6 ? 1 : c.am.length >= 4 ? 2 : c.am.length === 3 ? 2 : 3, used = new Set();
  for (let r = 0; r < per; r++) shuffle(c.am).forEach(g => {
    const cand = shuffle(m[g].filter(x => !used.has(g + x.w))).sort((a, b) => (a.at === 'g') - (b.at === 'g')); const x = cand[0] || pick(m[g]); used.add(g + x.w);
    const sg = gvSeg(x.w), bad = d => gvLike(d, g) || sg.includes(d) || (x.at === 'd' ? x.w.startsWith(d) : x.w.includes(d));
    let ds = shuffle(kn.filter(d => !bad(d) && (GV_VOW.has(d) === GV_VOW.has(g)))); if (ds.length < 2) ds = ds.concat(shuffle(kn.filter(d => !bad(d) && !ds.includes(d))));
    out.push({ g, w: x.w, pic: x.pic, at: x.at, o: shuffle([g, ds[0], ds[1]].filter(Boolean)) });
  });
  return out;
}
function gvDrAm() {
  const g = GV, c = g.c;
  if (g.k < 0) {
    g.say = () => [{ t: GVV.am, lang: 'vi' }]; g.seen = new Set();
    app.innerHTML = gvShell(`<div class="gv-intro${c.am.length > 4 ? ' m' : ''}">${c.am.map(a => { const x = GV_AM[a], w = x.k[0], at = x.at === 'd' ? 0 : x.at === 'c' ? w.length - a.length : w.indexOf(a); return `<button class="gv-ic" data-act="gvintro" data-g="${a}">${gvTile(a)}${GVA.pic(x.k[1])}<b lang="en">${esc(w.slice(0, at))}<u>${esc(a)}</u>${esc(w.slice(at + a.length))}</b></button>`; }).join('')}</div>`, GVV.am);
    $('#gvnx').innerHTML = `<button class="btn block gv-go" data-act="gvnext">Chơi thôi</button>`; return;
  }
  const x = g.x, q = GVV[x.at]; g.say = f => (f ? [{ t: q, lang: 'vi' }] : []).concat([{ t: x.w }]);
  app.innerHTML = gvShell(`<button class="gv-big" data-act="gvrep" aria-label="Nghe lại từ">${x.pic}<span class="emo gv-sp">🔊</span></button><div class="gv-opts" lang="en">${x.o.map(o => `<button class="gv-o" data-act="gvpam" data-g="${o}" aria-label="chữ ${o}">${gvTile(o)}</button>`).join('')}</div>`, q);
}
ACT.gvintro = el => { ACT.gvam(el); GV.seen.add(el.dataset.g); el.classList.add('seen'); };
ACT.gvpam = el => { const g = GV, x = g.x; if (g.lock || el.classList.contains('no')) return;
  if (el.dataset.g === x.g) { el.classList.add('ok'); luFb('✓ ' + x.w); gvOk([{ am: x.g }, { ms: 100 }, { t: x.w }], true); } else gvBad(el, [{ t: x.w, slow: 1 }]); };

/* ----- 2. Trượt ngón tay để ghép ----- */
const gvItTruot = c => { const nw = shuffle(c.tu.filter(w => w.length <= 6)).slice(0, 6); return nw.sort((a, b) => gvSeg(a).length - gvSeg(b).length).map(w => ({ w })); };
function gvDrTruot() {
  const g = GV, w = g.x.w, sg = gvSeg(w); g.at = 0; g.px = 0;
  g.say = f => f ? [{ t: GVV.truot, lang: 'vi' }] : [];
  app.innerHTML = gvShell(`<div class="gv-rev" id="gvrev"><span class="q">?</span></div>
    <div class="gv-slide" id="gvsl" style="--n:${sg.length}"><div class="gv-tr" lang="en">${sg.map(x => gvTile(x)).join('')}</div><div class="gv-road"><i></i><span class="gv-th" id="gvth">${GVA.pic('g_snail')}</span></div></div>
    <button class="btn soft block gv-one" data-act="gvone">Đi tới chữ tiếp theo</button>`, GVV.truot);
  const sl = $('#gvsl'); let dn = false;
  const mv = e => { if (!dn || g.lock || !gvLive(g)) return; const b = sl.getBoundingClientRect(); gvMove(Math.min(e.clientX - b.left, g.px + 46)); e.preventDefault(); };
  sl.addEventListener('pointerdown', e => { dn = true; try { sl.setPointerCapture(e.pointerId); } catch (x) {} mv(e); });
  sl.addEventListener('pointermove', mv); ['pointerup', 'pointercancel'].forEach(n => sl.addEventListener(n, () => { dn = false; }));
}
function gvMove(x) {
  const g = GV, sl = $('#gvsl'), W = sl.clientWidth, ts = $$('.gv-t', sl), sg = gvSeg(g.x.w); x = clamp(x, 0, W); if (x < g.px) return; g.px = x; $('#gvth').style.left = x + 'px'; $('.gv-road i', sl).style.width = x + 'px';
  const b = sl.getBoundingClientRect();
  while (g.at < ts.length) { const r = ts[g.at].getBoundingClientRect(); if (x < W && r.left + r.width / 2 - b.left > x) break; ts[g.at].classList.add('got'); if (gvHasAm(sg[g.at])) gvSay([{ am: sg[g.at] }]); else Sfx.tap(); g.at++; }
  if (g.at >= ts.length && !g.lock) gvJoin();
}
function gvJoin() {
  const g = GV, w = g.x.w, sl = $('#gvsl'), run = g.run, one = $('.gv-one'); $('#gvth').style.left = '100%'; $('.gv-road i', sl).style.width = '100%'; if (one) one.style.visibility = 'hidden';
  const p = trWait(gvSeg(w).every(gvHasAm) ? 420 : 120).then(() => { if (!gvLive(g) || g.run !== run) return false; sl.classList.add('join'); return gvBlend(w, $$('.gv-t', sl), false); });
  trWait(620).then(() => { if (!gvLive(g) || g.run !== run) return; const r = $('#gvrev'); r.innerHTML = gvPic(w); r.classList.add('in'); luFb(gvVi(w)); });
  gvOk(p, false);
}
ACT.gvone = () => { const g = GV; if (!g || g.lock) return; const sl = $('#gvsl'), t = $$('.gv-t', sl)[g.at]; if (!t) return; const b = sl.getBoundingClientRect(), r = t.getBoundingClientRect(); gvMove(Math.max(GV.px, r.left + r.width / 2 - b.left + 2)); };

/* ----- 3. Xếp ô chữ thành từ ----- */
function gvItXep(c) { const kn = gvKnown(c.i); return shuffle(c.tu).slice(0, 6).map(w => { const sg = gvSeg(w), ds = shuffle(kn.filter(d => !sg.some(x => gvLike(x, d)) && !w.includes(d))).slice(0, c.i < 3 ? 1 : 2); return { w, sg, o: shuffle(sg.concat(ds)) }; }); }
function gvDrXep() {
  const g = GV, x = g.x; g.at = 0; g.say = f => (f ? [{ t: GVV.xep, lang: 'vi' }] : []).concat([{ t: x.w }]);
  app.innerHTML = gvShell(`<button class="gv-big" data-act="gvrep" aria-label="Nghe lại từ">${gvPic(x.w)}<span class="emo gv-sp">🔊</span></button><div class="gv-slots" id="gvslots" lang="en" style="--n:${x.sg.length}">${x.sg.map((s, j) => `<span class="gv-sl${s.length > 1 ? ' w' : ''}${j ? '' : ' cur'}"></span>`).join('')}</div><div class="gv-opts tray" lang="en">${x.o.map(o => `<button class="gv-o" data-act="gvput" data-g="${o}" aria-label="chữ ${o}">${gvTile(o)}</button>`).join('')}</div>`, GVV.xep);
}
ACT.gvput = el => {
  const g = GV, x = g.x; if (g.lock || el.classList.contains('used')) return; const sl = $$('.gv-sl')[g.at];
  if (el.dataset.g !== x.sg[g.at]) { g.miss++; Sfx.no(); el.classList.remove('sh'); void el.offsetWidth; el.classList.add('sh'); luFb('Chưa phải chữ này. Bé nghe lại nhé.', true); gvSay([{ t: x.w, slow: 1 }]); if (g.miss > 2) { const h = $$('.gv-o.tray, .tray .gv-o').find(e => !e.classList.contains('used') && e.dataset.g === x.sg[g.at]); if (h) h.classList.add('hint'); } return; }
  el.classList.add('used'); el.classList.remove('hint'); sl.innerHTML = gvTile(x.sg[g.at]); sl.classList.remove('cur'); g.at++; luFb(''); $$('.tray .hint').forEach(e => e.classList.remove('hint'));
  if (g.at < x.sg.length) { $$('.gv-sl')[g.at].classList.add('cur'); if (gvHasAm(el.dataset.g)) gvSay([{ am: el.dataset.g }]); else Sfx.tap(); return; }
  luFb(`${x.w}: ${gvVi(x.w)}`); gvOk(gvBlend(x.w, $$('#gvslots .gv-t')), true);
};

/* ----- 4. Đọc và chọn ----- */
function gvItChon(c) {
  const all = gvWords(c.i), other = uniq(all.concat(GV_CH.slice(0, c.i + 1).flatMap(x => x.doi.flat())));
  const near = w => other.filter(x => x !== w).map(x => [x, strSim(x, w) + Math.random() * .12]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  return shuffle(c.tu).slice(0, 6).map((w, j) => {
    if (j % 2 === 0) return { w, ty: 'A', o: shuffle([w, ...near(w).slice(0, 2)]) };
    const ds = []; for (const x of near(w)) { if (ds.length > 1) break; if (GV_W[x] && GV_W[x][1] && !gvClash(x, w) && !ds.some(y => gvClash(x, y))) ds.push(x); }
    return { w, ty: 'B', o: shuffle([w, ...ds]) };
  });
}
function gvDrChon() {
  const g = GV, x = g.x, A = x.ty === 'A'; g.say = f => A ? [{ t: GVV.chA, lang: 'vi' }].slice(f ? 0 : 1).concat([{ t: x.w }]) : [{ t: GVV.chB, lang: 'vi' }];
  app.innerHTML = gvShell(A ? `<button class="gv-big" data-act="gvrep" aria-label="Nghe lại từ">${gvPic(x.w)}<span class="emo gv-sp">🔊</span></button><div class="gv-words" lang="en">${x.o.map(o => `<button class="gv-wd" data-act="gvpick" data-w="${o}">${esc(o)}</button>`).join('')}</div>`
    : `<div class="gv-read" id="gvrd" lang="en" style="--n:${gvSeg(x.w).length}">${gvSeg(x.w).map(s => gvTile(s)).join('')}</div><button class="btn soft sm gv-help" data-act="gvhelp"><span class="emo">🔊</span> Ghép giúp bé</button><div class="tropts">${x.o.map(o => `<button class="tropt" data-act="gvpick" data-w="${o}" aria-label="${esc(gvVi(o))}">${gvPic(o)}</button>`).join('')}</div>`, A ? GVV.chA : GVV.chB);
}
ACT.gvhelp = () => { const g = GV; if (g.lock) return; g.miss++; gvBlend(g.x.w, $$('#gvrd .gv-t')); };
ACT.gvpick = el => { const g = GV, x = g.x, w = el.dataset.w; if (g.lock || el.classList.contains('no')) return;
  if (w === x.w) { el.classList.add('ok'); luFb(`✓ ${x.w}: ${gvVi(x.w)}`); gvOk(gvBlend(x.w, $$('#gvrd .gv-t'), false), true); }
  else gvBad(el, x.ty === 'A' ? [{ t: w }, { ms: 350 }, { t: x.w, slow: 1 }] : [{ t: w }, { ms: 200 }, { t: GVV.chB, lang: 'vi' }]); };

/* ----- 5. Đổi một chữ thành từ khác ----- */
function gvItDoi(c) { const kn = gvKnown(c.i), out = [];
  c.doi.forEach(ch => ch.slice(1).forEach((w, j) => { const a = gvSeg(ch[j]), b = gvSeg(w), at = b.findIndex((x, n) => x !== a[n]), g = b[at];
    const bad = d => gvLike(d, g) || d === a[at]; let ds = shuffle(kn.filter(d => !bad(d) && GV_VOW.has(d) === GV_VOW.has(g))); if (ds.length < 2) ds = ds.concat(shuffle(kn.filter(d => !bad(d) && !ds.includes(d))));
    out.push({ fr: ch[j], w, at, g, a, b, o: shuffle([g, ds[0], ds[1]]) }); })); return out; }
function gvDrDoi() {
  const g = GV, x = g.x, hp = w => GV_W[w] && GV_W[w][1]; g.say = f => (f ? [{ t: x.fr }, { ms: 200 }, { t: GVV.doi, lang: 'vi' }] : []).concat([{ t: x.w }]);
  app.innerHTML = gvShell(`<div class="gv-ch2"><div class="gv-from"><span lang="en">${x.a.map((s, n) => gvTile(s, n === x.at ? 'data-old="1"' : '')).join('')}</span>${hp(x.fr) ? gvPic(x.fr) : `<em>${esc(gvVi(x.fr))}</em>`}</div>
    <button class="gv-to" data-act="gvrep" aria-label="Nghe lại từ mới"><span lang="en" id="gvto">${x.b.map((s, n) => n === x.at ? '<span class="gv-sl cur"></span>' : gvTile(s)).join('')}</span>${hp(x.w) ? gvPic(x.w) : `<em>${esc(gvVi(x.w))}</em>`}<span class="emo gv-sp">🔊</span></button></div>
    <div class="gv-opts" lang="en">${x.o.map(o => `<button class="gv-o" data-act="gvchg" data-g="${o}" aria-label="chữ ${o}">${gvTile(o)}</button>`).join('')}</div>`, GVV.doi);
}
ACT.gvchg = el => { const g = GV, x = g.x; if (g.lock || el.classList.contains('no')) return;
  if (el.dataset.g === x.g) { el.classList.add('ok'); const s = $('#gvto .gv-sl'); s.outerHTML = gvTile(x.g); luFb(`${x.w}: ${gvVi(x.w)}`); gvOk(gvBlend(x.w, $$('#gvto .gv-t'), false), true); } else gvBad(el, [{ t: x.w, slow: 1 }]); };

/* ----- 6. Truyện bé tự đọc ----- */
const gvMatSet = i => new Set(GV_CH.slice(0, i + 1).flatMap(c => c.mat.map(m => m.toLowerCase())));
const gvMatShow = w => w === 'i' ? 'I' : w;
function gvStoryMat(c) { const M = gvMatSet(c.i), ws = uniq(c.st.p.flatMap(p => p.en.match(/[A-Za-z']+/g) || []).map(w => w.toLowerCase())).filter(w => M.has(w)); const nw = c.mat.map(m => m.toLowerCase()); return ws.sort((a, b) => nw.includes(b) - nw.includes(a)).map(w => ({ w: gvMatShow(w), nw: nw.includes(w) })); }
function gvStory() {
  const g = GV, c = g.c, s = c.st, i = g.pg, np = s.p.length; Speech.stop(); gvTok++; g.run++; g.miss = 0; g.lock = false; app.className = 's-gv';
  const total = 1 + np + s.q.length, dots = i < 0 ? '' : `<div class="tldots">${Array.from({ length: total }, (_, j) => `<i class="${j < i ? 'd' : j === i ? 'c' : ''}"></i>`).join('')}</div>`;
  let h = topbar(s.en, `Chặng ${c.i + 1} · ${s.vi}`) + `<div class="wrap gv-play gv-story" data-step="truyen" style="${trVar(c)}">${dots}`;
  if (i < 0) h += `<div class="trcov"><div class="trbook">${TA.scene(s.p[s.cv])}</div><h2 lang="en">${esc(s.en)}</h2><p>${esc(s.vi)}</p><p class="gv-note">Mọi từ trong truyện đều ghép được bằng các âm bé đã học, thêm vài từ mắt.</p><button class="btn block" data-act="gvpg" data-d="1" style="background:var(--trc);box-shadow:0 5px 0 var(--trd)">Đọc truyện</button></div>`;
  else if (i === 0) { const ms = gvStoryMat(c); h += `<button class="mascot gv-ask" data-act="gvrep"><span class="parrot sm emo">🦜</span><span class="bubble">${GVV.mat}</span></button><div class="gv-mats" lang="en">${ms.map(m => `<button class="gv-mt" data-act="gvmat" data-w="${m.w}">${m.nw ? '<i>mới</i>' : ''}<b>${esc(m.w)}</b><small lang="vi">${esc(GV_MAT[m.w])}</small></button>`).join('')}</div><button class="btn block gv-go" data-act="gvpg" data-d="1">Vào truyện</button>`; g.say = () => [{ t: GVV.mat, lang: 'vi' }].concat(ms.filter(m => m.nw).flatMap(m => [{ t: m.w }, { ms: 250 }])); }
  else if (i <= np) { const p = s.p[i - 1], M = gvMatSet(c.i); let n = 0; const tx = sentences(p.en).map((q, qi) => q.split(' ').map(x => { const w = x.toLowerCase().replace(/[^a-z']/g, ''); return `<button class="gv-w${M.has(w) ? ' mat' : ''}" data-act="gvw" data-w="${w}" data-c="${qi}" data-n="${n++}">${esc(x)}</button>`; }).join(' ')).join(' ');
    h += `<div class="trbook turn">${TA.scene(p)}<span class="trpg">${i}/${np}</span></div><div class="trtext gv-tx" id="gvtx" lang="en">${tx}</div><div class="gv-dec" id="gvdec" lang="en"><small lang="vi">Chạm vào một từ để ghép âm</small></div><p class="trvi" id="gvvi" hidden>${esc(p.vi)}</p>
      <div class="gv-nav3"><button class="btn white" data-act="gvpg" data-d="-1" aria-label="Trang trước">${ICON_BACK}</button><button class="btn white" data-act="gvvi" style="font-size:16px">Việt</button><button class="btn soft" data-act="gvread" aria-label="Nghe cả trang"><span class="emo">🔊</span></button><button class="btn go" data-act="gvpg" data-d="1">Tiếp</button></div>`; g.say = null; }
  else { const q = s.q[i - np - 1], od = g['od' + i] || (g['od' + i] = shuffle([0, 1, 2])); g.q = q; h += `<button class="trq" data-act="gvrep" style="width:100%;border:0"><b lang="en">${esc(q.en)} <span class="emo" style="font-size:22px">🔊</span></b><small>${esc(q.vi)}</small></button><div class="tropts">${od.map(o => `<button class="tropt" data-act="gvqa" data-o="${o}">${gvPic(q.o[o][0])}<span lang="en">${esc(q.o[o][1])}</span></button>`).join('')}</div><div class="feedback" id="fb" role="status"></div>`; g.say = () => [{ t: q.en }, { t: q.vi, lang: 'vi' }]; }
  app.innerHTML = h + '</div>'; window.scrollTo(0, 0); const run = g.run;
  if (gestured) setTimeout(() => { if (!gvLive(g) || g.run !== run) return; if (i < 0) gvSay([{ t: s.en.replace(/[.!?]$/, '') + '.' }]); else if (i === 1) gvSay([{ t: GVV.doc, lang: 'vi' }]); else if (g.say) gvSay(g.say(true)); }, 280);
}
ACT.gvpg = el => { const g = GV; if (!g) return; Sfx.tap(); g.pg += +el.dataset.d; gvStory(); };
ACT.gvmat = el => { el.classList.add('on'); gvSay([{ t: el.dataset.w }]).then(() => el.classList.remove('on')); };
ACT.gvvi = () => { const v = $('#gvvi'); v.hidden = false; gvSay([{ t: v.textContent, lang: 'vi' }]); };
ACT.gvw = el => { const w = el.dataset.w, d = $('#gvdec'); $$('.gv-w.on').forEach(e => e.classList.remove('on')); el.classList.add('on'); const off = () => el.classList.remove('on');
  if (el.classList.contains('mat')) { d.innerHTML = `<span class="gv-mw">${esc(gvMatShow(w))}</span>`; gvSay([{ t: gvMatShow(w) }]).then(off); }
  else { d.innerHTML = gvSeg(w).map(s => gvTile(s)).join(''); gvBlend(gvName(w), $$('.gv-t', d)).then(off); } };
/* Tên riêng đọc đúng như lúc thu */
const gvName = w => /^(sam|dan|tom|ben|nan|pat)$/.test(w) && GV && GV.step === 'truyen' && new RegExp(`\\b${w[0].toUpperCase() + w.slice(1)}\\b`).test(GV.c.st.p.map(p => p.en).join(' ')) ? w[0].toUpperCase() + w.slice(1) : w;
/* Đọc cả trang, chữ sáng theo giọng */
ACT.gvread = () => {
  const g = GV, run = g.run, ch = sentences(g.c.st.p[g.pg - 1].en), sp = $$('#gvtx .gv-w'); gvTok++; let cur = -1, t0 = 0;
  const lit = n => sp.forEach((e, j) => e.classList.toggle('on', j === n)); let tk = 0;
  const tick = () => { if (!gvLive(g) || g.run !== run || cur < 0) return; if (Speech.token !== tk) { lit(-1); return; }
    const ws = sp.filter(e => +e.dataset.c === cur), tot = ws.reduce((a, e) => a + e.textContent.length + 1, 0), a = VOX.el, f = a && !a.paused && a.duration ? a.currentTime / a.duration : (performance.now() - t0) / (tot * 82 / (+S.set.rate || .85));
    let acc = 0, w = ws[ws.length - 1]; for (const e of ws) { acc += e.textContent.length + 1; if (f * tot < acc) { w = e; break; } } lit(w ? +w.dataset.n : -1); requestAnimationFrame(tick); };
  tk = Speech.token + 1; Speech.say(ch.map((c, j) => ({ t: c, lang: 'en', i: j })), { onPart: j => { cur = j; t0 = performance.now(); if (j < 0) lit(-1); else tick(); } }).then(() => { if (Speech.token === tk) lit(-1); });
};
ACT.gvqa = el => { const g = GV, q = g.q, o = +el.dataset.o; if (g.lock || el.classList.contains('no')) return;
  if (o) return gvBad(el, [{ t: q.o[o][1].replace(/[.!?]$/, '') + '?' }, { t: GVV.lai, lang: 'vi' }]);
  g.lock = true; el.classList.add('ok'); Sfx.ok(); if (!g.miss) g.c2++; luFb('✓ ' + q.o[0][1]); const run = g.run;
  gvSay([{ t: q.o[0][1].replace(/[.!?]$/, '') + '.' }, { t: 'Well done!' }, { ms: 500 }]).then(() => { if (!gvLive(g) || g.run !== run) return; const np = g.c.st.p.length; if (g.pg >= np + 2) { gvFin(np + g.c2, np + 2); } else { g.pg++; gvStory(); } }); };

/* ----- Nối vào app: đường dẫn, nút quay lại, màn kết quả, trang chủ, danh sách English ----- */
{
  const r0 = render, b0 = back, f0 = finishSession, h0 = renderHome, l0 = renderList;
  window.removeEventListener('hashchange', r0);
  render = function () {
    const r = route(); GV = null; gvTok++; if (r[0] !== 'ghepam' || !prof()) return r0();
    Speech.stop(); stopConfetti(); CUR = null; TR = null; const ov = $('.overlay'); if (ov) ov.remove();
    const i = +r[1] - 1; try { if (GV_CH[i]) return r[2] ? gvStart(i, r[2]) : renderGvStage(i); return renderGhepam(); } finally { window.scrollTo(0, 0); }
  };
  window.addEventListener('hashchange', render);
  back = function () { const r = route(); if (r[0] !== 'ghepam') return b0(); go(r[2] ? `ghepam/${r[1]}` : r[1] ? 'ghepam' : 'home'); };
  finishSession = function (cfg, c, n, ex) {
    const out = f0(cfg, c, n, ex); if (cfg.subj !== 'gv') return out; const ov = $$('.overlay').pop(), g = cfg.gv; if (!ov) return out;
    const p = $('.result p', ov), j = GV_ST.findIndex(s => s.k === g.step), nx = GV_ST[j + 1], to = nx ? `ghepam/${g.i + 1}/${nx.k}` : g.i + 1 < GV_CH.length ? `ghepam/${g.i + 2}` : 'ghepam';
    if (p) p.textContent = (g.step === 'truyen' ? `Bé đọc hết truyện và trả lời đúng ngay ${g.c2}/2 câu hỏi.` : g.step === 'truot' ? `Bé ghép được ${c}/${n} từ.` : `Bé làm đúng ngay ${c}/${n} câu.`) + ` Bé có tất cả ${prof().stars} ngôi sao.`;
    const row = $('.row', ov); row.insertAdjacentHTML('afterbegin', `<button class="btn block" data-act="go" data-to="${to}">${nx ? 'Tiếp: ' + nx.ten : g.i + 1 < GV_CH.length ? 'Sang chặng ' + (g.i + 2) : 'Xem các chặng'}</button>`);
    const a = $('[data-act="again"]', row), b = $('[data-act="back"]', row), hm = $('[data-act="home"]', row); if (a) a.className = 'btn soft block'; if (b) b.textContent = 'Về chặng ' + (g.i + 1); if (hm) hm.remove(); return out;
  };
  renderHome = function () { const o = h0.apply(this, arguments), t = $('.trhome'), m = t || $('.mis'); if (m && !$('.gv-home')) m.insertAdjacentHTML('afterend', gvCard()); return o; };
  renderList = function (s) { const o = l0.apply(this, arguments); if (s === 'eng') { const e = $('.egrid'); if (e && !$('.gv-home')) e.insertAdjacentHTML('beforebegin', gvCard()); } return o; };
}
