/* ---------- Tách một tiếng thành âm đầu, vần, thanh và các bước đánh vần (gi, qu là âm đầu; gì = gi + i; giếng = gi + iêng) ---------- */
const TDV_DAU = { '\u0300': 'huyền', '\u0301': 'sắc', '\u0309': 'hỏi', '\u0303': 'ngã', '\u0323': 'nặng' };
const TDV_AM = ['ngh', 'ng', 'gh', 'gi', 'kh', 'ph', 'th', 'tr', 'ch', 'nh', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x'];
function tdvTach(w) {
  let th = 'ngang'; const s = String(w).toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0309\u0303\u0323]/g, c => { th = TDV_DAU[c]; return ''; }).normalize('NFC');
  let i = '', v = s;
  for (const a of TDV_AM) if (s.startsWith(a) && (a === 'gi' || s.length > a.length)) { i = a; v = s.slice(a.length); break; }
  if (i === 'gi') { if (!v) v = 'i'; else if (v[0] === 'ê' && v.length > 1 || !/^[aăâeêioôơuưy]/.test(v)) v = 'i' + v; }
  return [i, v, th, s];
}
const TDV_ANG = { iê: 'ia', yê: 'ia', uô: 'ua', ươ: 'ưa' };
/* vần: âm đệm, âm chính, âm cuối */
function tdvVan(v) {
  const m = /^(o(?=[aăe])|u(?=[yêâ]))?(iê|yê|uô|ươ|ia|ua|ưa|[aăâeêioôơuưy])(ch|nh|ng|[cmnptiyou])?$/.exec(v); if (!m) return [v];
  return [m[1], m[2], m[3]].filter(Boolean);
}
/* các bước đánh vần: [ô sáng, lời đọc]; ô 0 âm đầu, 1 vần, 2 thanh, 3 cả tiếng. Vần tắc đọc sẵn hơi sắc như ở lớp: cờ, at, cát, sắc, cát */
function tdvSac(s) { const m = /(iê|yê|uô|ươ|oa|oă|oe|uy(?=.)|uâ|uê|[aăâeêioôơuưy])(ch|[cpt])$/.exec(s); if (!m) return s; const p = m.index + m[1].length; return (s.slice(0, p) + '\u0301' + s.slice(p)).normalize('NFC'); }
function tdvDanhVan(w) {
  const [i, v, th, s] = tdvTach(w), lw = String(w).toLowerCase(), o = [], tac = /(ch|[cpt])$/.test(v);
  if (i) { o.push([0, amSay(i)], [1, v], [3, tac ? tdvSac(s) : s]); } else if (th !== 'ngang' || v.length === 1) o.push([1, v]); else tdvDanhVanVan(v).forEach(t => o.push([1, t]));
  if (th !== 'ngang') o.push([2, th], [3, lw]); return o;
}
function tdvDanhVanVan(v) { const p = tdvVan(v); return p.length < 2 ? [v] : p.map(x => TDV_ANG[x] || amSay(x)).concat(v); }
