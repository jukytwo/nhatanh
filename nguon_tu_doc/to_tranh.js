/* In tờ tranh để xem, không cần Chrome: node to_tranh.js 1 5 ra.png [rộng mỗi tranh] */
const fs = require('fs'), cp = require('child_process'), T = '/home/claude/nhatanh/nguon_truyen/', D = __dirname + '/', rd = f => fs.readFileSync(f, 'utf8');
const [a, b, ra, w0] = process.argv.slice(2), w = +(w0 || 240), h = w * .75;
const f = new Function('esc', 'const TR_ST=[];' + rd(T + 'art.js') + rd(T + 'art2.js') + rd(D + 'art_tv.js') + rd(D + 'truyen_tv.js') + ';return {TDV_ST,TA,tdvPic}'), M = f(x => String(x).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'));
let y = 0, o = '', W = w * 6 + 40, n = 0; const put = (s, x, yy, ww, hh) => s.replace('<svg ', `<svg x="${x}" y="${yy}" width="${ww}" height="${hh}" `);
M.TDV_ST.slice(a - 1, b).forEach(s => {
  s.pages.forEach((p, i) => { o += put(M.TA.scene(p), i * (w + 6), y, w, h) + `<text x="${i * (w + 6) + 3}" y="${y + h + 13}" font-size="11" font-family="DejaVu Sans">${p.t}</text>`; }); y += h + 20;
  s.q.flatMap(q => q.o).forEach((x, i) => { const S = M.tdvPic(s, x[0], x[2]); o += `<rect x="${i * 96}" y="${y}" width="80" height="80" fill="#F2F6FD"/>` + put(S, i * 96, y, 80, x[0][0] === '#' ? 60 : 80) + `<text x="${i * 96 + 4}" y="${y + 92}" font-size="11" font-family="DejaVu Sans">${x[1]}</text>`; }); y += 102;
});
if (/undefined|NaN/.test(o)) console.log('có hình lỗi', o.match(/.{60}(undefined|NaN)/)[0]);
fs.writeFileSync('/tmp/tdv_sheet.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y}"><rect width="100%" height="100%" fill="#fff"/>${o}</svg>`); cp.execSync(`rsvg-convert /tmp/tdv_sheet.svg -o ${ra}`); console.log(ra, W, y);
