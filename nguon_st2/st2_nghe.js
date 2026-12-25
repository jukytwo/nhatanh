/* ===== ST2 · Nghe 1 tới 4, đề số 2 =====
Máy chạy bài nghe (nghe hai lần, chấm, gợi ý, thi) là máy của đề 1, nằm kín trong st_nghe.js và chỉ nhận bộ câu qua đối tượng ST.NG.nghe1.
Ở đây mỗi trường của đối tượng đó thành trường đọc động: màn đang mở là đề 2 (ST.C.de === 2) thì trả bộ câu đề 2, còn lại trả đúng giá trị cũ. */
(() => {
  const D = ST2.D, NG = ST2.NG, mayGoc = ST.P.nghe1.mo, goc = Object.assign({}, ST.NG.nghe1);
  ['vi', 'en', 'nghi', 'tung', 'doan', 'trong', 'co', 'lay', 'giu', 'dap', 'dung', 'chu', 'giai', 'goi', 'ui'].forEach(k => Object.defineProperty(ST.NG.nghe1, k, { configurable: true, enumerable: k in goc, get: () => (ST.C && ST.C.de === 2 && NG[ST.C.P.id] || goc)[k], set: v => { goc[k] = v; } }));
  const SO = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const SOV = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi'];
  const Hoa = t => t.charAt(0).toUpperCase() + t.slice(1), van = t => t.toUpperCase().split('').join(', ') + '.', loi = (...a) => a.map(x => ({ v: x[0], t: x.slice(2) }));
  const LC = { ten: 'Bé chạm vào tên trước nhé.', but: 'Bé chọn một bút màu trước nhé.' }, bam = (e, f) => { e.addEventListener('click', f); e.addEventListener('keydown', k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); f(k); } }); };
  const lac = g => { if (g) { g.classList.add('lac'); setTimeout(() => g.classList.remove('lac'), 500); } };
  const dk = (id, so, ten, Q) => {
    NG[id] = Q; ST2.tu('vi', Q.vi); Q.doan.forEach(d => d.forEach(x => ST2.tu(x.v, x.t))); for (let i = 0; i < 5; i++) { ST2.tu('vi', Q.goi(i)); ST2.tu('vi', Q.giai(i)); }
    ST2.phan({ id, ky: 'nghe', so, ten, cau: 5, lai: true, mo: (h, c) => mayGoc(h, c) });
  };

  /* ===== Nghe 1: nối tên với người ===== */
  const N = D.n1, HOI = N.hoi, VD = N.vd, ng = t => N.nguoi.findIndex(p => p.ten === t), P = t => N.nguoi[ng(t)], gt = p => p.g === 'she' ? 'bạn gái' : 'bạn trai';
  dk('nghe1', 1, 'Nối tên với người', {
    vi: 'Bé nghe, chạm vào tên rồi chạm vào bạn đó nhé.', en: 'Listen and draw lines.', nghi: 5000,
    doan: [
      loi('k:Listen and draw lines.', 'a:Is this a picture of the beach?', 'b:Yes! My friends are in it.', 'a:Who\'s the boy in the boat?', `b:That's Nick. His boat's ${P('Nick').mau[0]}.`, 'k:Can you see the line? This is an example. Now you listen and draw lines.'),
      loi('a:Look at the sea! Who\'s that girl?', 'b:The girl in the sea?', 'a:Yes. She\'s swimming.', 'b:That\'s Eva. She loves swimming!'),
      loi('b:Can you see my friend Tom?', 'a:Is he sitting on a chair?', 'b:No, he isn\'t. Tom\'s fishing.', 'a:Oh yes! I can see him now.'),
      loi(`a:Who's the girl in the ${P('Jill').mau[0]} dress?`, 'b:Has she got a camera?', 'a:Yes, she has. What\'s her name?', 'b:Her name\'s Jill. It\'s a new camera.'),
      loi('b:And there\'s Anna. She\'s got a hat.', `a:Is it a ${N.nguoi[6].mau[0]} hat?`, `b:No. Anna's hat is ${P('Anna').mau[0]}.`, 'a:Oh yes! She\'s eating an ice cream.'),
      loi('a:What\'s that boy doing? The boy on the chair.', 'b:He\'s playing the guitar.', 'a:What\'s his name?', 'b:That\'s Dan. He loves music.')
    ],
    trong: () => ({}), co: (tl, i) => tl[HOI[i]] != null, lay: (tl, i) => tl[HOI[i]],
    giu(tl, v) { for (const k in tl) if (tl[k] === v.p) delete tl[k]; tl[v.t] = v.p; },
    dap: i => ({ t: HOI[i], p: ng(HOI[i]) }), dung: (i, v) => typeof v === 'number' ? v === ng(HOI[i]) : v.t === HOI[i] && v.p === ng(HOI[i]),
    chu(i, v) { const o = typeof v === 'number' ? { t: HOI[i], p: v } : v; return `${o.t}: ${N.nguoi[o.p].ta}`; },
    giai: i => { const p = P(HOI[i]); return `${p.ten} là ${gt(p)} ${p.tv}.`; }, goi: i => { const p = P(HOI[i]); return `Bé tìm tên ${p.ten}, rồi tìm ${gt(p)} ${p.tv}.`; },
    ui(h, V, m) {
      const the = t => `<button type="button" class="st-ten" data-t="${t}" lang="en">${t}</button>`;
      h.innerHTML = `<div class="st-n1"><div class="st-tens">${N.ten.slice(0, 4).map(the).join('')}</div><div class="st-khungtranh">${D.veN1()}</div><div class="st-tens">${N.ten.slice(4).map(the).join('')}</div><svg class="st-day" aria-hidden="true"></svg></div>`;
      const box = $('.st-n1', h), day = $('.st-day', h), tr = $('.st-tranh', h); let chon = null;
      const ve = () => {
        const B = box.getBoundingClientRect(), K = tr.getBoundingClientRect(); if (!B.width) return; day.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`); const f = K.width / tr.viewBox.baseVal.width, noi = Object.assign({ [VD]: ng(VD) }, V.tl);
        $$('.st-ten', h).forEach(b => { b.classList.toggle('on', b.dataset.t === chon); b.classList.toggle('co', noi[b.dataset.t] != null); b.classList.toggle('vd', b.dataset.t === VD); });
        day.innerHTML = Object.entries(noi).map(([t, i]) => { const e = $(`.st-ten[data-t="${t}"]`, h).getBoundingClientRect(), p = N.nguoi[i], tren = e.top < K.top, trai = e.right <= K.left, phai = e.left >= K.right, x1 = (trai ? e.right : phai ? e.left : e.left + e.width / 2) - B.left, y1 = (trai || phai ? e.top + e.height / 2 : tren ? e.bottom : e.top) - B.top, x2 = K.left - B.left + p.dau[0] * f, y2 = K.top - B.top + p.dau[1] * f; return `<g class="${t === VD ? 'vd' : ''}" data-ten="${t}" data-p="${i}"><path class="n" d="M${x1} ${y1}L${x2} ${y2}"/><path d="M${x1} ${y1}L${x2} ${y2}"/><circle cx="${x2}" cy="${y2}" r="6"/></g>`; }).join('');
      };
      $$('.st-ten', h).forEach(b => { b.onclick = () => { if (b.dataset.t === VD || V.khoa && !m.thi) return; Sfx.tap(); chon = chon === b.dataset.t ? null : b.dataset.t; m.nhan(''); ve(); }; });
      $$('.st-ng', h).forEach(g => bam(g, () => { const p = +g.dataset.i; if (N.nguoi[p].ten === VD || V.khoa && !m.thi) return; if (!chon) { m.nhan(LC.ten, 'no'); m.noi([{ v: 'vi', t: LC.ten }]); return; } const t = chon; chon = null; m.thu({ t, p }); ve(); }));
      const ro = new ResizeObserver(ve); ro.observe(box); m.roi(() => ro.disconnect());
      return { ve, toi() { chon = null; $$('.sang', h).forEach(e => e.classList.remove('sang')); ve(); }, sai: v => lac($$('.st-ng', h)[v.p]), day(i) { $$('.st-ng', h)[ng(HOI[i])].classList.add('sang'); $(`.st-ten[data-t="${HOI[i]}"]`, h).classList.add('sang'); } };
    }
  });

  /* ===== Nghe 2: viết tên hoặc con số ===== */
  const B = D.n2, chuan = v => { v = String(v || '').trim().toLowerCase(); const i = SO.indexOf(v); return i > 0 ? String(i) : v; };
  const Q2 = [
    { h: 'What is the boy\'s name?', vi: 'Bạn trai tên là gì?', d: B.ten }, { h: `How old is ${B.ten}?`, vi: `${B.ten} mấy tuổi?`, d: String(B.tuoi) },
    { h: `What is the name of ${B.ten}'s dog?`, vi: 'Con chó tên là gì?', d: B.cho, g: `Con chó của ${B.ten} tên là ${B.cho}.` },
    { h: 'How old is the dog?', vi: 'Con chó mấy tuổi?', d: String(B.choTuoi), g: `Con chó ${SOV[B.choTuoi]} tuổi.` },
    { h: `What is the name of ${B.ten}'s sister?`, vi: `Chị em gái của ${B.ten} tên là gì?`, d: B.chi, g: `Chị em gái của ${B.ten} tên là ${B.chi}.` },
    { h: `What number is ${B.ten}'s classroom?`, vi: `Lớp của ${B.ten} ở phòng số mấy?`, d: String(B.lop), g: `Lớp của ${B.ten} ở phòng số ${SOV[B.lop]}, không phải số ${SOV[B.lopSai]}.` },
    { h: `How many toy cars has ${B.ten} got?`, vi: `${B.ten} có bao nhiêu chiếc ô tô đồ chơi?`, d: String(B.xe), g: `${B.ten} có ${SOV[B.xe]} chiếc ô tô đồ chơi.` }
  ], q2 = i => Q2[i + 2]; Q2.forEach(q => { ST2.tu('k', q.h); ST2.tu('vi', q.vi); });
  dk('nghe2', 2, 'Viết tên và số', {
    vi: 'Bé nghe rồi viết tên hoặc số nhé.', en: 'Listen and write a name or a number.', nghi: 9000, tung: true, Q2,
    doan: [
      loi('k:Listen and write a name or a number.', 'a:Hello! What\'s your name?', `b:My name's ${B.ten}.`, `a:How do you spell ${B.ten}?`, `b:${van(B.ten)}`, 'a:Thank you. And how old are you?', `b:I'm ${SO[B.tuoi]}.`, 'k:Can you see the answers? Now you listen and write a name or a number.'),
      loi(`a:Is this your dog, ${B.ten}?`, `b:Yes, it is. Her name's ${B.cho}.`, 'a:That\'s a nice name! How do you spell it?', `b:${van(B.cho)}`),
      loi(`a:Is ${B.cho} old?`, `b:No, she isn't. She's ${SO[B.choTuoi]}.`, `a:${Hoa(SO[B.choTuoi])}! She's a happy dog.`),
      loi('a:Who\'s that girl?', `b:That's my sister. Her name's ${B.chi}.`, `a:How do you spell ${B.chi}?`, `b:${van(B.chi)}`),
      loi(`a:Is your classroom number ${SO[B.lopSai]}?`, `b:No, that's my sister's classroom. My classroom's number ${SO[B.lop]}.`, `a:Number ${SO[B.lop]}. OK!`),
      loi('a:Have you got a lot of toys?', `b:Yes! I've got ${SO[B.xe]} toy cars.`, `a:${Hoa(SO[B.xe])} cars! Wow!`)
    ],
    trong: () => ({}), co: (tl, i) => !!tl[i], lay: (tl, i) => tl[i] || '', giu(tl, v, i) { if (i >= 0) tl[i] = v; },
    dap: i => q2(i).d, dung: (i, v) => chuan(v) === chuan(q2(i).d), chu: (i, v) => Hoa(String(v).toLowerCase()), giai: i => q2(i).g,
    goi: i => /^\d+$/.test(q2(i).d) ? 'Bé nghe lại con số nhé.' : 'Bé nghe lại từng chữ cái nhé.',
    ui(h, V, m) {
      const ph = (t, k) => `<button type="button" class="st-phim${k}" data-c="${t}" lang="en">${t}</button>`;
      h.innerHTML = `<div class="st-n2"><div class="st-khungtranh">${D.veN2()}</div><div class="st-hoi2"></div><div class="st-bp">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(t => ph(t, ' chu')).join('')}${'1234567890'.split('').map(t => ph(t, ' so')).join('')}<button type="button" class="st-phim doi" aria-label="Đổi chữ và số"><span class="chu">123</span><span class="so">ABC</span></button><button type="button" class="st-phim xoa" data-c="<" aria-label="Xoá"><svg viewBox="0 0 28 20" aria-hidden="true"><path d="M9 2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9l-8-8z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M13 6.5l7 7M20 6.5l-7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div></div>`;
      const gui = m.thi ? null : stEl('<button type="button" class="btn st-gui">Kiểm tra</button>'), bp = $('.st-bp', h), doi = laSo => { bp.classList.toggle('so', laSo); }, hoi = $('.st-hoi2', h); let go = '', khung = 0, mo = '';
      const ve = () => {
        const vd = V.i < 0; if (vd) hoi.innerHTML = Q2.slice(0, 2).map(q => `<div class="st-vd2"><p lang="en">${esc(q.h)}</p>${m.thi ? '' : `<small>${esc(q.vi)}</small>`}<b lang="en">${esc(q.d)}</b></div>`).join('');
        else { const q = q2(V.i), chu = go.charAt(0) + go.slice(1).toLowerCase(); hoi.innerHTML = `<div class="st-cau2">${m.thi ? '' : `<button type="button" class="st-loa nho" aria-label="Nghe câu hỏi">${ST_LOA}</button>`}<div><p lang="en">${esc(q.h)}</p>${m.thi ? '' : `<small>${esc(q.vi)}</small>`}</div></div><div class="st-o" lang="en" aria-label="Câu trả lời">${khung ? Array.from({ length: Math.max(khung, chu.length) }, (_, j) => `<i class="${chu[j] ? '' : 'mo'}">${chu[j] || mo[j] || ''}</i>`).join('') : `<span>${esc(chu)}</span><u></u>`}</div>`; const l = $('.st-loa', hoi); if (l) l.onclick = () => m.noi([{ v: 'k', t: q.h }, { v: 'vi', t: q.vi }]); }
        h.firstElementChild.classList.toggle('mau', vd); if (gui) gui.disabled = !go;
      };
      $('.doi', bp).onclick = () => { Sfx.tap(); doi(!bp.classList.contains('so')); };
      $$('.st-phim[data-c]', h).forEach(b => { b.onclick = () => { if (V.i < 0 || !m.thi && V.khoa) return; const t = b.dataset.c; Sfx.tap(); if (t === '<') go = go.slice(0, -1); else if (go.length < 10) go += t; if (m.thi) m.thu(go); ve(); }; });
      if (gui) gui.onclick = () => { if (go) m.thu(go); };
      return { ve, nut: gui, toi(i) { doi(i >= 0 && !/name/.test(q2(i).h)); go = i >= 0 ? String(V.tl[i] || '').toUpperCase() : ''; khung = 0; mo = ''; ve(); }, sai() { khung = q2(V.i).d.length; go = ''; const o = $('.st-o', h); if (o) o.classList.add('lac'); setTimeout(ve, 450); }, day(i) { mo = q2(i).d; } };
    }
  });

  /* ===== Nghe 3: chọn tranh A, B, C. t: tả tranh bằng tiếng Anh, g: giải thích, y: gợi ý ===== */
  const Q3 = [
    { h: 'Which is Lucy\'s bag?', vi: 'Cái cặp nào của Lucy?', o: [{ k: 'cap', m: 'red' }, { k: 'cap', m: 'yellow' }, { k: 'cap', m: 'green' }], d: 2, t: o => `the ${o.m} bag` },
    { h: 'What would Tom like to drink?', vi: 'Tom muốn uống gì?', o: [{ k: 'uong', v: 'water' }, { k: 'uong', v: 'milk' }, { k: 'uong', v: 'juice' }], d: 0, t: o => o.v === 'juice' ? 'orange juice' : o.v, g: 'Tom không uống sữa, cũng không uống nước cam. Tom muốn uống nước lọc.', y: 'Tom không uống sữa. Bé nghe tiếp nhé.' },
    { h: 'Where is Eva\'s teddy bear?', vi: 'Gấu bông của Eva ở đâu?', o: [{ k: 'gau', o: 'on' }, { k: 'gau', o: 'under' }, { k: 'gau', o: 'in' }], d: 2, t: o => o.o === 'in' ? 'in the box' : `${o.o} the bed`, g: 'Gấu bông của Eva ở trong hộp.', y: 'Gấu bông không ở trên giường. Bé nghe tiếp xem nó ở đâu.' },
    { h: 'What is Ann wearing?', vi: 'Ann đang mặc gì?', o: [{ k: 'mac', v: 'dress' }, { k: 'mac', v: 'jeans' }, { k: 'mac', v: 'skirt' }], d: 1, t: o => o.v === 'dress' ? 'a dress' : `${o.v === 'skirt' ? 'a skirt' : 'jeans'} and a T-shirt`, g: 'Ann mặc quần bò và áo phông.', y: 'Hôm nay Ann không mặc váy liền. Bé nghe tiếp nhé.' },
    { h: 'What is Grandpa doing?', vi: 'Ông đang làm gì?', o: [{ k: 'ong', v: 'sleeping' }, { k: 'ong', v: 'tv' }, { k: 'ong', v: 'painting' }], d: 0, t: o => ({ sleeping: 'sleeping', tv: 'watching TV', painting: 'painting a picture' }[o.v]), g: 'Ông đang ngủ trên ghế bành.', y: 'Ông không xem ti vi. Bé nghe xem ông đang làm gì.' },
    { h: 'Which is Ben\'s monster?', vi: 'Con quái vật nào của Ben?', o: [{ k: 'quai', m: 'green', mat: 2 }, { k: 'quai', m: 'green', mat: 3 }, { k: 'quai', m: 'purple', mat: 3 }], d: 1, t: o => `the ${o.m} monster with ${SO[o.mat]} eyes`, g: 'Quái vật của Ben màu xanh lá và có ba mắt.', y: 'Quái vật của Ben màu xanh lá. Bé nghe xem nó có mấy mắt.' }
  ], q3 = i => Q3[i + 1], o3 = q => q.o[q.d]; Q3.forEach(q => { ST2.tu('k', q.h); ST2.tu('vi', q.vi); });
  dk('nghe3', 3, 'Chọn tranh đúng', {
    vi: 'Bé nghe rồi chọn tranh đúng nhé.', en: 'Listen and tick the box.', nghi: 3500, tung: true, Q3,
    doan: [
      loi('k:Listen and tick the box.', `k:${Q3[0].h}`, `a:Is the ${Q3[0].o[0].m} bag your bag, Lucy?`, `b:No, that's my sister's bag. My bag's ${o3(Q3[0]).m}.`, `a:Oh! It's a nice ${o3(Q3[0]).m} bag.`, 'k:Can you see the tick? This is an example. Now you listen and tick the box.'),
      loi(`k:${Q3[1].h}`, 'a:Would you like some milk, Tom?', 'b:No, thank you.', 'a:Would you like some orange juice?', 'b:No, thank you. Can I have some water, please?', 'a:Yes! Here\'s your water.'),
      loi(`k:${Q3[2].h}`, 'a:Is your teddy bear on the bed, Eva?', 'b:No, it isn\'t. And it isn\'t under the bed.', 'a:Look! It\'s in the box!', 'b:Oh, yes! Thank you.'),
      loi(`k:${Q3[3].h}`, 'a:Is Ann wearing a dress today?', 'b:No, she isn\'t.', 'a:Is she wearing a skirt?', 'b:No. She\'s wearing jeans and a T-shirt.'),
      loi(`k:${Q3[4].h}`, 'a:Where\'s Grandpa? Is he watching TV?', 'b:No, he isn\'t.', 'a:Is he painting a picture?', 'b:No. He\'s in his armchair. He\'s sleeping!'),
      loi(`k:${Q3[5].h}`, 'a:Is your monster purple, Ben?', `b:No, it isn't. My monster's ${o3(Q3[5]).m}.`, `a:Has it got ${SO[Q3[5].o[0].mat]} eyes?`, `b:No. It's got ${SO[o3(Q3[5]).mat]} eyes!`)
    ],
    trong: () => ({}), co: (tl, i) => tl[i] != null, lay: (tl, i) => tl[i], giu(tl, v, i) { if (i >= 0) tl[i] = v; },
    dap: i => q3(i).d, dung: (i, v) => v === q3(i).d, chu: (i, v) => `${'ABC'[v]}, ${q3(i).t(q3(i).o[v])}`, giai: i => q3(i).g, goi: i => q3(i).y,
    ui(h, V, m) {
      const ve = () => {
        const q = q3(V.i), vd = V.i < 0, ch = vd ? q.d : V.tl[V.i];
        h.innerHTML = `<div class="st-n3"><div class="st-cau2">${m.thi ? '' : `<button type="button" class="st-loa nho" aria-label="Nghe câu hỏi">${ST_LOA}</button>`}<div><p lang="en">${esc(q.h)}</p>${m.thi ? '' : `<small>${esc(q.vi)}</small>`}</div></div><div class="st-ba">${q.o.map((o, j) => `<button type="button" class="st-abc${ch === j ? ' on' : ''}" data-j="${j}" aria-label="Tranh ${'ABC'[j]}">${D.veN3(o)}<span><b>${'ABC'[j]}</b><i>${ch === j ? '<svg viewBox="0 0 24 24"><path d="M4 13l5 6L20 5" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</i></span></button>`).join('')}</div></div>`;
        const l = $('.st-loa', h); if (l) l.onclick = () => m.noi([{ v: 'k', t: q.h }, { v: 'vi', t: q.vi }]);
        $$('.st-abc', h).forEach(b => { b.onclick = () => { if (V.i < 0 || !m.thi && V.khoa || b.classList.contains('sai')) return; if (m.thi) Sfx.tap(); m.thu(+b.dataset.j); }; });
      };
      return { ve, toi: ve, sai(v) { const b = $$('.st-abc', h)[v]; if (b) b.classList.add('sai', 'lac'); }, day(i) { $$('.st-abc', h)[q3(i).d].classList.add('sang'); } };
    }
  });

  /* ===== Nghe 4: nghe rồi tô màu các con chim ===== */
  const C4 = D.n4.bong, vd4 = C4[0], b4 = i => C4[i + 1], BUT = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'brown'];
  dk('nghe4', 4, 'Nghe rồi tô màu', {
    vi: 'Bé nghe, chọn bút màu rồi chạm vào con chim nhé.', en: 'Listen and colour.', nghi: 6000,
    doan: [
      loi('k:Listen and colour.', 'a:Look at this garden. Can you see the birds?', 'b:Yes, I can. Can I colour one?', `a:Yes. Find the bird ${vd4.cho}. Colour it ${vd4.mau}.`, `b:OK. The bird ${vd4.cho} is ${vd4.mau}.`, `k:Can you see the ${vd4.mau} bird? This is an example. Now you listen and colour.`),
      loi('a:Can you see the car?', `b:Yes, I can. There's a bird ${b4(0).cho}.`, `a:That's right. Colour that bird ${b4(0).mau}, please.`, `b:OK. A ${b4(0).mau} bird.`),
      loi(`b:Look! There's a bird ${b4(1).cho}. What colour?`, `a:Colour it ${b4(1).mau}, please.`, `b:${Hoa(b4(1).mau)}! I love that colour.`),
      loi(`a:Now find the bird ${b4(2).cho}.`, 'b:I can see it. Can I colour it?', `a:Yes. Colour it ${b4(2).mau}.`, `b:OK. The bird ${b4(2).cho} is ${b4(2).mau}.`),
      loi('b:There\'s a duck in the garden, and there\'s a bird next to it.', `a:That's right. Colour the bird ${b4(3).cho}.`, `b:Can I colour it ${b4(3).nham}?`, `a:No, not ${b4(3).nham}. Colour it ${b4(3).mau}, please.`),
      loi('a:Look at the boy. There\'s a bird on his hat!', `b:That's funny! Can I colour it ${b4(4).mau}?`, `a:Yes, you can. ${Hoa(b4(4).mau)} is a good colour.`)
    ],
    trong: () => ({}), co: (tl, i) => !!tl[i + 1], lay: (tl, i) => ({ b: i + 1, m: tl[i + 1] }), giu(tl, v) { tl[v.b] = v.m; },
    dap: i => ({ b: i + 1, m: b4(i).mau }), dung: (i, v) => v.b === i + 1 && v.m === b4(i).mau, chu: (i, v) => `the bird ${C4[v.b].cho}: ${v.m}`,
    giai: i => `Con chim ${b4(i).vi} có màu ${ST.MV[b4(i).mau]}.`, goi: i => `Bé tìm con chim ${b4(i).vi}, rồi nghe lại màu nhé.`,
    ui(h, V, m) {
      let but = null; h.innerHTML = `<div class="st-n4"><div class="st-khungtranh"></div><div class="st-but" role="group" aria-label="Bút màu">${BUT.map(t => `<button type="button" data-m="${t}" aria-label="Bút màu ${ST.MV[t]}" style="--m:${ST.M[t]};--d:${ST.pha(t, -.3)}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M31 5q3-3 6 0l6 6q3 3 0 6L19 41 7 29z" fill="var(--m)" stroke="var(--d)" stroke-width="2.4" stroke-linejoin="round"/><path d="M7 29l12 12-13 3q-3 0-2-3z" fill="#FFE3C2" stroke="var(--d)" stroke-width="2.4" stroke-linejoin="round"/><path d="M5 39l4 4-4 1q-2 0-1-2z" fill="var(--m)"/><path d="M28 8l12 12" stroke="var(--d)" stroke-width="2.4"/></svg></button>`).join('')}</div></div>`;
      const K = $('.st-khungtranh', h), ve = () => {
        K.innerHTML = D.veN4(V.tl); $$('.st-but button', h).forEach(b => b.classList.toggle('on', b.dataset.m === but));
        $$('.st-bong:not(.vd)', K).forEach(g => bam(g, () => { if (!m.thi && V.khoa) return; if (!but) { m.nhan(LC.but, 'no'); m.noi([{ v: 'vi', t: LC.but }]); return; } if (m.thi) Sfx.tap(); m.nhan(''); m.thu({ b: +g.dataset.i, m: but }); }));
      };
      $$('.st-but button', h).forEach(b => { b.onclick = () => { Sfx.tap(); but = b.dataset.m; m.nhan(''); $$('.st-but button', h).forEach(x => x.classList.toggle('on', x === b)); }; });
      return { ve, toi: ve, sai: v => lac($(`.st-bong[data-i="${v.b}"]`, K)), day(i) { $(`.st-bong[data-i="${i + 1}"]`, K).classList.add('sang'); const b = $(`.st-but [data-m="${b4(i).mau}"]`, h); b.classList.add('sang'); setTimeout(() => b.classList.remove('sang'), 6000); } };
    }
  });
})();
