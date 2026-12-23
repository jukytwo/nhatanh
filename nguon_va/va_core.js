/* ===== VA · Bản vá 23/12/2026: tiếng đọc, đồng bộ, hình khối, nghe chọn, chữ sai. Không sửa mã lõi, chỉ gán lại hàm ===== */

/* --- 1. Giọng đọc: bé chạm nhanh hay mạng chập chờn không làm mất tiếng thu, mỗi câu chỉ xử lý lỗi một lần --- */
const VA_HONG = {};
/* Phát một tệp. xong('het' | 'loi' | 'ngat'), gọi đúng một lần */
function vaPhat(vk, conHieuLuc, xong) {
  const a = VOX.audio(); let roi = false;
  const ket = kq => { if (roi) return; roi = true; a.onended = a.onerror = null; xong(kq); };
  a.onended = () => ket('het');
  a.onerror = () => { if (!conHieuLuc()) return ket('ngat'); if (navigator.onLine !== false) { VA_HONG[vk] = (VA_HONG[vk] || 0) + 1; if (VA_HONG[vk] >= 2) VOX.has[vk] = 0; } ket('loi'); };
  a.src = VOX.base + vk + '.m4a';
  a.playbackRate = clamp((+S.set.rate || 0.85) / 0.85, 0.75, 1.25);
  const pr = a.play();
  if (pr && pr.catch) pr.catch(e => {
    if (roi) return;
    if (!conHieuLuc()) return ket('ngat');
    const n = e && e.name;
    if (n === 'AbortError' || n === 'NotAllowedError') return ket('ngat');
    /* tệp hỏng: onerror cũng tới, đợi một nhịp để không xử lý hai lần */
    setTimeout(() => { if (!roi && a.onerror) a.onerror(); }, 60);
  });
}
Speech.say = function (parts, opts) {
  opts = opts || {};
  if (typeof parts === 'string') parts = [{ t: parts, lang: opts.lang || 'vi' }];
  parts = (parts || []).filter(p => p && String(p.t || '').trim());
  const my = ++this.token, song = () => my === this.token;
  if (!parts.length) return Promise.resolve();
  try { if (VOX.el) { VOX.el.onended = VOX.el.onerror = null; VOX.el.pause(); } } catch (e) {}
  if (this.ok) try { speechSynthesis.cancel(); } catch (e) {}
  const chunks = [];
  parts.forEach(p => { (String(p.t).match(/.*?[.!?…]+(?=\s|$)|.+$/gs) || []).forEach(c => { if (c.trim()) chunks.push({ t: c.trim(), lang: p.lang || 'vi', rate: p.rate, i: p.i }); }); });
  return new Promise(res => {
    let k = 0, done = false;
    const total = chunks.reduce((a, c) => a + c.t.length, 0);
    const guard = setTimeout(() => fin(), 4000 + total * 140);
    const fin = () => { if (done) return; done = true; clearTimeout(guard); if (song()) setTalk(false); if (opts.onPart) opts.onPart(-1); res(); };
    const sang = c => { if (song()) { setTalk(true); if (opts.onPart && c.i != null) opts.onPart(c.i); } };
    const may = c => {   /* giọng của máy */
      VOX.miss[vkey(c.lang, c.t)] = c.lang + '|' + c.t;
      if (!this.ok) return next();
      let u; try { u = new SpeechSynthesisUtterance(c.t); } catch (e) { return fin(); }
      const v = this.pick(c.lang), base = clamp(+S.set.rate || 0.85, 0.5, 1.3);
      if (v) u.voice = v;
      u.lang = v ? v.lang : (c.lang === 'en' ? 'en-GB' : 'vi-VN');
      u.rate = c.rate ? c.rate : (c.lang === 'en' ? base * 0.95 : base); u.pitch = 1.08;
      u.onstart = () => sang(c); u.onend = () => next(); u.onerror = () => next();
      try { speechSynthesis.speak(u); } catch (e) { fin(); }
    };
    const manh = c => {   /* ghép từ các mảnh đã thu: từng con số và từng đoạn chữ */
      const plan = VOX.pieces(c.lang, c.t); if (!plan) return may(c);
      let j = 0; sang(c);
      const buoc = () => { if (!song()) return fin(); if (j >= plan.length) return next(); vaPhat(plan[j++], song, kq => kq === 'ngat' ? fin() : setTimeout(buoc, 40)); };
      buoc();
    };
    const next = () => {
      if (!song() || k >= chunks.length) return fin();
      const c = chunks[k++], vk = vkey(c.lang, c.t);
      if (!VOX.has[vk]) return manh(c);
      sang(c);
      vaPhat(vk, song, kq => kq === 'het' ? next() : kq === 'ngat' ? fin() : manh(c));
    };
    next();
  });
};

