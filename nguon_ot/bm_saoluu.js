/* ===== BM · Sao lưu và khôi phục tiến độ bằng tệp (tab Cài đặt) =====
   Tệp: {app:'bingoLop1', v:1, luc: mốc ms, S}. Khôi phục là GỘP bằng vaGop, giữ phần mới hơn, tôn trọng xoaLuc và S.xoa. */
const BM_APP = 'bingoLop1', BM_V = 1, BM_LON = 6e6;
const bmGoi = () => ({ app: BM_APP, v: BM_V, luc: Date.now(), S: JSON.parse(JSON.stringify(S)) });
ACT.bmluu = () => {
  const m = $('#bmkq'); try {
    const g = bmGoi(), b = new Blob([JSON.stringify(g)], { type: 'application/json' }), a = document.createElement('a'), u = URL.createObjectURL(b);
    a.href = u; a.download = `bingo-lop1-${todayKey()}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000);
    if (m) m.innerHTML = `<p class="bm-ok">Đã tạo tệp ${esc(a.download)}. Bố mẹ xem trong mục Tải về, rồi cất ở nơi dễ tìm lại.</p>`;
  } catch (e) { if (m) m.innerHTML = '<p class="bm-loi">Máy này chưa tạo được tệp. Bố mẹ thử mở trang bằng trình duyệt khác.</p>'; }
};
/* Kiểm tệp; ném lỗi có lời giải thích. Trả về gói đã làm sạch, không đụng tới dữ liệu đang có */
function bmDocTep(txt) {
  const loi = t => { const e = new Error(t); e.bm = t; throw e; }; let g;
  if (txt.length > BM_LON) loi('Tệp quá lớn, không phải tệp sao lưu của app này.');
  try { g = JSON.parse(txt.replace(/^\uFEFF/, '')); } catch (e) { loi('Tệp bị hỏng hoặc không phải tệp sao lưu.'); }
  if (!vaObj(g) || g.app !== BM_APP) loi('Đây không phải tệp sao lưu của Góc học tập lớp 1.');
  if (+g.v !== BM_V) loi('Tệp này do phiên bản khác của app tạo ra. Bố mẹ tải lại trang rồi thử lại.');
  const B = g.S; if (!vaObj(B) || !Array.isArray(B.profiles)) loi('Tệp thiếu phần tiến độ, có thể đã bị cắt dở.');
  /* không nhận khoá lạ và chữ có thẻ HTML lẫn vào */
  let dem = 0; const soat = (x, sau, ten) => {
    if (++dem > 4e5 || sau > 14) loi('Tệp có nội dung lạ nên app không mở.');
    if (typeof x === 'string') { if (x.length > 4000 || (ten !== 'name' && /[<>"]/.test(x))) loi('Tệp có nội dung lạ nên app không mở.'); }
    else if (x && typeof x === 'object') Object.keys(x).forEach(k => { if (k === '__proto__' || k === 'constructor' || k === 'prototype' || /[<>"]/.test(k)) loi('Tệp có nội dung lạ nên app không mở.'); soat(x[k], sau + 1, k); });
  }; soat(B, 0, '');
  const so = (x, m) => { x = +x; return isFinite(x) ? clamp(Math.round(x), 0, m || 1e6) : 0; }, moc = x => { x = +x; return isFinite(x) && x > 0 ? Math.min(x, Date.now() + 864e5) : 0; }, co = new Set();
  B.profiles.forEach(p => {
    if (!vaObj(p) || typeof p.id !== 'string' || !/^[\w-]{1,40}$/.test(p.id) || typeof p.name !== 'string' || !p.name.trim() || co.has(p.id)) loi('Hồ sơ trong tệp bị hỏng.'); co.add(p.id);
    p.name = p.name.trim().slice(0, 24); p.av = typeof p.av === 'string' && p.av.length <= 12 ? p.av : '🐣'; p.photo = p.photo === true; p.stars = so(p.stars); p.shift = isFinite(+p.shift) ? clamp(Math.round(+p.shift), -35, 35) : 0; p.created = moc(p.created) || Date.now();
    if (p.xoaLuc != null) p.xoaLuc = moc(p.xoaLuc);
    if (p.done == null) p.done = {}; if (p.log == null) p.log = []; if (!vaObj(p.done) || !Array.isArray(p.log)) loi('Hồ sơ trong tệp bị hỏng.');
    Object.entries(p.done).forEach(([k, d]) => { if (!vaObj(d) || !vaObj(d.b)) return delete p.done[k]; Object.keys(d.b).forEach(m => { d.b[m] = so(d.b[m], 3); }); d.t = moc(d.t); });
    p.log = p.log.filter(l => vaObj(l) && typeof l.id === 'string' && typeof l.s === 'string' && moc(l.t)).slice(0, 80).map(l => Object.assign(l, { m: String(l.m == null ? '' : l.m), st: so(l.st, 3), c: so(l.c, 999), n: so(l.n, 999), t: moc(l.t), f: so(l.f, 999) }));
    ['tday', 'luyen', 'vung', 'ot'].forEach(k => { if (p[k] != null && !vaObj(p[k])) delete p[k]; });
    if (p.tday && !vaObj(p.tday.b)) delete p.tday;
  });
  B.t = moc(B.t); if (B.xoa != null && !vaObj(B.xoa)) delete B.xoa;
  const s = vaObj(B.set) ? B.set : {}; B.set = { rate: isFinite(+s.rate) && +s.rate ? clamp(+s.rate, .6, 1.1) : .85, vi: typeof s.vi === 'string' ? s.vi : '', en: typeof s.en === 'string' ? s.en : '', sfx: s.sfx !== false };
  return { luc: moc(g.luc), S: B };
}
let bmCho = null;
const bmNgay = t => t ? `${dm(new Date(t))}/${new Date(t).getFullYear()} lúc ${String(new Date(t).getHours()).padStart(2, '0')}:${String(new Date(t).getMinutes()).padStart(2, '0')}` : 'không rõ ngày';
const bmBai = p => Object.keys(p.done || {}).length;
function bmTomTat(g) {
  const X = S.xoa || {}, ten = q => S.profiles.find(p => p.id === q.id) || S.profiles.find(p => vaTen(p) === vaTen(q));
  const h = g.S.profiles.map(q => { const xoa = X[q.id], p = xoa ? null : ten(q); return `<p><b>${esc(q.name)}</b>: ${q.stars} sao, ${bmBai(q)} bài đã luyện.${xoa ? ' Hồ sơ này đã bị xoá trên máy này nên sẽ không quay lại.' : p ? ` Trên máy này đang có ${+p.stars || 0} sao, ${bmBai(p)} bài.${(+p.xoaLuc || 0) > (+q.xoaLuc || 0) ? ' Bố mẹ đã xoá tiến độ sau đó, nên sao và bài trong tệp không quay lại.' : ''}` : ' Máy này chưa có hồ sơ đó, app sẽ thêm vào.'}</p>`; }).join('');
  return `<div class="bm-tt" role="group" aria-label="Tóm tắt tệp"><p>Tệp lưu ngày <b>${bmNgay(g.luc)}</b></p>${h || '<p>Tệp không có hồ sơ nào.</p>'}<p class="small">App sẽ gộp hai bên: mỗi bài lấy kết quả cao hơn, không xoá phần bé mới học trên máy này.</p><div class="row">${g.S.profiles.length ? '<button class="btn" data-act="bmgop">Gộp vào máy này</button>' : ''}<button class="btn soft" data-act="bmthoi">Thôi</button></div></div>`;
}
function bmNhan(txt) {
  const m = $('#bmkq'); bmCho = null;
  try { bmCho = bmDocTep(txt); if (m) m.innerHTML = bmTomTat(bmCho); } catch (e) { if (m) m.innerHTML = `<p class="bm-loi">${esc(e.bm || 'Không đọc được tệp này.')} Tiến độ trên máy vẫn giữ nguyên.</p>`; }
}
ACT.bmgop = () => {
  if (!bmCho) return; const B = bmCho.S, cu = JSON.stringify(S), dau = vaDau(S); bmCho = null; let doi = false, ok = true;
  try { vaGop(S, B); doi = vaDau(S) !== dau; if (doi) save(); } catch (e) { ok = false; S = JSON.parse(cu); Store.save(S); }
  renderParent(); const m = $('#bmkq'), p = prof();
  if (m) { m.innerHTML = !ok ? '<p class="bm-loi">Chưa gộp được tệp này. Tiến độ trên máy vẫn giữ nguyên.</p>' : `<p class="bm-ok">${doi ? 'Đã khôi phục xong.' : 'Máy này đã có đủ những gì trong tệp.'}${p ? ` ${esc(p.name)} đang có ${p.stars} sao, ${bmBai(p)} bài đã luyện.` : ''}</p>`; const s = $('.bm-sl'); if (s) s.scrollIntoView({ block: 'nearest' }); }
};
ACT.bmthoi = () => { bmCho = null; const m = $('#bmkq'); if (m) m.innerHTML = ''; };
ACT.bmmo = () => { const i = $('#bmtep'); if (i) i.click(); };
document.addEventListener('change', e => {
  if (e.target.id !== 'bmtep') return; const i = e.target, t = i.files && i.files[0]; if (!t) return;
  if (t.size > BM_LON) { i.value = ''; return bmNhan('x'.repeat(BM_LON + 1)); }
  const r = new FileReader(); r.onload = () => { i.value = ''; bmNhan(String(r.result)); }; r.onerror = () => { i.value = ''; bmNhan(''); }; r.readAsText(t, 'utf-8');
});
const bmSaoLuu = () => `<div class="sec ptext bm-sl"><h2><span class="emo">💾</span>Sao lưu tiến độ của bé</h2><p>Tiến độ nằm trong trình duyệt của máy này. Bố mẹ lưu ra một tệp, khi đổi máy hoặc lỡ xoá dữ liệu trình duyệt thì mở tệp đó để lấy lại. Tệp có tên bé và kết quả học, bố mẹ đừng gửi cho người lạ.</p>
  <div class="row"><button class="btn" data-act="bmluu">Lưu ra tệp</button><button class="btn soft" data-act="bmmo">Khôi phục từ tệp</button></div><input type="file" id="bmtep" accept=".json,application/json" hidden aria-label="Chọn tệp sao lưu"><div id="bmkq" role="status" class="mt"></div></div>`;
parentSettings = (f => function () { return f.apply(this, arguments) + bmSaoLuu(); })(parentSettings);
