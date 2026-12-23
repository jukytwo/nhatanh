/* ===== OT · Ôn từ tiếng Anh: sổ từ xuyên các phần, lịch ôn cách quãng 1, 3, 7, 14, 30 ngày =====
   Khác bộ ôn của Luyện mỗi ngày (L.it chỉ giữ câu bé làm sai trong lượt luyện): sổ này gom TỪ của mọi phần tiếng Anh.
   p.ot = { w: { từ: { h: mức 0-5, due: số ngày, ok, no, t: mốc ms } }, d: ngày ôn gần nhất, n: số thẻ đã ôn trong ngày d } */
const OT_INT = [1, 3, 7, 14, 30], OT_MAX = 6, OT_SO = 420;

/* Câu ngắn cho danh từ: viết sẵn từng câu để đúng a/an, số ít, số nhiều, từ không đếm được. Không ghép máy. */
const OT_CAU = {};
(() => {
  const them = (dau, ds) => ds.split(',').forEach(x => { x = x.trim(); OT_CAU[x.replace(/^(an?|some|the) /, '').toLowerCase()] = `${dau} ${x}.`; });
  them("I've got", 'a book, a pen, a pencil, a crayon, a ruler, some paper, a teddy, a ball, a doll, a kite, a robot, a balloon, a bike, a cat, a dog, a nose, a mouth, an apple, a banana, some rice, some bread, an egg, some milk, some juice, some water, an ice cream, a hat, a baseball cap, a jacket, a watch, a torch, a drum, a camera, a bell, a guitar, a paintbrush, a scarf, some scissors, a helmet, some vegetables, some soap, a flag');
  them('I can see', 'a computer, a clock, a boy, a girl, a baby, a car, a train, a plane, a boat, a bird, a fish, a duck, a chicken, a cow, a monkey, an elephant, a tiger, a giraffe, a snake, a watermelon, a door, a window, a sofa, a mirror, a TV, a flower, the sun, the sea, the rain, the Moon, a bear, a piano, a rabbit, a tortoise, a star, a butterfly, a rock, a shop, a swing, a bee, a clown, a jet, some sand, a tap');
  them('This is', 'a school, a teacher, a bag, a chair, a face, an eye, an ear, an arm, a hand, a leg, a foot, a head, a mango, a cake, a T-shirt, a dress, a shoe, a sock, a house, a garden, a kitchen, a bed, a bath, a phone, a leaf, a tongue, a light, a city, a map, a keyboard, a mouse, a printer, a violin, a trumpet, a palette, a traffic light, a feather, a circle, a square, a triangle, a pan, a shell, a brush, a crown, a log, the Earth');
  them('These are', 'jeans, shorts, glasses, boots, teeth, headphones');
})();

/* Từ English không có hình rõ nghĩa: không hỏi dạng chọn hình */
const OT_MO = new Set(['hello', 'hi', 'friend', 'name', 'thank you', 'yes', 'no', 'family', 'photo', 'love', 'body', 'kitchen']);
/* Từ các môn Cambridge có hình rõ nghĩa; các từ còn lại (không có ở đây) không hỏi chọn hình */
const OT_RO = new Set('leaf,tongue,teeth,vegetables,sleep,sun,torch,light,drum,earth,sea,moon,rain,city,map,keyboard,mouse,printer,headphones,camera,left,right,bell,bear,piano,rabbit,tortoise,guitar,violin,trumpet,dance,clap,walk,run,stop,paintbrush,palette,star,butterfly,scarf,scissors,feather,circle,square,triangle,helmet,traffic light,angry,surprised'.split(','));
/* Từ của Ghép âm có tranh vẽ rõ; bỏ những từ hiếm hoặc tranh khó đoán */
const OT_GV = new Set('tap,pan,tin,ant,pig,sand,pot,cot,mop,net,nut,cup,rat,hen,bus,bug,log,fan,frog,flag,jam,jet,van,wig,box,fox,yak,quilt,rock,ship,shell,shop,chick,chips,brush,chest,ring,king,swing,moth,string,snail,bee,tree,sheep,goat,soap,toad,spoon,shark,farm,fork,corn,owl,crown,clown,town'.split(','));
/* Số nhiều của từ đã có số ít trong sổ, hoặc trùng nghĩa: gộp về một mục */
const OT_GOP = { eyes: 'eye', ears: 'ear', legs: 'leg', feet: 'foot', boot: 'boots', cap: 'baseball cap' };
/* Hình dễ lẫn khi đứng cạnh nhau */
const OT_LAN = ['girl,sister,mum,teacher,grandma,baby', 'boy,brother,dad,teacher,grandpa,baby', 'happy,surprised,face,head,hair,angry,sad,sleep,boy,girl,baby', 'hat,baseball cap,helmet,crown', 'jeans,shorts', 'jacket,t-shirt,dress', 'house,garden,school,city,shop', 'door,window,mirror', 'bed,sofa,chair,sleep', 'bath,water,rain,sea', 'juice,milk,water', 'paper,book,map', 'pen,pencil,crayon,paintbrush', 'guitar,violin', 'flower,leaf,garden', 'cat,tiger', 'chicken,duck,bird', 'rabbit,mouse', 'eye,glasses', 'mouth,tongue,teeth', 'hand,arm,clap,stop', 'foot,leg,shoe,boots,sock', 'run,walk,dance', 'sun,light,torch,star,moon,earth', 'phone,computer,tv,keyboard,printer', 'circle,square,triangle,star', 'orange,red', 'orange,yellow', 'watch,clock', 'plane,jet', 'car,train,traffic light,bus', 'ball,balloon,earth', 'bread,cake,rice', 'left,right', 'camera,photo'].map(x => x.split(','));