/* --- 2. Đồng bộ: luôn đọc đám mây rồi gộp trước khi ghi, không bao giờ ghi đè cả khối --- */
const vaObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const vaTen = p => isBingo(p) ? 'bingo' : vnorm(p && p.name).toLowerCase();
const vaTrong = p => !p.stars && !Object.keys(p.done || {}).length && !(p.log || []).length && !(p.luyen && Object.keys(p.luyen.it || {}).length);
/* Gộp b vào a tại chỗ (các trò đang chạy vẫn giữ đúng đối tượng). bMoi: khi hai bên khác nhau thì lấy bên b */
function vaGopSau(a, b, bMoi, daiHon) {
  for (const k in b) {
    if (b[k] === undefined) continue;
    if (a[k] === undefined || a[k] === null) a[k] = b[k];
    else if (vaObj(a[k]) && vaObj(b[k])) vaGopSau(a[k], b[k], bMoi, daiHon);
    else if (Array.isArray(a[k]) && Array.isArray(b[k])) { if (daiHon ? b[k].length > a[k].length || (b[k].length === a[k].length && bMoi) : bMoi) a[k] = b[k]; }
    else if (k === 'open' && (a[k] === true || b[k] === true)) a[k] = true;
    else if (bMoi) a[k] = b[k];
  }
  return a;
}
function vaGopBe(a, b, bMoi) {
  const xa = +a.xoaLuc || 0, xb = +b.xoaLuc || 0;   /* bố mẹ đã bấm Xoá tiến độ ở một máy: phần trước lúc đó không quay lại */
  if (xb > xa) { a.stars = 0; a.done = {}; a.log = []; delete a.tday; a.xoaLuc = xb; }
  const bo = xa > xb ? { stars: 0, done: {}, log: [], tday: null } : b;
  a.stars = Math.max(+a.stars || 0, +bo.stars || 0);
  a.done = a.done || {};
  Object.entries(bo.done || {}).forEach(([id, y]) => {
    const x = a.done[id] || (a.done[id] = { b: {}, t: 0 }); x.b = x.b || {};
    Object.entries((y && y.b) || {}).forEach(([m, s]) => { x.b[m] = Math.max(+x.b[m] || 0, +s || 0); });
    x.t = Math.max(+x.t || 0, +(y && y.t) || 0);
  });
  const co = new Set(), L = [];
  (a.log || []).concat(bo.log || []).forEach(l => { if (!l) return; const k = [l.t, l.id, l.m].join('|'); if (!co.has(k)) { co.add(k); L.push(l); } });
  a.log = L.sort((x, y) => (y.t || 0) - (x.t || 0)).slice(0, 80);
  if (bo.tday && bo.tday.b) {
    if (a.tday && a.tday.d === bo.tday.d) Object.entries(bo.tday.b).forEach(([k, v]) => { a.tday.b[k] = Math.max(+a.tday.b[k] || 0, +v || 0); });
    else if (!a.tday || (bMoi && String(bo.tday.d) !== String(todayKey()))) a.tday = bo.tday;
    else if (String(bo.tday.d) === String(todayKey())) a.tday = bo.tday;
  }
  a.created = Math.min(+a.created || Infinity, +b.created || Infinity); if (!isFinite(a.created)) a.created = Date.now();
  const { stars, done, log, tday, created, id, xoaLuc, vung, ...con } = b;
  if (vung) { a.vung = a.vung || {}; vaGopSau(a.vung, vung, bMoi, true); }
  vaGopSau(a, con, bMoi, false);
  return a;
}
/* A: dữ liệu máy này (sửa tại chỗ). B: dữ liệu đám mây. Trả về true nếu máy này có gì mới */
function vaGop(A, B) {
  const truoc = JSON.stringify(A);
  const X = A.xoa = Object.assign({}, B.xoa, A.xoa); if (!Object.keys(X).length) delete A.xoa;
  const trong = A.profiles.every(vaTrong), bMoi = trong || (+B.t || 0) > (+A.t || 0), dung = new Set();
  A.profiles = A.profiles.filter(p => !X[p.id]);
  (B.profiles || []).filter(q => q && q.id && !X[q.id]).forEach(q => {
    let p = A.profiles.find(x => x.id === q.id && !dung.has(x)) || A.profiles.find(x => !dung.has(x) && vaTen(x) === vaTen(q) && !(B.profiles || []).some(y => y.id === x.id));
    if (!p) { p = JSON.parse(JSON.stringify(q)); A.profiles.push(p); dung.add(p); return; }
    dung.add(p);
    const moi = bMoi || vaTrong(p);
    if (p.id !== q.id && vaTrong(p)) { if (A.cur === p.id) A.cur = q.id; p.id = q.id; }
    vaGopBe(p, q, moi);
  });
  if (bMoi) { if (vaObj(B.set)) A.set = Object.assign({}, A.set, B.set); if (B.cur && A.profiles.some(p => p.id === B.cur)) A.cur = B.cur; }
  if (!A.profiles.some(p => p.id === A.cur)) A.cur = A.profiles[0] ? A.profiles[0].id : null;
  A.t = Math.max(+A.t || 0, +B.t || 0);
  return JSON.stringify(A) !== truoc;
}
Object.assign(Sync, {
  hang: Promise.resolve(), cho: false,
  xep(f) { const r = this.hang.then(f, f); this.hang = r.catch(() => {}); return r; },
  /* đọc, gộp vào máy này; ném lỗi nếu không đọc được để không ghi gì lên */
  async docGop() {
    const a = this.acct(), d = await FB.fs.get('progress/' + a.uid, await this.token()), b = d && d.d && d.d.bingo;
    if (!b || !b.s) return { co: false, doi: false, khac: true };
    const B = JSON.parse(b.s); if (!B || !Array.isArray(B.profiles)) throw new Error('dữ liệu đám mây hỏng');
    if (B.t == null) B.t = +b.t || 0;
    const doi = vaGop(S, B); if (doi) Store.save(S);
    return { co: true, doi, khac: vaDau(S) !== vaDau(B) };
  },
  async ghi() {
    const a = this.acct();
    await FB.fs.commit([{ merge: 'progress/' + a.uid, data: { d: { bingo: { s: JSON.stringify(S), t: S.t || Date.now() } }, at: new Date() }, mask: ['d.bingo', 'at'] }], await this.token());
  },
  push() { if (!this.on()) return Promise.resolve(); return this.xep(async () => { try { await this.docGop(); await this.ghi(); this.cho = false; } catch (e) { this.cho = true; } }); },
  pull() { if (!this.on()) return Promise.resolve(false); return this.xep(async () => { try { const r = await this.docGop(); if (r.khac && !(S.profiles.every(vaTrong) && r.co)) await this.ghi(); return r.doi; } catch (e) { this.cho = true; return false; } }); }
});
/* Dấu nội dung không phụ thuộc thứ tự khoá, bỏ mốc giờ */
function vaDau(o) { const x = v => Array.isArray(v) ? '[' + v.map(x).join() + ']' : vaObj(v) ? '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => k + ':' + x(v[k])).join() + '}' : JSON.stringify(v); const { t, ...r } = o; return x(r); }
window.addEventListener('online', () => { if (Sync.cho) Sync.later(); });
/* Xoá tiến độ, xoá bé: ghi lại lúc xoá để lần gộp sau không đưa phần cũ trở lại */
const vaPreset = ACT.preset, vaPdel = ACT.pdel;
ACT.preset = el => { const p = findP(el.dataset.id), c = p && p.done; vaPreset(el); if (p && p.done !== c) { p.xoaLuc = Date.now(); delete p.tday; save(); } };
ACT.pdel = el => { const id = el.dataset.id, co = !!findP(id); vaPdel(el); if (co && !findP(id)) { S.xoa = Object.assign({}, S.xoa, { [id]: Date.now() }); save(); } };

