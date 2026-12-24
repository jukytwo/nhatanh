/* ===== ST · Nghe 1 tới 4. Lời thoại ghép từ dữ liệu tranh (ST.N1 tới ST.N4) nên màu, chỗ, số luôn khớp tranh ===== */
ST.NG = {};
(() => {
  const SO = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const SOV = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi'];
  const Hoa = t => t.charAt(0).toUpperCase() + t.slice(1), van = t => t.toUpperCase().split('').join(', ') + '.';
  const loi = (...a) => a.map(x => ({ v: x[0], t: x.slice(2) }));   /* 'a:...' thành {v, t} */
  const LAI = 'Now listen again.';
  const L = {
    vd: 'Đây là câu mẫu. Bé nghe và xem cách làm nhé.', dung: 'Đúng rồi!', nua: 'Bé nghe lại rồi thử lần nữa nhé.', day: 'Đáp án đang sáng lên đấy. Bé chạm vào nhé.',
    ten: 'Bé chạm vào tên trước nhé.', but: 'Bé chọn một bút màu trước nhé.', thieu: 'Bé còn câu chưa làm. Bé xem lại nhé.'
  };
  Object.values(L).forEach(t => ST.cau.push({ v: 'vi', t })); ST.cau.push({ v: 'k', t: LAI });

  /* ----- Máy chung cho bốn bài ----- */
  function chay(h, c, Q) {
    const n = 5, noi = c.noi, V = { tl: Q.trong(), i: -1, l: 0, d: 0, dang: false, cho: null, sai: 0, xong: false };
    c.noi = (ds, f) => V.dang ? Promise.resolve(false) : noi(ds, f);   /* đang nghe bài thì chạm vẹt không ngắt bài */
    if (c.cu) { V.l = c.cu.l || 0; V.d = c.cu.d || 0; V.tl = Object.assign(V.tl, c.cu.tl); V.i = c.cu.i == null ? -1 : c.cu.i; }
    const luu = () => c.luu({ l: V.l, d: V.d, i: V.i, tl: V.tl });
    h.innerHTML = '<div class="st-dem"></div><div class="st-than"></div><p class="st-bao" role="status"></p><div class="st-nut"></div>';
    h.prepend(c.de(Q.vi, Q.en)); const dem = $('.st-dem', h), than = $('.st-than', h), bao = $('.st-bao', h), nut = $('.st-nut', h);
    const nhan = (t, k) => { bao.textContent = t || ''; bao.className = 'st-bao' + (k ? ' ' + k : ''); if (t && k) bao.scrollIntoView({ block: 'nearest' }); };
    const ui = Q.ui(than, V, { thi: c.thi, thu, nhan, vd: () => V.i < 0, noi: ds => c.noi(ds), song: c.song, roi: c.roi });
    function veDem() {
      const tra = i => Q.co(V.tl, i);
      dem.innerHTML = Array.from({ length: n + 1 }, (_, j) => { const i = j - 1, k = i === V.i ? ' on' : c.thi ? (i >= 0 && tra(i) ? ' ok' : '') : V.xg && V.xg[i] ? (V.xg[i] > 0 ? ' ok' : ' no') : ''; return `<button type="button" class="st-cham${i < 0 ? ' vd' : ''}${k}" data-i="${i}" ${c.thi && Q.tung ? '' : 'disabled'} aria-label="${i < 0 ? 'Câu mẫu' : 'Câu ' + (i + 1)}">${i < 0 ? 'Mẫu' : i + 1}</button>`; }).join('');
      $$('.st-cham', dem).forEach(b => { b.onclick = () => { toi(+b.dataset.i); if (c.thi) luu(); }; });
    }
    function toi(i) { V.i = i; veDem(); ui.toi(i); }

    /* --- Luyện: từng câu, chấm ngay --- */
    const ds = c.lai && c.lai.length ? c.lai.slice() : [-1, 0, 1, 2, 3, 4]; let k = 0; V.xg = {};
    const doan = i => Q.doan[i + 1];
    async function phat(truoc) { V.phat = (V.phat || 0) + 1; const my = V.phat; h.classList.add('st-dangnghe'); await noi((truoc || []).concat(doan(V.i))); if (my === V.phat) h.classList.remove('st-dangnghe'); return my === V.phat; }
    function luyen() {
      const i = ds[k]; V.sai = 0; V.khoa = i < 0; toi(i); nhan(i < 0 ? L.vd : ''); nutLuyen(i < 0);
      const dau = k === 0 ? [{ v: 'vi', t: Q.vi }].concat(i < 0 ? [{ v: 'vi', t: L.vd }] : []) : [];
      if (gestured) setTimeout(() => { if (c.song() && ds[k] === i && !V.sai && !V.phat0) phat(dau); }, 250);
    }
    function nutLuyen(tiep) {
      nut.innerHTML = ''; const b = c.nut(`${ST_LOA}<span>Nghe lại</span>`, () => phat(), !tiep); b.classList.add('st-nghe'); nut.appendChild(b); if (!tiep && ui.nut) nut.appendChild(ui.nut);
      if (tiep) { const t = c.nut(k + 1 < ds.length ? 'Tiếp' : 'Xong', () => { if (V.sang) return; V.sang = true; c.dung(); k++; if (k < ds.length) { V.sang = false; luyen(); } else c.xong(); }, true); t.classList.add('st-tiep'); nut.appendChild(t); }
    }
    function thu(v) {   /* bé trả lời */
      if (V.i < 0 && !c.thi) return;
      if (c.thi) { Q.giu(V.tl, v, V.i); luu(); veDem(); ui.ve(); return; }
      if (V.khoa) return; const i = V.i, dung = Q.dung(i, v);
      if (!V.sai || dung) c.ghi(i, dung && !V.sai, Q.chu(i, v), Q.chu(i, Q.dap(i)), Q.giai(i));
      if (dung) { V.khoa = true; V.xg[i] = V.sai ? -1 : 1; Q.giu(V.tl, v, i); Sfx.ok(); ui.ve(); veDem(); nhan(Q.giai(i), 'ok'); nutLuyen(true); V.phat = (V.phat || 0) + 1; h.classList.remove('st-dangnghe'); noi([{ v: 'vi', t: L.dung }, { v: 'vi', t: Q.giai(i) }]); return; }
      V.sai++; Sfx.no(); ui.sai(v); const g = V.sai === 1 ? Q.goi(i) : L.day; nhan(g, 'no'); if (V.sai > 1) ui.day(i);
      phat([{ v: 'vi', t: g }]);
    }

    /* --- Thi: nghe cả bài đúng hai lần, làm lúc nào cũng được, đổi ý được --- */
    function nutThi() {
      nut.innerHTML = '';
      if (V.dang) { const b = c.nut(V.cho ? 'Nghe câu tiếp' : `${ST_LOA}<span>Đang nghe lần ${V.l + 1}</span>`, () => { if (V.cho) V.cho(); }, !!V.cho); b.classList.add('st-nghe'); b.disabled = !V.cho; nut.appendChild(b); }
      else if (V.l < 2) { const b = c.nut(`${ST_LOA}<span>${V.d ? 'Nghe tiếp' : 'Nghe'} lần ${V.l + 1}</span>`, ngheThi, true); b.classList.add('st-nghe'); nut.appendChild(b); }
      if (V.l > 1) { const b = c.nut('Xong bài này', nop, true); b.classList.add('st-xong'); nut.appendChild(b); }
    }
    async function ngheThi() {
      if (V.dang || V.l > 1) return; V.dang = true; nhan('');
      const nghi = ms => new Promise(r => { let x = false; const f = () => { if (!x) { x = true; V.cho = null; r(); } }; V.cho = f; nutThi(); setTimeout(f, ms * (ST.nhanh || 1)); });
      for (; V.d < Q.doan.length; V.d++) {
        const i = V.d - 1; if (Q.tung) toi(i); luu(); nutThi();
        const ok = await noi((V.l && !V.d ? [{ v: 'k', t: LAI }] : []).concat(Q.doan[V.d])); if (!c.song()) return;
        if (!ok) { V.dang = false; nhan('Bài nghe đang dừng. Bé bấm nút để nghe tiếp nhé.'); luu(); return nutThi(); }
        if (V.d < Q.doan.length - 1) { await nghi(i < 0 ? 1200 : Q.nghi); if (!c.song()) return; }
      }
      V.l++; V.d = 0; V.dang = false; luu(); nutThi(); nhan(V.l < 2 ? 'Bé nghe lại lần nữa nhé.' : 'Bé đã nghe đủ hai lần.');
    }
    function nop() {
      const thieu = [0, 1, 2, 3, 4].filter(i => !Q.co(V.tl, i));
      if (thieu.length && !V.hoi) { V.hoi = true; nhan(L.thieu, 'no'); if (Q.tung) toi(thieu[0]); c.noi([{ v: 'vi', t: L.thieu }]); return; }
      for (let i = 0; i < n; i++) { const v = Q.lay(V.tl, i), co = Q.co(V.tl, i); c.ghi(i, co && Q.dung(i, v), co ? Q.chu(i, v) : '', Q.chu(i, Q.dap(i)), Q.giai(i)); }
      c.xong();
    }
    if (c.thi) { toi(V.i); nutThi(); if (!V.l && !V.d && gestured) setTimeout(() => { if (c.song() && !V.dang) c.noi([{ v: 'vi', t: Q.vi }]); }, 250); else if (V.l > 1) nhan('Bé đã nghe đủ hai lần.'); }
    else luyen();
  }
  const dk = (id, so, ten, Q) => { ST.NG[id] = Q; ST.cau.push({ v: 'vi', t: Q.vi }); Q.doan.forEach(d => d.forEach(x => ST.cau.push(x))); for (let i = 0; i < 5; i++) ST.cau.push({ v: 'vi', t: Q.goi(i) }, { v: 'vi', t: Q.giai(i) }); ST.phan({ id, ky: 'nghe', so, ten, cau: 5, lai: true, mo: (h, c) => chay(h, c, Q) }); };
  const bam = (e, f) => { e.addEventListener('click', f); e.addEventListener('keydown', k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); f(k); } }); };

  /* ===== Nghe 1: nối tên với người ===== */
  const N1 = ST.N1, ng = t => N1.nguoi.findIndex(p => p.ten === t), P1 = t => N1.nguoi[ng(t)];
  const TA = { kite: p => `the boy with the ${p.vat} kite`, bike: p => `the girl on the ${p.vat} bike`, book: () => 'the boy under the tree', paint: () => 'the girl with the picture', ice: () => 'the boy with the ice cream', ball: p => `the girl with the ${p.vat} ball`, dog: () => 'the boy with the dog' };
  const TV1 = { kite: p => `đang thả diều màu ${ST.MV[p.vat]}`, bike: p => `đang đi xe đạp, mặc áo màu ${ST.MV[p.ao]}`, book: () => 'đang ngồi đọc sách dưới gốc cây', paint: p => `đang vẽ tranh, đội mũ màu ${ST.MV[p.mu]}`, ball: p => `đang đá quả bóng màu ${ST.MV[p.vat]}`, dog: p => `mặc áo màu ${ST.MV[p.ao]}, đang chạy cùng con chó` };
  const HOI1 = ['Kim', 'Ben', 'Lucy', 'Grace', 'Sam'], gt = p => p.g === 'she' ? 'bạn gái' : 'bạn trai', TEN1 = ['Grace', 'Ben', 'Alex', 'Kim', N1.du, 'Lucy', 'Sam'];
  dk('nghe1', 1, 'Nối tên với người', {
    vi: 'Bé nghe, chạm vào tên rồi chạm vào bạn đó nhé.', en: 'Listen and draw lines.', nghi: 5000,
    doan: [
      loi('k:Listen and draw lines.', 'a:Is this a picture of your friends?', 'b:Yes! They\'re in the park.', 'a:Who\'s the boy with the kite?', `b:That's Alex. His kite's ${P1('Alex').vat}.`, 'k:Can you see the line? This is an example. Now you listen and draw lines.'),
      loi('a:And who\'s that girl? She\'s riding a bike.', `b:The girl in the ${P1('Kim').ao} T-shirt?`, 'a:Yes. What\'s her name?', 'b:That\'s Kim. She likes her new bike.'),
      loi('b:Can you see Ben?', 'a:Is he the boy in the hat?', 'b:No, he isn\'t. Ben\'s under the tree.', 'a:Oh yes! He\'s reading a book.'),
      loi('a:Look at that girl. She\'s got a ball.', `b:Yes. It's a ${P1('Lucy').vat} ball. She loves football!`, 'a:What\'s her name?', 'b:Her name\'s Lucy.'),
      loi('b:And there\'s my friend Grace.', 'a:Which girl is Grace?', `b:She's got an ${P1('Grace').mu} hat.`, 'a:I can see her. She\'s painting a flower!'),
      loi(`a:Who's the boy in the ${P1('Sam').ao} T-shirt? Has he got an ice cream?`, 'b:No. That\'s not Sam. Sam\'s got a dog.', 'a:Oh! He\'s running with his dog.', 'b:That\'s right. Sam loves that dog.')
    ],
    trong: () => ({}), co: (tl, i) => tl[HOI1[i]] != null, lay: (tl, i) => tl[HOI1[i]],
    giu(tl, v) { for (const k in tl) if (tl[k] === v.p) delete tl[k]; tl[v.t] = v.p; },
    dap: i => ({ t: HOI1[i], p: ng(HOI1[i]) }), dung(i, v) { return typeof v === 'number' ? v === ng(HOI1[i]) : v.t === HOI1[i] && v.p === ng(HOI1[i]); },
    chu(i, v) { const o = typeof v === 'number' ? { t: HOI1[i], p: v } : v, p = N1.nguoi[o.p]; return `${o.t}: ${TA[p.viec](p)}`; },
    giai: i => { const p = P1(HOI1[i]); return `${p.ten} là ${gt(p)} ${TV1[p.viec](p)}.`; }, goi: i => { const p = P1(HOI1[i]); return `Bé tìm tên ${p.ten}, rồi tìm ${gt(p)} ${TV1[p.viec](p)}.`; },
    ui(h, V, m) {
      const the = t => `<button type="button" class="st-ten" data-t="${t}" lang="en">${t}</button>`;
      h.innerHTML = `<div class="st-n1"><div class="st-tens">${TEN1.slice(0, 4).map(the).join('')}</div><div class="st-khungtranh">${ST.veN1()}</div><div class="st-tens">${TEN1.slice(4).map(the).join('')}</div><svg class="st-day" aria-hidden="true"></svg></div>`;
      const box = $('.st-n1', h), day = $('.st-day', h), tr = $('.st-tranh', h); let chon = null;
      const ve = () => {
        const B = box.getBoundingClientRect(), T = tr.getBoundingClientRect(); if (!B.width) return; day.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`); const f = T.width / tr.viewBox.baseVal.width;
        const noi = Object.assign({ Alex: ng('Alex') }, V.tl); $$('.st-ten', h).forEach(b => { b.classList.toggle('on', b.dataset.t === chon); b.classList.toggle('co', noi[b.dataset.t] != null); b.classList.toggle('vd', b.dataset.t === 'Alex'); });
        day.innerHTML = Object.entries(noi).map(([t, i]) => { const e = $(`.st-ten[data-t="${t}"]`, h).getBoundingClientRect(), p = N1.nguoi[i], tren = e.top < T.top, trai = e.right <= T.left, phai = e.left >= T.right, x1 = (trai ? e.right : phai ? e.left : e.left + e.width / 2) - B.left, y1 = (trai || phai ? e.top + e.height / 2 : tren ? e.bottom : e.top) - B.top, x2 = T.left - B.left + p.x * f, y2 = T.top - B.top + (p.y - p.c * (tren ? .62 : .4)) * f; return `<g class="${t === 'Alex' ? 'vd' : ''}" data-ten="${t}" data-p="${i}"><path class="n" d="M${x1} ${y1}L${x2} ${y2}"/><path d="M${x1} ${y1}L${x2} ${y2}"/><circle cx="${x2}" cy="${y2}" r="6"/></g>`; }).join('');
      };
      $$('.st-ten', h).forEach(b => { b.onclick = () => { if (b.dataset.t === 'Alex' || V.khoa && !m.thi) return; Sfx.tap(); chon = chon === b.dataset.t ? null : b.dataset.t; m.nhan(''); ve(); }; });
      $$('.st-ng', h).forEach(g => bam(g, () => { const p = +g.dataset.i; if (N1.nguoi[p].ten === 'Alex' || V.khoa && !m.thi) return; if (!chon) { m.nhan(L.ten, 'no'); m.noi([{ v: 'vi', t: L.ten }]); return; } const t = chon; chon = null; m.thu({ t, p }); ve(); }));
      const ro = new ResizeObserver(ve); ro.observe(box); m.roi(() => ro.disconnect());
      return { ve, toi() { chon = null; $$('.sang', h).forEach(e => e.classList.remove('sang')); ve(); }, sai(v) { const g = $$('.st-ng', h)[v.p]; g.classList.add('lac'); setTimeout(() => g.classList.remove('lac'), 500); }, day(i) { $$('.st-ng', h)[ng(HOI1[i])].classList.add('sang'); $(`.st-ten[data-t="${HOI1[i]}"]`, h).classList.add('sang'); } };
    }
  });

  /* ===== Nghe 2: viết tên hoặc con số ===== */
  const N2 = ST.N2, chuan = v => { v = String(v || '').trim().toLowerCase(); const i = SO.indexOf(v); return i > 0 ? String(i) : v; };
  const Q2 = [
    { h: 'What is the girl\'s name?', vi: 'Bạn gái tên là gì?', d: N2.ten }, { h: `How old is ${N2.ten}?`, vi: `${N2.ten} mấy tuổi?`, d: String(N2.tuoi) },
    { h: `What is the name of ${N2.ten}'s cat?`, vi: 'Con mèo tên là gì?', d: N2.meo, g: `Con mèo của ${N2.ten} tên là ${N2.meo}.` },
    { h: 'How old is the cat?', vi: 'Con mèo mấy tuổi?', d: String(N2.meoTuoi), g: `Con mèo ${SOV[N2.meoTuoi]} tuổi.` },
    { h: `What is the name of ${N2.ten}'s brother?`, vi: `Anh em trai của ${N2.ten} tên là gì?`, d: N2.anh, g: `Anh em trai của ${N2.ten} tên là ${N2.anh}.` },
    { h: `What number is ${N2.ten}'s house?`, vi: `Nhà ${N2.ten} số mấy?`, d: String(N2.nha), g: `Nhà ${N2.ten} là số ${SOV[N2.nha]}, không phải số ${SOV[N2.nhaSai]}.` },
    { h: `How many books has ${N2.ten} got?`, vi: `${N2.ten} có mấy quyển sách?`, d: String(N2.sach), g: `${N2.ten} có ${SOV[N2.sach]} quyển sách.` }
  ];
  const q2 = i => Q2[i + 2]; Q2.forEach(q => ST.cau.push({ v: 'k', t: q.h }));
  dk('nghe2', 2, 'Viết tên và số', {
    vi: 'Bé nghe rồi viết tên hoặc số nhé.', en: 'Listen and write a name or a number.', nghi: 9000, tung: true, Q2,
    doan: [
      loi('k:Listen and write a name or a number.', 'a:Hello! What\'s your name?', `b:My name's ${N2.ten}.`, 'a:How do you spell that?', `b:${van(N2.ten)}`, `a:And how old are you, ${N2.ten}?`, `b:I'm ${SO[N2.tuoi]}.`, 'k:Can you see the answers? Now you listen and write a name or a number.'),
      loi(`a:Is this your cat, ${N2.ten}?`, `b:Yes, it is. Her name's ${N2.meo}.`, `a:${N2.meo}? How do you spell that?`, `b:${van(N2.meo)}`),
      loi(`a:How old is ${N2.meo}?`, `b:She's ${SO[N2.meoTuoi]}.`, `a:${Hoa(SO[N2.meoTuoi])}! She's a very nice cat.`),
      loi(`a:Have you got a brother or a sister, ${N2.ten}?`, `b:I've got a brother. His name's ${N2.anh}.`, `a:How do you spell ${N2.anh}?`, `b:${van(N2.anh)}`),
      loi(`a:Is your house number ${SO[N2.nhaSai]}?`, `b:No, it isn't. It's number ${SO[N2.nha]}.`, `a:Oh! Number ${SO[N2.nha]}.`, 'b:Yes, that\'s right.'),
      loi('a:Do you like reading?', `b:Yes! I've got ${SO[N2.sach]} books in my bedroom.`, `a:${Hoa(SO[N2.sach])} books! That's a lot!`)
    ],
    trong: () => ({}), co: (tl, i) => !!tl[i], lay: (tl, i) => tl[i] || '', giu(tl, v, i) { if (i >= 0) tl[i] = v; },
    dap: i => q2(i).d, dung: (i, v) => chuan(v) === chuan(q2(i).d), chu: (i, v) => Hoa(String(v).toLowerCase()), giai: i => q2(i).g,
    goi: i => /^\d+$/.test(q2(i).d) ? 'Bé nghe lại con số nhé.' : 'Bé nghe lại từng chữ cái nhé.',
    ui(h, V, m) {
      const ph = (t, k) => `<button type="button" class="st-phim${k || ''}" data-c="${t}" lang="en">${t}</button>`;
      h.innerHTML = `<div class="st-n2"><div class="st-khungtranh">${ST.veN2()}</div><div class="st-hoi2"></div><div class="st-bp">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(t => ph(t, ' chu')).join('')}${'1234567890'.split('').map(t => ph(t, ' so')).join('')}<button type="button" class="st-phim doi" aria-label="Đổi chữ và số"><span class="chu">123</span><span class="so">ABC</span></button><button type="button" class="st-phim xoa" data-c="<" aria-label="Xoá"><svg viewBox="0 0 28 20" aria-hidden="true"><path d="M9 2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9l-8-8z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M13 6.5l7 7M20 6.5l-7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div></div>`;
      const gui = m.thi ? null : stEl('<button type="button" class="btn st-gui">Kiểm tra</button>'), bp = $('.st-bp', h), doi = laSo => { bp.classList.toggle('so', laSo); };
      const hoi = $('.st-hoi2', h); let go = '', khung = 0, mo = '';
      const ve = () => {
        const vd = V.i < 0; if (vd) { hoi.innerHTML = Q2.slice(0, 2).map(q => `<div class="st-vd2"><p lang="en">${esc(q.h)}</p>${m.thi ? '' : `<small>${esc(q.vi)}</small>`}<b lang="en">${esc(q.d)}</b></div>`).join(''); }
        else { const q = q2(V.i), chu = go.charAt(0) + go.slice(1).toLowerCase(); hoi.innerHTML = `<div class="st-cau2">${m.thi ? '' : `<button type="button" class="st-loa nho" aria-label="Nghe câu hỏi">${ST_LOA}</button>`}<div><p lang="en">${esc(q.h)}</p>${m.thi ? '' : `<small>${esc(q.vi)}</small>`}</div></div><div class="st-o" lang="en" aria-label="Câu trả lời">${khung ? Array.from({ length: Math.max(khung, chu.length) }, (_, j) => `<i class="${chu[j] ? '' : 'mo'}">${chu[j] || mo[j] || ''}</i>`).join('') : `<span>${esc(chu)}</span><u></u>`}</div>`; const l = $('.st-loa', hoi); if (l) l.onclick = () => m.noi([{ v: 'k', t: q.h }, { v: 'vi', t: q.vi }]); }
        h.firstElementChild.classList.toggle('mau', vd); if (gui) gui.disabled = !go;
      };
      $('.doi', bp).onclick = () => { Sfx.tap(); doi(!bp.classList.contains('so')); };
      $$('.st-phim[data-c]', h).forEach(b => { b.onclick = () => { if (V.i < 0 || !m.thi && V.khoa) return; const t = b.dataset.c; Sfx.tap(); if (t === '<') go = go.slice(0, -1); else if (go.length < 10) go += t; if (m.thi) m.thu(go); ve(); }; });
      if (gui) gui.onclick = () => { if (go) m.thu(go); };
      return { ve, nut: gui, toi(i) { doi(i >= 0 && !/name/.test(q2(i).h)); go = i >= 0 ? String(V.tl[i] || '').toUpperCase() : ''; khung = 0; mo = ''; ve(); }, sai() { khung = q2(V.i).d.length; go = ''; const o = $('.st-o', h); if (o) { o.classList.add('lac'); } setTimeout(ve, 450); }, day(i) { mo = q2(i).d; } };
    }
  });
  Q2.forEach(q => ST.cau.push({ v: 'vi', t: q.vi }));

  /* ===== Nghe 3: chọn tranh A, B, C ===== */
  const Q3 = [
    { h: 'Which is Nick\'s toy?', vi: 'Đồ chơi của Nick là cái nào?', o: [{ k: 'vat', v: 'car', m: 'red' }, { k: 'vat', v: 'boat', m: 'blue' }, { k: 'vat', v: 'kite', m: 'green' }], d: 1, t: o => `the ${o.v}` },
    { h: 'What is Eva\'s favourite fruit?', vi: 'Eva thích quả nào nhất?', o: [{ k: 'vat', v: 'orange' }, { k: 'vat', v: 'banana' }, { k: 'vat', v: 'apple', m: 'red' }], d: 2, t: o => `${o.v}s`, g: 'Eva thích táo nhất.', y: 'Eva không thích cam. Bé nghe xem Eva thích quả nào nhất.' },
    { h: 'Where is Ben\'s phone?', vi: 'Điện thoại của Ben ở đâu?', o: [{ k: 'dienthoai', o: 'on' }, { k: 'dienthoai', o: 'under' }, { k: 'dienthoai', o: 'in' }], d: 1, t: o => o.o === 'in' ? 'in the bag' : `${o.o} the chair`, g: 'Điện thoại của Ben ở dưới ghế.', y: 'Điện thoại không ở trên ghế. Bé nghe tiếp xem nó ở đâu.' },
    { h: 'Which is Grace\'s cat?', vi: 'Con mèo của Grace là con nào?', o: [{ k: 'meo', m: 'white' }, { k: 'meo', m: 'brown' }, { k: 'meo', m: 'black' }], d: 0, t: o => `the ${o.m} cat` },
    { h: 'What is Hugo doing?', vi: 'Hugo đang làm gì?', o: [{ k: 'viec', v: 'football' }, { k: 'viec', v: 'reading' }, { k: 'viec', v: 'bike' }], d: 1, t: o => ({ football: 'playing football', reading: 'reading a book', bike: 'riding a bike' }[o.v]), g: 'Hugo đang đọc sách trong phòng ngủ.', y: 'Hugo không ở ngoài vườn. Bé nghe xem bạn ấy đang làm gì.' },
    { h: 'Which boy is Dan?', vi: 'Bạn nào là Dan?', o: [{ k: 'ban', mu: 1, kinh: 1 }, { k: 'ban' }, { k: 'ban', kinh: 1 }], d: 2, t: o => o.mu ? 'the boy with a hat and glasses' : o.kinh ? 'the boy with glasses and no hat' : 'the boy with no hat and no glasses', g: 'Dan đeo kính và không đội mũ.', y: 'Dan không đội mũ. Bé nghe xem bạn ấy có đeo kính không.' }
  ], q3 = i => Q3[i + 1], o3 = i => q3(i).o[q3(i).d], sai3 = (i, j) => q3(i).o.filter((_, x) => x !== q3(i).d)[j];
  q3(2).g = `Con mèo của Grace màu ${ST.MV[o3(2).m]}.`; q3(2).y = `Mèo màu ${ST.MV[sai3(2, 0).m]} là của Tom. Bé nghe tiếp nhé.`;
  Q3.forEach(q => ST.cau.push({ v: 'k', t: q.h }, { v: 'vi', t: q.vi }));
  const vdo = Q3[0].o;
  dk('nghe3', 3, 'Chọn tranh đúng', {
    vi: 'Bé nghe rồi chọn tranh đúng nhé.', en: 'Listen and tick the box.', nghi: 3500, tung: true, Q3,
    doan: [
      loi('k:Listen and tick the box.', `k:${Q3[0].h}`, `a:Is this ${vdo[0].v} your toy, Nick?`, `b:No, that's my brother's ${vdo[0].v}. My toy's the ${vdo[Q3[0].d].v}.`, `a:Oh! It's a nice ${vdo[Q3[0].d].v}.`, 'k:Can you see the tick? This is an example. Now you listen and tick the box.'),
      loi(`k:${Q3[1].h}`, `a:Would you like an ${q3(0).o[0].v}, Eva?`, `b:No, thank you. I don't like ${q3(0).o[0].v}s.`, 'a:What\'s your favourite fruit?', `b:I like ${q3(0).o[1].v}s, but my favourite fruit is ${o3(0).v}s.`),
      loi(`k:${Q3[2].h}`, `a:Is your phone ${sai3(1, 0).o} the chair, Ben?`, 'b:No, it isn\'t. And it isn\'t in my bag.', `a:Look! There it is! It's ${o3(1).o} the chair.`, 'b:Oh, yes! Thank you.'),
      loi(`k:${Q3[3].h}`, `a:Is the ${sai3(2, 0).m} cat your cat, Grace?`, 'b:No, that\'s Tom\'s cat.', `a:Is your cat ${sai3(2, 1).m}?`, `b:No, it isn't. My cat's ${o3(2).m}.`),
      loi(`k:${Q3[4].h}`, 'a:Where\'s Hugo? Is he playing football?', 'b:No, he isn\'t.', 'a:Is he riding his bike?', 'b:No. He\'s in his bedroom. He\'s reading a book.'),
      loi(`k:${Q3[5].h}`, 'a:Which boy is Dan? Has he got a hat?', `b:No, he hasn't got a hat.`, 'a:Has Dan got glasses?', 'b:Yes, he has. He loves his glasses.')
    ],
    trong: () => ({}), co: (tl, i) => tl[i] != null, lay: (tl, i) => tl[i], giu(tl, v, i) { if (i >= 0) tl[i] = v; },
    dap: i => q3(i).d, dung: (i, v) => v === q3(i).d, chu: (i, v) => `${'ABC'[v]}, ${q3(i).t(q3(i).o[v])}`, giai: i => q3(i).g, goi: i => q3(i).y,
    ui(h, V, m) {
      const ve = () => {
        const q = q3(V.i), vd = V.i < 0, ch = vd ? q.d : V.tl[V.i];
        h.innerHTML = `<div class="st-n3"><div class="st-cau2">${m.thi ? '' : `<button type="button" class="st-loa nho" aria-label="Nghe câu hỏi">${ST_LOA}</button>`}<div><p lang="en">${esc(q.h)}</p>${m.thi ? '' : `<small>${esc(q.vi)}</small>`}</div></div><div class="st-ba">${q.o.map((o, j) => `<button type="button" class="st-abc${ch === j ? ' on' : ''}" data-j="${j}" aria-label="Tranh ${'ABC'[j]}">${ST.veN3(o)}<span><b>${'ABC'[j]}</b><i>${ch === j ? '<svg viewBox="0 0 24 24"><path d="M4 13l5 6L20 5" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</i></span></button>`).join('')}</div></div>`;
        const l = $('.st-loa', h); if (l) l.onclick = () => m.noi([{ v: 'k', t: q.h }, { v: 'vi', t: q.vi }]);
        $$('.st-abc', h).forEach(b => { b.onclick = () => { if (V.i < 0 || !m.thi && V.khoa || b.classList.contains('sai')) return; if (m.thi) Sfx.tap(); m.thu(+b.dataset.j); }; });
      };
      return { ve, toi: ve, sai(v) { const b = $$('.st-abc', h)[v]; if (b) b.classList.add('sai', 'lac'); }, day(i) { $$('.st-abc', h)[q3(i).d].classList.add('sang'); } };
    }
  });

  /* ===== Nghe 4: nghe rồi tô màu ===== */
  const B4 = ST.N4.bong, vd4 = B4[0], b4 = i => B4[i + 1], BUT = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'brown'];
  dk('nghe4', 4, 'Nghe rồi tô màu', {
    vi: 'Bé nghe, chọn bút màu rồi chạm vào quả bóng nhé.', en: 'Listen and colour.', nghi: 6000,
    doan: [
      loi('k:Listen and colour.', 'a:Look at this bedroom. Can you see the balls?', 'b:Yes, I can. Can I colour one?', `a:Yes. Find the ball ${vd4.cho}. Colour it ${vd4.mau}.`, `b:OK. The ball ${vd4.cho} is ${vd4.mau}.`, `k:Can you see the ${vd4.mau} ball? This is an example. Now you listen and colour.`),
      loi(`a:Now look at the ball ${b4(0).cho}.`, 'b:I can see it. What colour?', `a:Colour it ${b4(0).mau}, please.`, `b:OK. ${Hoa(b4(0).mau)}.`),
      loi(`b:There's a ball ${b4(1).cho}. Can I colour that ball?`, `a:Yes, colour it ${b4(1).mau}.`, `b:${Hoa(b4(1).mau)}. I like that colour!`),
      loi('a:Can you see the cat?', `b:Yes, I can. There's a ball ${b4(2).cho}.`, `a:That's right. Colour that ball ${b4(2).mau}.`, `b:A ${b4(2).mau} ball. OK!`),
      loi(`a:Now find the ball ${b4(3).cho}.`, `b:Can I colour it ${b4(3).nham}?`, `a:No, not ${b4(3).nham}. Colour it ${b4(3).mau}, please.`, `b:OK! The ball ${b4(3).cho} is ${b4(3).mau}.`),
      loi('b:Look at the boy. He\'s got a ball in his hands.', 'a:Yes, he has. Would you like to colour it?', `b:Yes, please. Can I colour it ${b4(4).mau}?`, `a:Yes, you can. ${Hoa(b4(4).mau)} is a good colour.`)
    ],
    trong: () => ({}), co: (tl, i) => !!tl[i + 1], lay: (tl, i) => ({ b: i + 1, m: tl[i + 1] }), giu(tl, v) { tl[v.b] = v.m; },
    dap: i => ({ b: i + 1, m: b4(i).mau }), dung: (i, v) => v.b === i + 1 && v.m === b4(i).mau, chu: (i, v) => `the ball ${B4[v.b].cho}: ${v.m}`,
    giai: i => `Quả bóng ${b4(i).vi} màu ${ST.MV[b4(i).mau]}.`, goi: i => `Bé tìm quả bóng ${b4(i).vi}, rồi nghe lại màu nhé.`,
    ui(h, V, m) {
      let but = null; h.innerHTML = `<div class="st-n4"><div class="st-khungtranh"></div><div class="st-but" role="group" aria-label="Bút màu">${BUT.map(t => `<button type="button" data-m="${t}" aria-label="Bút màu ${ST.MV[t]}" style="--m:${ST.M[t]};--d:${ST.pha(t, -.3)}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M31 5q3-3 6 0l6 6q3 3 0 6L19 41 7 29z" fill="var(--m)" stroke="var(--d)" stroke-width="2.4" stroke-linejoin="round"/><path d="M7 29l12 12-13 3q-3 0-2-3z" fill="#FFE3C2" stroke="var(--d)" stroke-width="2.4" stroke-linejoin="round"/><path d="M5 39l4 4-4 1q-2 0-1-2z" fill="var(--m)"/><path d="M28 8l12 12" stroke="var(--d)" stroke-width="2.4"/></svg></button>`).join('')}</div></div>`;
      const K = $('.st-khungtranh', h), ve = () => {
        K.innerHTML = ST.veN4(V.tl); $$('.st-but button', h).forEach(b => b.classList.toggle('on', b.dataset.m === but));
        $$('.st-bong:not(.vd)', K).forEach(g => bam(g, () => { if (!m.thi && V.khoa) return; if (!but) { m.nhan(L.but, 'no'); m.noi([{ v: 'vi', t: L.but }]); return; } if (m.thi) Sfx.tap(); m.nhan(''); m.thu({ b: +g.dataset.i, m: but }); }));
      };
      $$('.st-but button', h).forEach(b => { b.onclick = () => { Sfx.tap(); but = b.dataset.m; m.nhan(''); $$('.st-but button', h).forEach(x => x.classList.toggle('on', x === b)); }; });
      return { ve, toi: ve, sai(v) { const g = $(`.st-bong[data-i="${v.b}"]`, K); if (g) { g.classList.add('lac'); setTimeout(() => g.classList.remove('lac'), 500); } }, day(i) { $(`.st-bong[data-i="${i + 1}"]`, K).classList.add('sang'); const b = $(`.st-but [data-m="${b4(i).mau}"]`, h); b.classList.add('sang'); setTimeout(() => b.classList.remove('sang'), 6000); } };
    }
  });
})();