const otK = w => { const k = String(w || '').trim().toLowerCase(); return OT_GOP[k] || k; };
let otKhoC = null;
/* Kho từ: một mục cho mỗi từ. English đứng trước, rồi tới các môn Cambridge, rồi Ghép âm */
function otKho() {
  if (otKhoC) return otKhoC;
  const K = new Map();
  ENG.units.forEach(u => u.words.forEach(w => { const k = w.w.toLowerCase(); if (!K.has(k)) K.set(k, { k, w: w.w, vi: w.vi, e: w.e, u, s: 'eng', hinh: !OT_MO.has(k) }); }));
  Object.keys(CAMS).forEach(s => CAMS[s].units.forEach(u => u.words.forEach(w => {
    const k = w.w.toLowerCase(), c = K.get(k); if (OT_GOP[k]) return;
    if (!c) K.set(k, { k, w: w.w, vi: w.vi, e: w.e, u, s, hinh: OT_RO.has(k) });
    else if (!c.hinh && c.s !== 'eng' && OT_RO.has(k) && w.vi === c.vi) Object.assign(c, { e: w.e, u, s, hinh: true });
  })));
  if (typeof GV_CH !== 'undefined') GV_CH.forEach(c => c.tu.forEach(w => {
    const k = w.toLowerCase(), x = K.get(k), v = GV_W[w]; if (!OT_GV.has(k) || !v || !v[1] || OT_GOP[k]) return;
    if (!x || (!x.hinh && x.s !== 'eng')) K.set(k, { k, w, vi: v[0], e: 'gv-' + v[1], gv: w, u: IDX[c.id], s: 'gv', hinh: true });
  }));
  return otKhoC = K;
}
const otTim = w => otKho().get(otK(w));
/* Hình của một từ: màu và hình học vẽ bằng SVG cho rõ, từ của Ghép âm dùng tranh của Ghép âm, còn lại là emoji */
function otHinh(x) {
  if (x.gv) return `<span class="ot-h">${gvPic(x.gv)}</span>`;
  if (COL[x.k] && x.u && (x.u.id === 'e1-03' || x.s === 'art')) return `<span class="ot-h"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="${COL[x.k][0]}" stroke="#33415F" stroke-width="3"/></svg></span>`;
  if (['circle', 'square', 'triangle'].includes(x.k)) return `<span class="ot-h">${shpSVG(x.k, 'purple')}</span>`;
  return `<span class="emo${otSoHinh(x.e) > 1 ? ' doi' : ''}">${x.e}</span>`;
}
/* số emoji trong một hình (11 là hai ô số 1): hình đôi thì vẽ nhỏ lại */
const otSoHinh = e => { e = String(e || ''); try { return [...new Intl.Segmenter().segment(e)].length; } catch (x) { return (e.match(/\u20E3/g) || [1]).length; } };