/* --- 3. English nghe và chọn: không đặt hai tranh dễ lẫn cạnh nhau --- */
engListenMaker = function (u) {
  const qs = shuffle(u.words); let k = 0;
  return i => {
    const t = qs[k++ % qs.length];
    let ds = enPick(t, u.words, 2);
    if (ds.length < 2) ds = ds.concat(sample(u.words.filter(x => x.w !== t.w && x.e !== t.e && !enClash(t, x) && !ds.some(y => y.w === x.w || y.e === x.e)), 2 - ds.length));
    return { t: T('Bé nghe tiếng Anh rồi chạm vào hình đúng nhé.', 'Listen and touch the picture.'), sub: 'Nghe và chạm vào hình đúng', speak: [{ t: t.w, lang: 'en', rate: 0.75 }], opts: shuffle([t, ...ds]).map(x => O(x.w, `<span class="emo">${x.e}</span><span class="wl">${esc(x.w)}</span>`, null, 'col')), a: t.w, lay: 'pic', hint: T(`${t.w} nghĩa là ${t.vi}.`, `Listen again: ${t.w}.`) };
  };
};

/* --- 4. Đồ vật dạng khối: vẽ rõ hình, thay emoji cái hộp trông như khối lập phương --- */
(() => {
  const st = 'stroke="#33415F" stroke-width="2" stroke-linejoin="round"', V = s => `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
  const pip = (x, y, a, b) => `<ellipse cx="${x}" cy="${y}" rx="${a || 4}" ry="${b || 4}" fill="#2A2140"/>`;
  const hopVuong = (c1, c2, c3) => `<polygon points="16,38 60,38 60,82 16,82" fill="${c1}" ${st}/><polygon points="16,38 36,20 80,20 60,38" fill="${c2}" ${st}/><polygon points="60,38 80,20 80,64 60,82" fill="${c3}" ${st}/>`;
  const xucXac = V(hopVuong('#FFFFFF', '#F3F5FB', '#D5DCEB') + pip(27, 49) + pip(49, 71) + pip(27, 71) + pip(49, 49) + pip(38, 60) + pip(48, 29, 5, 2.6) + pip(66, 48, 2.6, 4.4) + pip(74, 53, 2.6, 4.4));
  let r = ''; const mau = ['#E5484D', '#FFC233', '#2D7FF9', '#1FA45B', '#FF8A3D', '#FFFFFF'];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const m = n => mau[(i * 2 + j * 3 + n) % 6], a = 44 / 3;
    r += `<rect x="${16 + j * a}" y="${38 + i * a}" width="${a}" height="${a}" fill="${m(0)}" ${st}/>`;
    const q = (x, y) => `${16 + x * a + y * 20 / 3},${38 - y * 6}`; r += `<polygon points="${q(j, i)} ${q(j + 1, i)} ${q(j + 1, i + 1)} ${q(j, i + 1)}" fill="${m(1)}" ${st}/>`;
    const h = (x, y) => `${60 + x * 20 / 3},${38 - x * 6 + y * a}`; r += `<polygon points="${h(j, i)} ${h(j + 1, i)} ${h(j + 1, i + 1)} ${h(j, i + 1)}" fill="${m(2)}" ${st}/>`; }
  const vienGach = V(`<polygon points="4,52 70,52 70,80 4,80" fill="#D9663F" ${st}/><polygon points="4,52 26,36 92,36 70,52" fill="#EE8E68" ${st}/><polygon points="70,52 92,36 92,64 70,80" fill="#B44B28" ${st}/><ellipse cx="33" cy="44" rx="7" ry="3" fill="#8F3819"/><ellipse cx="50" cy="44" rx="7" ry="3" fill="#8F3819"/><ellipse cx="67" cy="44" rx="7" ry="3" fill="#8F3819"/>`);
  const hopSua = V(`<polygon points="26,24 62,24 62,92 26,92" fill="#fff" ${st}/><polygon points="26,24 40,12 76,12 62,24" fill="#DCEBFF" ${st}/><polygon points="62,24 76,12 76,80 62,92" fill="#B9CFEE" ${st}/><rect x="26" y="58" width="36" height="34" fill="#2D7FF9" ${st}/><polygon points="62,58 76,46 76,80 62,92" fill="#1A5FCC" ${st}/><path d="M44,34c5,7 8,10 8,14a8,8 0 0 1-16,0c0-4 3-7 8-14z" fill="#8EC1FF" ${st}/><path d="M56,18l5-14h8" fill="none" stroke="#E5484D" stroke-width="4" stroke-linecap="round"/>`);
  const bong = V(`<circle cx="50" cy="52" r="35" fill="#FF8A3D" ${st}/><path d="M15,52h70M50,17v70M25,27c14,14 14,36 0,50M75,27c-14,14-14,36 0,50" fill="none" stroke="#33415F" stroke-width="2.4"/><ellipse cx="38" cy="33" rx="9" ry="5" fill="#fff" opacity=".45" transform="rotate(-35 38 33)"/>`);
  const cam = V(`<circle cx="50" cy="55" r="33" fill="#FFA62B" ${st}/><ellipse cx="38" cy="42" rx="9" ry="6" fill="#fff" opacity=".4" transform="rotate(-35 38 42)"/><path d="M50,23c2-8 10-13 20-12c-2,9-10,14-20,12z" fill="#1FA45B" ${st}/><path d="M50,24v-9" stroke="#7A4B1E" stroke-width="4" stroke-linecap="round"/>`);
  const lon = V(`<path d="M24,24v54a26,9 0 0 0 52,0v-54" fill="#E5484D" ${st}/><path d="M24,40v22a26,9 0 0 0 52,0v-22a26,9 0 0 1-52,0z" fill="#FFF3C8" ${st}/><ellipse cx="50" cy="24" rx="26" ry="9" fill="#D9DEE8" ${st}/><ellipse cx="50" cy="24" rx="17" ry="5" fill="#B8C1D1"/>`);
  const trong = V(`<path d="M16,36v34a34,12 0 0 0 68,0v-34" fill="#2D7FF9" ${st}/><path d="M16,44l11,34l12-29l11,33l11-33l12,29l11-34" fill="none" stroke="#FFC233" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="36" rx="34" ry="12" fill="#FFF7E8" ${st}/>`);
  SOL.cube.o = [xucXac, V(r)]; SOL.cuboid.o = [vienGach, hopSua]; SOL.sphere.o = [bong, cam]; SOL.cylinder.o = [lon, trong];
})();

/* --- 5. Câu chữ --- */
(() => {
  const u = IDX['tv1-c4-4']; if (!u) return;
  /* bài đọc: bố dặn bị lạc thì tìm đến cổng có lá cờ to. Câu ứng dụng cũ bảo đứng yên, trùng với phương án bị chấm sai */
  if (/đứng yên/.test(u.cau)) u.cau = 'Nếu bị lạc, em nhớ lời bố dặn và tìm người giúp.';
  (u.hoi || []).forEach(h => { const i = h.o.indexOf('Đứng yên một chỗ'); if (i >= 0 && i !== h.a) h.o[i] = 'Chạy ra ngoài đường'; });
})();
const vaToday = renderToday, vaPlan = parentPlan;
renderToday = function () {
  vaToday(); const m = $('.mascot', app), b = m && $('.bubble', m); if (!b) return;
  b.textContent = 'Các môn của tuần này đây. Bé chọn một môn nhé!'; m.dataset.say = b.textContent;
};
parentPlan = function () { return vaPlan().replace('của bốn môn,', 'của các môn,'); };
