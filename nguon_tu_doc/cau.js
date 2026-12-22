/* gom mọi câu, tiếng mà phần Bé tự đọc có thể đọc lên. Chạy qua cau.py */
const fs = require('fs'), D = __dirname, H = fs.readFileSync(process.argv[2] || '/home/claude/nhatanh/index.html', 'utf8');
const line = p => { const m = H.split('\n').find(l => l.startsWith(p)); if (!m) throw p; return m; };
const src = [line('const AM_SAY ='), line('const amSay ='), line('const sentences ='), line('const PRAISE ='), fs.readFileSync(D + '/truyen_tv.js', 'utf8'), fs.readFileSync(D + '/tach.js', 'utf8')];
const core = fs.readFileSync(D + '/tdv_core.js', 'utf8'); src.push(/const TDV_LOI = \{[\s\S]*?\n\};/.exec(core)[0]);
const f = new Function(src.join('\n') + `
const L = [], S = new Set(), add = (t, g) => (String(t).match(/.*?[.!?…]+(?=\\s|$)|.+$/gs) || []).map(x => x.trim()).filter(Boolean).forEach(x => { x = x.normalize('NFC'); if (!S.has(x)) { S.add(x); L.push([x, g]); } });
const cau = t => sentences(t.replace(/[“”]/g, '')), tu = t => t.normalize('NFC').match(/\\p{L}+/gu) || [];
Object.values(TDV_LOI).forEach(t => add(t, 'loi')); PRAISE.vi.forEach(t => add(t, 'loi'));
const w = new Set();
TDV_ST.forEach(s => { tu(s.t).forEach(x => w.add(x.toLowerCase())); s.pages.forEach(p => { cau(p.t).forEach(t => add(t, 'truyen')); tu(p.t).forEach(x => w.add(x.toLowerCase())); p.it.forEach(i => i.v && add(i.v, 'keu')); }); s.q.forEach(q => { add(q.q, 'hoi'); q.o.forEach(o => add(o[1], 'nhan')); }); add(s.ke, 'hoi'); });
[...w].forEach(x => { tdvDanhVan(x).forEach(y => add(y[1], 'danhvan')); const [i, v, th] = tdvTach(x); if (i) add(amSay(i), 'danhvan'); tdvDanhVanVan(v).forEach(y => add(y, 'danhvan')); if (th !== 'ngang') add('dấu ' + th, 'danhvan'); add(x, 'tieng'); });
const dv = [...w].map(x => x + ': ' + tdvDanhVan(x).map(y => y[1]).join(' - ')); return { L, dv };`);
console.log(JSON.stringify(f()));