/* ----- Câu có từ đó ----- */
const otRe = w => new RegExp('(^|[^A-Za-z])(' + w.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + ')(?![A-Za-z]|-[A-Za-z])', 'i');
const otCoTu = (s, w) => new RegExp('(^|[^A-Za-z])' + w.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '(s|es)?(?![A-Za-z])', 'i').test(s);
const otCo = (lang, t) => !!VOX.has[vkey(lang, t)];
const otDai = s => s.split(/\s+/).length;
/* Câu trong dữ liệu của chính bài đó, để nghĩa của từ không bị lệch */
function otCauSan(x) {
  if (x.cs) return x.cs;
  const u = x.u, L = [];
  if (x.gv) GV_CH.forEach(c => c.st.p.forEach(p => L.push(p.en)));
  if (x.s !== 'gv') { (u.phrases || []).forEach(p => L.push(p.en)); (u.facts || []).forEach(p => L.push(p.en)); (u.quiz || []).forEach(q => L.push(q.why.en, q.q.en)); }
  return x.cs = uniq(L.flatMap(t => sentences(t)).map(s => s.trim())).filter(s => otDai(s) >= 2 && otDai(s) <= 9 && !/["“”]/.test(s) && [x.w, cap(x.w)].includes((otRe(x.w).exec(s) || [])[2]));
}
/* Mọi câu dùng được, câu đã có tiếng thu đứng trước */
function otCacCau(x) {
  const L = [], c = OT_CAU[x.k]; if (c && x.hinh) L.push(c);
  if (x.s === 'eng' && x.hinh) { const y = EN_ALL.find(z => z.w === x.w); if (y) [1, 2, 3].forEach(l => { const s = enSent(y, l); if (!c || otCo('en', s)) L.push(s); }); }
  if (!L.length) L.push(...otCauSan(x));
  const A = uniq(L), co = A.filter(s => otCo('en', s)); return co.length ? co : A.slice(0, 1);
}
/* Từ không có hình rõ chỉ vào sổ khi đủ tiếng thu: từ, nghĩa, và có câu ví dụ */
const otDuoc = x => !!x && (x.hinh || (otCo('en', x.w) && otCo('vi', x.vi) && otCauSan(x).some(s => otCo('en', s))));

/* ----- Sổ và lịch ----- */
const otHopLe = v => vaObj(v) && isFinite(v.h) && isFinite(v.due);
function otSo(p) { const o = vaObj(p.ot) ? p.ot : (p.ot = {}); if (!vaObj(o.w)) o.w = {}; return o; }
const otXem = p => (p && vaObj(p.ot) && vaObj(p.ot.w)) ? p.ot : { w: {} };
const otDaOn = p => { const o = otXem(p); return o.d === todayKey() ? +o.n || 0 : 0; };
const otGap = v => (+v.ok || 0) + (+v.no || 0) > 0;
function otTuan(p) {   /* từ của các bài trong tuần: English trước, rồi các môn học bằng tiếng Anh */
  const w = clamp(autoWeek() + (p && +p.shift || 0), 1, 35), us = ENG.units.filter(u => inWeek(u, w));
  if (!us.length) { const t = ENG.units.filter(u => u._w[0] <= w).pop() || ENG.units[0]; us.push(t); }
  Object.keys(CAMS).forEach(s => us.push(...CAMS[s].units.filter(u => inWeek(u, w))));
  const o = []; us.forEach(u => u.words.forEach(x => { const y = otTim(x.w); if (y && y.hinh && !o.includes(y)) o.push(y); })); return o;
}
/* Các từ sẽ hỏi hôm nay. Chỉ đọc, không ghi gì. Từ đã gặp và tới hạn đứng trước, luôn chừa một chỗ cho từ mới */
function otChon(p) {
  const con = OT_MAX - otDaOn(p); if (!p || con <= 0) return [];
  const t = dayNo(), W = otXem(p).w, ds = Object.entries(W).filter(([k, v]) => otHopLe(v) && otDuoc(otTim(k)));
  const cu = ds.filter(([, v]) => otGap(v) && v.due <= t).sort((a, b) => (a[1].h - b[1].h) || (a[1].due - b[1].due) || (b[1].no - a[1].no) || (a[0] < b[0] ? -1 : 1)).map(([k]) => k);
  let moi = ds.filter(([, v]) => !otGap(v) && v.due <= t).sort((a, b) => (b[1].t - a[1].t) || (a[0] < b[0] ? -1 : 1)).map(([k]) => k);
  if (cu.length + moi.length < con) moi = uniq(moi.concat(otTuan(p).filter(x => !W[x.k] || !otGap(W[x.k])).map(x => x.k)));
  const m = Math.min(1, moi.length), r = cu.slice(0, con - m);
  /* nhiều từ quên quá thì từ đã thuộc bị đẩy lùi mãi: giữ một chỗ cho từ trễ hẹn lâu nhất (từ 5 ngày) */
  if (r.length > 1 && cu.length > r.length) { const tre = cu.slice(r.length).sort((x, y) => W[x].due - W[y].due)[0]; if (t - W[tre].due >= 5) r[r.length - 1] = tre; }
  return r.concat(moi.slice(0, con - r.length)).map(k => otTim(k));
}
/* Số thẻ còn phải ôn hôm nay (0 nếu đã ôn đủ) */
function otCan(p) { p = p || prof(); try { return p ? otChon(p).length : 0; } catch (e) { return 0; } }
/* Ghi kết quả một thẻ: đúng ngay thì lên một mức, sai thì về đầu và mai hỏi lại */
function otGhi(p, x, dung) {
  const o = otSo(p), t = dayNo(), v = otHopLe(o.w[x.k]) ? o.w[x.k] : (o.w[x.k] = { h: 0, due: t, ok: 0, no: 0, t: 0 });
  if (dung) { v.h = clamp((+v.h || 0) + 1, 1, OT_INT.length); v.due = t + OT_INT[v.h - 1]; v.ok = (+v.ok || 0) + 1; }
  else { v.h = 0; v.due = t + 1; v.no = (+v.no || 0) + 1; }
  v.t = Date.now();
  const d = todayKey(); if (o.d !== d) { o.d = d; o.n = 0; } o.n = (+o.n || 0) + 1;
  return v;
}
/* Nạp từ của một bài vừa xong. ds: [[từ, true đúng ngay | false bé sai | null chỉ gặp trong bài]] */
function otNap(p, ds) {
  const o = otSo(p), t = dayNo(), now = Date.now(); let n = 0, so = Object.keys(o.w).length;
  const g = new Map(); ds.forEach(([w, kq]) => { const x = otTim(w); if (!otDuoc(x)) return; const c = g.get(x.k); if (c === undefined || kq === false || (c === null && kq !== null)) g.set(x.k, kq); });
  [...g].sort((a, b) => (b[1] === false) - (a[1] === false)).forEach(([k, kq]) => {
    const v = o.w[k];
    if (!otHopLe(v)) { if (so >= OT_SO) return; so++; n++; o.w[k] = { h: 0, due: kq === false ? t : t + 1, ok: 0, no: kq === false ? 1 : 0, t: now }; }
    else if (kq === false) { v.h = 0; v.due = Math.min(v.due, t + 1); v.no = (+v.no || 0) + 1; v.t = now; }
  });
  return n;
}

/* ----- Gộp khi đồng bộ và khi khôi phục từ tệp: từng từ lấy bên ôn gần đây hơn; phần trước lúc bố mẹ xoá tiến độ không quay lại ----- */
function otGop(a, b, xoa) {
  const w = {}, r = { w }, tot = v => (+v.ok || 0) + (+v.no || 0);
  [a, b].forEach(o => { if (!vaObj(o) || !vaObj(o.w)) return; Object.entries(o.w).forEach(([k, v]) => {
    if (!otHopLe(v) || (+v.t || 0) <= xoa) return; const c = w[k], dt = c ? (+v.t || 0) - (+c.t || 0) : 1;
    if (dt > 0 || (dt === 0 && (tot(v) > tot(c) || (tot(v) === tot(c) && (v.h < c.h || (v.h === c.h && v.due < c.due)))))) w[k] = { h: clamp(Math.round(+v.h), 0, OT_INT.length), due: Math.round(+v.due), ok: +v.ok || 0, no: +v.no || 0, t: +v.t || 0 };
  });
    if (o.d && Object.keys(w).length) { if (!r.d || String(o.d) > String(r.d)) { r.d = o.d; r.n = +o.n || 0; } else if (o.d === r.d) r.n = Math.max(r.n, +o.n || 0); } });
  return Object.keys(w).length ? r : null;
}
vaGopBe = (f => function (a, b, bMoi) {
  const oa = a.ot ? JSON.parse(JSON.stringify(a.ot)) : null, ob = b.ot || null, r = f.apply(this, arguments);
  const g = otGop(oa, ob, Math.max(+a.xoaLuc || 0, +b.xoaLuc || 0)); if (g) a.ot = g; else delete a.ot;
  return r;
})(vaGopBe);
ACT.preset = (f => function (el) { const p = findP(el.dataset.id), x = p && p.xoaLuc; const r = f.apply(this, arguments); if (p && p.xoaLuc !== x && p.ot) { delete p.ot; save(); } return r; })(ACT.preset);

/* ----- Nghe ngóng: từ nào bé sai trong từng bài ----- */
let otPh = null, otTr = null;
function otNho(w, kq) { const c = CUR && CUR.cfg; if (!c || !w) return; if (!otPh || otPh.cfg !== c) otPh = { cfg: c, m: new Map(), sai: false }; if (!otPh.m.has(w)) otPh.m.set(w, kq); }
ACT.ans = (f => function (el) {
  const c = CUR && CUR.cfg, theo = c && c.mode === 'listen' && (c.subj === 'eng' || isCam(c.subj)), sai = el.classList.contains('wrong'), dung = el.classList.contains('right');
  const r = f.apply(this, arguments);
  if (theo) try {
    if (!otPh || otPh.cfg !== c) otPh = { cfg: c, m: new Map(), sai: false };
    if (!sai && el.classList.contains('wrong')) otPh.sai = true;
    else if (!dung && el.classList.contains('right')) { const w = $('.wl', el); if (w) otNho(w.textContent, !otPh.sai); otPh.sai = false; }
  } catch (e) {}
  return r;
})(ACT.ans);
runMatch = (f => function () {
  const r = f.apply(this, arguments), g = ACT.mt, sai = new Set();
  ACT.mt = el => {
    const s = $('.match .opt.sel'), c0 = el.classList.contains('right');
    g(el);
    try { if (s && s !== el && s.dataset.side !== el.dataset.side) { const p = s.dataset.side === 'p' ? s : el; if (el.classList.contains('wrong')) { sai.add(p.dataset.w); if (p.dataset.w !== undefined) otNho(p.dataset.w, false); } else if (!c0 && el.classList.contains('right') && !sai.has(p.dataset.w)) otNho(p.dataset.w, true); } } catch (e) {}
  };
  return r;
})(runMatch);
trFinish = (f => function () {
  try { const t = TR; if (t) otTr = t.s.pages.map((g, i) => { const it = (g.it || []).find(x => x.id === g.ask.id); return it && t.okp[i] != null ? [TR_NM[it.k] || it.k, !!t.okp[i]] : null; }).filter(Boolean); } catch (e) { otTr = null; }
  return f.apply(this, arguments);
})(trFinish);
/* Danh sách từ của bài vừa xong */
function otTuBai(cfg) {
  const it = cfg.it, out = [];
  if (cfg.subj === 'gv' && cfg.gv) { const g = cfg.gv; (g.items || []).forEach((x, j) => { if (x && x.w && g.step !== 'am') out.push([x.w, g.res && g.res[j] != null ? !!g.res[j] : null]); }); return out.concat(g.c.tu.map(w => [w, null])); }
  if (cfg.subj !== 'eng' && !isCam(cfg.subj)) return out;
  if (cfg.mode === 'truyen' || cfg.mode === 'kelai') {
    const s = TR_ST.find(x => x.u === it.id), txt = s ? s.pages.map(g => g.en).join(' ') : '';
    if (cfg.mode === 'truyen' && otTr) out.push(...otTr); otTr = null;
    return out.concat(it.words.filter(w => otCoTu(txt, w.w)).map(w => [w.w, null]));
  }
  if (otPh && otPh.cfg === cfg) out.push(...otPh.m);
  otPh = null;
  return out.concat((it.words || []).map(w => [w.w, null]));
}
finishSession = (f => function (cfg) {
  try { const p = prof(); if (p && cfg && cfg.it) { const ds = otTuBai(cfg); if (ds.length) otNap(p, ds); } } catch (e) {}
  return f.apply(this, arguments);
})(finishSession);
