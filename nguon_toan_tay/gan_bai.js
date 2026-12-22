/* ===== Toán bằng tay: bài nào chơi hoạt động nào (3 vòng khó dần), lối vào từ trang chủ, trang Toán và từng bài ===== */
const BTL = (() => {
  const P2 = ['circle', 'square'], P3 = ['circle', 'square', 'tri'], P4 = ['circle', 'square', 'tri', 'rect'], C = (op, one) => [['cot', { op, one }], ['cot', { op, one }], ['cot', { op, one, dat: 1 }]];
  const l = [
    [['gio', { lo: 2, hi: 3 }], ['gio', { lo: 4, hi: 5 }], ['gio', { zero: 1 }]],
    [['khung', { lo: 6, hi: 7 }], ['khung', { lo: 7, hi: 8 }], ['khung', { lo: 9, hi: 10 }]],
    [['noi', { lo: 2, hi: 3, d: 1 }], ['noi', { lo: 3, hi: 4, d: 0 }], ['noi', { lo: 5, hi: 5, d: 1 }]],
    [['dau', { build: 1 }], ['dau', {}], ['dau', { hole: 1 }]],
    [['dia', { lo: 4, hi: 5 }], ['dia', { lo: 6, hi: 7, ways: 2 }], ['dia', { lo: 8, hi: 10, ways: 3 }]],
    [['tau', { lo: 0, hi: 8, k: 3 }], ['tau', { lo: 1, hi: 10, k: 4, lui: 1 }], ['tau', { lo: 0, hi: 10, xep: 1 }]],
    [['loai', { ks: P2, n: 6 }], ['loai', { ks: P3, n: 7, nghieng: 1 }], ['loai', { ks: P4, n: 8, vat: 1 }]],
    [['hinh', { k: 1 }], ['hinh', { k: 2 }], ['hinh', { k: 3 }]],
    [['mau', { m: 'ab' }], ['mau', { m: 'abb' }], ['mau', { m: 'abc', giua: 1 }]],
    [['gop', { lo: 3, hi: 5 }], ['gop', { lo: 6, hi: 8, all: 1 }], ['gop', { lo: 8, hi: 10, all: 1 }]],
    [['cat', { lo: 3, hi: 5, b: 3 }], ['cat', { lo: 6, hi: 8, b: 4 }], ['cat', { lo: 8, hi: 10, b: 5 }]],
    [['khung', { bu: 1, lo: 6, hi: 8 }], ['khung', { bu: 1, lo: 4, hi: 6 }], ['khung', { bu: 1, to: 9, lo: 4, hi: 7 }]],
    [['cho', { lo: 3, hi: 6 }], ['cho', { con: 1 }], ['cho', { lo: 6, hi: 10, five: 1 }]],
    [['loai', { khoi: 1, ks: ['cube', 'cuboid'], n: 5 }], ['loai', { khoi: 1, ks: ['cube', 'cuboid'], n: 7, vat: 1 }], ['loai', { khoi: 1, ks: ['cube', 'cuboid', 'khac'], n: 8, vat: 1 }]],
    [['vitri', { st: ['vtren', 'vduoi'] }], ['vitri', { st: ['vtren', 'vduoi', 'vtrai', 'vphai'] }], ['vitri', { st: ['vtruoc', 'vsau', 'vgiua'] }]],
    [['xepkhoi', { n: 1 }], ['xepkhoi', { n: 2 }], ['xepkhoi', { n: 3 }]],
    [['khung', { lo: 6, hi: 10 }], ['dau', {}], ['dia', { lo: 7, hi: 10, ways: 2 }]],
    [['ech', { op: '+', lo: 1, hi: 3 }], ['ech', { op: '-', lo: 2, hi: 4 }], ['ech', { op: '-', lo: 3, hi: 6 }]],
    [['hinh', { k: 2 }], ['vitri', { st: ['vtren', 'vduoi', 'vtrai', 'vphai'], n: 3 }], ['loai', { khoi: 1, ks: ['cube', 'cuboid'], n: 7, vat: 1 }]],
    [['loai', { ks: P4, n: 7, vat: 1 }], ['cat', { lo: 6, hi: 10, b: 5 }], ['cho', { lo: 6, hi: 10, five: 1 }]],
    [['bo', { gom: 1 }], ['bo', { lo: 2, hi: 4 }], ['bo', { lo: 5, hi: 9 }]],
    [['dau', { two: 1, build: 1 }], ['dau', { two: 1 }], ['dau', { two: 1, hole: 1 }]],
    [['bang', { r: 1, k: 2 }], ['bang', { r: 2, k: 3 }], ['bang', { r: 3, k: 4 }]],
    [['bo', { lo: 3, hi: 7 }], ['tau', { lo: 11, hi: 99, xep: 1 }], ['bang', { r: 3, k: 4 }]],
    [['dai', { n: 2, g: 60 }], ['dai', { n: 3, g: 40 }], ['dai', { n: 4, g: 20 }]],
    [['do', { m: 'kep', lo: 3, hi: 5 }], ['do', { m: 'gang', lo: 2, hi: 3 }], ['thuoc', { lo: 3, hi: 7 }]],
    [['do', { m: 'que', lo: 2, hi: 4, doan: 1 }], ['do', { m: 'kep', lo: 4, hi: 6, doan: 1 }], ['do', { m: 'gang', lo: 2, hi: 3, doan: 1 }]],
    [['thuoc', { lo: 3, hi: 6 }], ['thuoc', { lo: 6, hi: 10 }], ['thuoc', { lo: 3, hi: 9, hai: 1 }]],
    C('+', 1), C('+', 0), C('-', 1), C('-', 0),
    [['cho', { two: 1 }], ['cho', { two: 1, con: 1 }], ['cot', { op: '+', dat: 1 }]],
    [['dongho', {}], ['dongho', { hai: 1 }], ['dongho', { sau: 1 }]],
    [['tuan', { k: 3 }], ['tuan', { all: 1 }], ['tuan', { qm: 1 }]],
    [['viec', { n: 3 }], ['viec', { n: 4 }], ['lich', { k: 'sao' }]],
    [['dongho', { sau: 1 }], ['lich', { k: 'thieu' }], ['lich', { k: 'qm' }]],
    [['dau', { hole: 1 }], ['ech', { op: '-', lo: 2, hi: 5 }], ['cho', { con: 1 }]],
    [['bo', { lo: 4, hi: 8 }], ['cot', { op: '+' }], ['cho', { two: 1, con: 1 }]],
    [['hinh', { k: 3 }], ['thuoc', { lo: 3, hi: 9, hai: 1 }], ['dongho', { hai: 1 }]],
    [['dau', { two: 1 }], ['lich', { k: 'sao' }], ['cot', { op: '-', dat: 1 }]]
  ], o = {};
  TOAN_L.forEach((b, i) => { if (l[i]) o[b.id] = l[i]; }); return o;
})();
MODE_NAME.bt = 'Làm bằng tay';
const btIc = (k, w) => `<svg class="btic" viewBox="-32 -32 64 64" width="${w || 56}" height="${w || 56}" aria-hidden="true">${BTX[k].ic()}</svg>`;
const btNow = () => { const w = curWeek(); return suggest('toan', w).item || TOAN_L[0]; };
/* nút trong từng bài: đứng ngoài các bước nên lúc nào cũng thấy */
const btEntry = b => { const st = bestStars(b.id, 'bt'); return `<button class="btent" data-act="go" data-to="p/toan/${b.id}/bt">${btSub(b).slice(0, 1).map(k => btIc(k, 64)).join('')}<span class="t"><b>Làm bằng tay</b><small>${esc(btName(b))}${st ? ' · ' + starTxt(st) : ''}</small></span><span class="go">Chơi</span></button>`; };
const btCard = () => { const b = btNow(); return `<button class="btent btcard" data-act="go" data-to="bangtay">${btIc(btSub(b)[0], 64)}<span class="t"><b>Toán bằng tay</b><small>Kéo, gom, xếp đồ vật. Tuần này: ${esc(btName(b))}</small></span><span class="go">Mở</span></button>`; };
function renderBT() {
  const w = curWeek(); app.className = 's-toan bthub';
  let h = topbar('Toán bằng tay', 'Kéo, gom, xếp để tự thấy phép toán') + `<div class="wrap"><button class="mascot" ${sayAttr(BTT.trangchu)}><span class="parrot sm emo">🦜</span><span class="bubble">${BTT.trangchu}</span></button>`;
  TOAN.chude.forEach(cd => { h += `<div class="unit-h"><b>${esc(cd.ten)}</b></div><div class="btlist">` + cd.bai.filter(b => BTL[b.id]).map(b => { const st = bestStars(b.id, 'bt'), n = inWeek(b, w); return `<button class="btc${n ? ' now' : ''}" data-act="go" data-to="p/toan/${b.id}/bt" ${n ? 'data-cur="1"' : ''}>${btSub(b).slice(0, 3).map((k, i, a) => btIc(k, a.length > 1 ? 44 : 60)).join('')}<b>${esc(b.ten.replace(/^Bài (\d+)\.\s*/, '$1. '))}</b><small>${esc(btName(b))}</small><span class="st">${starTxt(st)}</span></button>`; }).join('') + '</div>'; });
  h += `<details class="btpar"><summary>Gợi ý cho bố mẹ: chơi tiếp với đồ vật trong nhà</summary>${Object.keys(BTX).map(k => `<p><b>${esc(BTX[k].ten)}.</b> ${esc(BTN[BTX[k].nha || k])}</p>`).join('')}</details>`;
  app.innerHTML = h + '</div>' + footer(); if (gestured) btSay(BTT.trangchu);
}
/* gắn vào app: bọc các hàm có sẵn, không sửa mã lõi */
renderHome = (f => function () { if (route()[0] === 'bangtay') return renderBT(); const r = f.apply(this, arguments); const v = $('.hr .vhome'); if (v) v.insertAdjacentHTML('afterend', btCard()); return r; })(renderHome);
renderList = (f => function (s) { const r = f.apply(this, arguments); if (s === 'toan') { const v = $('.wrap .vhome'); if (v) v.insertAdjacentHTML('afterend', btCard()); } return r; })(renderList);
lessonToan = (f => function (b) { const r = f.apply(this, arguments); const m = $('.wrap .mascot'); if (m && BTL[b.id]) m.insertAdjacentHTML('afterend', btEntry(b)); return r; })(lessonToan);
startPlay = (f => function (s, it, mode) { if (s === 'toan' && mode === 'bt') return runBT(it); BTR = null; return f.apply(this, arguments); })(startPlay);
