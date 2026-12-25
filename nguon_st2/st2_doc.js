/* ===== ST2 · Đọc viết 1 tới 5, đề số 2. Khung chạy (hỏi, chấm, gợi ý, thi) là STB.chay của đề 1; ở đây là câu hỏi và cách bày từng phần ===== */
(() => {
  const D = ST2.D, SO = STB.SO, SOV = STB.SO_VI, vi = t => ST2.tu('vi', t), en = t => ST2.tu('k', t), dk = o => ST2.phan(Object.assign({ ky: 'doc', lai: true }, o));
  const dau = d => d ? '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 25l10 11 20-24" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 12l24 24M36 12L12 36" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';
  /* hàng câu có loa ở đầu, và hai nút trả lời to */
  const loa = (el, K, ds) => { const l = STB.loaCau(K, ds); if (l) el.querySelector('.st-b-hc').prepend(l); };
  const haiNut = (el, K, ds) => ds.forEach(([v, ten, cls, nhan]) => { const b = STB.chuNut(ten, () => K.tra(v), `st-b-dau to ${cls}`, nhan); b.dataset.v = v === true ? 1 : v === false ? 0 : v; if (K.v === v && (K.thi || K.khoa)) b.classList.add('chon'); if (!K.khoa && K.sai === v) b.classList.add('mo'); b.setAttribute('aria-pressed', K.v === v); b.disabled = K.khoa; el.querySelector('.st-b-hai2').appendChild(b); });

  /* ================= Đọc viết 1: dấu tích hay dấu chéo ================= */
  const T = { egg: ['an egg', 'quả trứng'], chair: ['a chair', 'cái ghế'], bed: ['a bed', 'cái giường'], jeans: ['jeans', 'chiếc quần bò'], skirt: ['a skirt', 'chiếc chân váy'], camera: ['a camera', 'cái máy ảnh'], glasses: ['glasses', 'cái kính'], watermelon: ['a watermelon', 'miếng dưa hấu'], coconut: ['a coconut', 'quả dừa'], crocodile: ['a crocodile', 'con cá sấu'] };
  const noi = k => /^an? /.test(T[k][0]) ? `This is ${T[k][0]}.` : `These are ${T[k][0]}.`, cau = (hinh, k) => ({ hinh, noi: k, t: noi(k), dung: hinh === k });
  const VD1 = [cau('egg', 'egg'), cau('chair', 'bed')], Q1 = [cau('jeans', 'skirt'), cau('camera', 'camera'), cau('glasses', 'glasses'), cau('watermelon', 'coconut'), cau('crocodile', 'crocodile')];
  const DE1 = 'Bé đọc câu và nhìn tranh. Câu đúng thì chọn dấu tích, câu sai thì chọn dấu chéo.'; vi(DE1);
  Q1.forEach(q => { q.gt = vi(q.dung ? `Trong tranh là ${T[q.hinh][1]}, nên câu này đúng.` : `Trong tranh là ${T[q.hinh][1]}, không phải ${T[q.noi][1]}.`); q.goi = vi(`Câu này nói về ${T[q.noi][1]}. Bé nhìn lại tranh nhé.`); q.doc = en(q.t); q.dich = en(noi(q.hinh)); });
  dk({ id: 'doc1', so: 1, ten: 'Dấu tích hay dấu chéo', cau: Q1.length, mo(h, c) {
    STB.chay(h, c, Q1.length, {
      de: DE1, en: 'Look and read. Put a tick or a cross in the box.',
      vd: el => { el.className += ' hai'; VD1.forEach(q => el.appendChild(STB.el(`${D.hinh(q.hinh)}<p class="st-b-cau">${STB.anh(q.t)}</p><span class="st-b-dau ${q.dung ? 'dg' : 'sa'}">${dau(q.dung)}</span>`, 'st-b-vd1'))); },
      ve(i, el, K) {
        const q = Q1[i]; el.innerHTML = `<div class="st-b-hinh">${D.hinh(q.hinh)}</div><div class="st-b-p"><div class="st-b-hc"><p class="st-b-cau">${STB.anh(q.t)}</p></div><div class="st-b-hai2"></div></div>`;
        loa(el, K, q.doc); haiNut(el, K, [[true, dau(true), 'dg', 'Dấu tích, câu đúng'], [false, dau(false), 'sa', 'Dấu chéo, câu sai']]);
      },
      dung: (i, v) => v === Q1[i].dung, chu: (i, v) => v ? '✓' : '✗', da: i => Q1[i].dung ? '✓' : '✗', gt: i => Q1[i].gt, goi: i => [...Q1[i].goi, ...Q1[i].doc], dich: i => Q1[i].dich, dapV: i => Q1[i].dung, trong: v => v !== true && v !== false
    });
  } });

  /* ================= Đọc viết 2: yes hoặc no, đáp án tính từ ST2.D.lop ================= */
  const P = D.lop, TV = { door: 'Cửa ra vào', books: 'quyển sách', fish: 'con cá', house: 'ngôi nhà', table: 'Trên bàn', bookcase: 'giá sách' };
  const VD2 = [{ t: 'The clock is on the wall.', dung: P.clock.o.join() === 'on,wall' }, { t: 'The teacher is a man.', dung: P.teacher.la === 'man' }];
  const Q2 = [
    { t: 'There are four books on the table.', dung: P.books.so === 4, goi: 'Bé đếm số quyển sách trên bàn nhé.', gt: `${TV.table} có ${SOV[P.books.so]} ${TV.books}.`, kh: [223, 216, 78, 24] },
    { t: 'The door is green.', dung: P.door.mau === 'green', goi: 'Bé nhìn màu của cửa ra vào nhé.', gt: `${TV.door} trong tranh ${STB.MAU_VI[P.door.mau]}.`, kh: [44, 141, 42, 74] },
    { t: 'The boy is painting a house.', dung: P.boy.ve === 'house', goi: 'Bé nhìn xem bạn trai đang vẽ gì nhé.', gt: `Bạn trai đang vẽ ${TV[P.boy.ve]}.`, kh: [44, 250, 42, 36] },
    { t: 'The girl has got glasses.', dung: P.girl.co === 'glasses', goi: 'Bé nhìn mặt bạn gái nhé.', gt: 'Bạn gái đeo kính.', kh: [336, 242, 32, 30] },
    { t: 'The teddy bear is on the bookcase.', dung: P['teddy bear'].o.join() === 'on,bookcase', goi: 'Bé tìm gấu bông trong tranh nhé.', gt: `Gấu bông ngồi trên ${TV.bookcase}.`, kh: [354, 86, 32, 36] }
  ];
  Q2.forEach(q => { q.gt = vi(q.gt); q.goi = vi(q.goi); q.doc = en(q.t); });
  const DE2 = 'Bé nhìn tranh rồi đọc câu. Đúng thì chọn yes, sai thì chọn no.'; vi(DE2);
  dk({ id: 'doc2', so: 2, ten: 'Đúng hay sai: yes, no', cau: Q2.length, mo(h, c) {
    STB.chay(h, c, Q2.length, {
      de: DE2, en: 'Look and read. Write yes or no.',
      vd: el => { el.innerHTML = D.canh('lop') + `<div>${VD2.map(q => `<div class="st-b-vd2"><p class="st-b-cau">${STB.anh(q.t)}</p><b class="st-b-yn ${q.dung ? 'dg' : 'sa'}" lang="en">${q.dung ? 'yes' : 'no'}</b></div>`).join('')}</div>`; },
      ve(i, el, K) {
        const q = Q2[i], vong = !K.thi && K.sai != null ? `<ellipse class="st-b-vong" cx="${q.kh[0]}" cy="${q.kh[1]}" rx="${q.kh[2]}" ry="${q.kh[3]}"/>` : '';
        el.innerHTML = `<div class="st-b-hinh lon">${D.canh('lop', null, vong)}</div><div class="st-b-p"><div class="st-b-hc"><p class="st-b-cau">${STB.anh(q.t)}</p></div><div class="st-b-hai2"></div></div>`;
        loa(el, K, q.doc); haiNut(el, K, [['yes', 'yes', 'chu dg'], ['no', 'no', 'chu sa']]); el.querySelectorAll('.st-b-hai2 button').forEach(b => { b.lang = 'en'; });
      },
      dung: (i, v) => v === (Q2[i].dung ? 'yes' : 'no'), chu: (i, v) => v, da: i => Q2[i].dung ? 'yes' : 'no', gt: i => Q2[i].gt, goi: i => [...Q2[i].goi, ...Q2[i].doc], dich: i => Q2[i].dung ? Q2[i].doc : [], dapV: i => Q2[i].dung ? 'yes' : 'no'
    });
  } });

  /* ================= Đọc viết 3: ghép chữ cái ================= */
  const W3 = [['skirt', 'tkrsi', 'chiếc chân váy'], ['hat', 'tha', 'cái mũ'], ['sock', 'ksoc', 'chiếc tất'], ['dress', 'sersd', 'chiếc váy liền'], ['jacket', 'ketacj', 'chiếc áo khoác'], ['handbag', 'gbahdna', 'cái túi xách']];
  const Q3 = W3.slice(1).map(([w, x, v]) => ({ w, x, v, doc: en(cap(w) + '.'), gt: vi(`Đây là ${v}.`), goi: vi(STB.NOI.nghe) })), DE3 = 'Bé nhìn tranh rồi chạm vào các chữ cái để ghép thành từ đúng.'; vi(DE3);
  const chu3 = (i, v) => (v || []).map(k => Q3[i].x[k]).join(''), xep = i => { const q = Q3[i], d = []; for (const k of q.w) d.push(q.x.split('').findIndex((y, t) => y === k && !d.includes(t))); return d; };
  dk({ id: 'doc3', so: 3, ten: 'Ghép chữ cái thành từ', cau: Q3.length, mo(h, c) {
    const o = {
      de: DE3, en: 'Look at the pictures. Look at the letters. Write the words.',
      vd: el => { el.className += ' doc'; const [w, x] = W3[0]; el.innerHTML = D.hinh(w) + `<div class="st-b-o xong" lang="en">${w.split('').map(k => `<span class="day">${k}</span>`).join('')}</div><div class="st-b-chu nho" lang="en">${x.split('').map(k => `<span class="st-b-t dung">${k}</span>`).join('')}</div>`; },
      ve(i, el, K) {
        const q = Q3[i], v = Array.isArray(K.v) ? K.v : [], giu = !K.thi && K.sai ? 1 : 0; el.innerHTML = `<div class="st-b-hinh">${D.hinh(q.w)}</div><div class="st-b-p"></div>`; const p = el.querySelector('.st-b-p');
        const khung = STB.el(q.w.split('').map((_, j) => v[j] == null ? '<span></span>' : `<span class="day">${q.x[v[j]]}</span>`).join(''), 'st-b-o' + (K.dung ? ' xong' : K.dap ? ' dap' : '')); khung.lang = 'en'; khung.setAttribute('aria-label', `Bé đã ghép: ${chu3(i, v) || 'chưa có chữ nào'}`); p.appendChild(khung);
        const lai = () => { el.innerHTML = ''; o.ve(i, el, K); }, them = k => { const w = v.concat(k); Sfx.tap(); if (w.length === q.w.length && !K.thi) return K.tra(w); K.dat(w); lai(); }, bot = () => { if (v.length <= giu) return; Sfx.tap(); K.dat(v.slice(0, -1)); lai(); };
        const t = STB.el('', 'st-b-chu'); t.lang = 'en'; q.x.split('').forEach((k, j) => { const b = STB.chuNut(k, () => { if (!K.khoa && !v.includes(j)) them(j); }, 'st-b-t' + (v.includes(j) ? ' dung' : ''), 'Chữ ' + k); b.dataset.j = j; b.disabled = K.khoa || v.includes(j); t.appendChild(b); }); if (!K.khoa) p.appendChild(t);
        const ph = STB.el('', 'st-b-phu'); if (!K.khoa) ph.appendChild(STB.chuNut('Xoá một chữ', bot, 'btn white sm')); if (K.sai != null || K.khoa) { const l = STB.loaCau(K, q.doc); if (l) ph.appendChild(l); } p.appendChild(ph);
        K.phim(e => { if (K.khoa || e.ctrlKey || e.metaKey) return; if (e.key === 'Backspace') { e.preventDefault(); bot(); } else { const j = q.x.split('').findIndex((k, z) => k === e.key.toLowerCase() && !v.includes(z)); if (j >= 0) them(j); } });
      },
      sauSai: i => xep(i).slice(0, 1),
      dung: (i, v) => chu3(i, v) === Q3[i].w, chu: chu3, da: i => Q3[i].w, gt: i => Q3[i].gt, goi: i => [...Q3[i].goi, ...Q3[i].doc], dich: i => Q3[i].doc, dapV: xep, trong: v => !Array.isArray(v) || !v.length
    };
    STB.chay(h, c, Q3.length, o);
  } });

  /* ================= Đọc viết 4: bài đọc về con chó. Số trong bài là thứ tự chỗ trống, 0 là chỗ mẫu ================= */
  const B4 = [
    ["I'm a small, brown animal. I've got four legs and a long ", 0, '.'],
    ['I live in a ', 1, ' with a mum, a dad, a boy and a girl. I eat ', 2, ' and I drink ', 3, '.'],
    ["I can't read or write, but I can run! The boy kicks a ", 4, ' and I get it. At night, I sleep on his ', 5, '.'],
    ['What am I? I am a dog!']
  ];
  const W4 = ['tail', 'house', 'meat', 'water', 'ball', 'bed'], HOP = ['lamp', 'ball', 'water', 'house', 'tail', 'guitar', 'bed', 'meat'];
  const X4 = {
    house: ['Con chó sống trong một ngôi nhà.', 'Con chó sống ở đâu nhỉ?', 'I live in a house with a mum, a dad, a boy and a girl.'], meat: ['Con chó ăn thịt.', 'Con chó ăn gì nhỉ?', 'I eat meat and I drink water.'], water: ['Con chó uống nước.', 'Con chó uống gì nhỉ?', 'I eat meat and I drink water.'],
    ball: ['Bạn trai đá quả bóng, con chó chạy theo nhặt.', 'Bạn trai đá cái gì nhỉ?', 'The boy kicks a ball and I get it.'], bed: ['Ban đêm con chó ngủ trên giường của bạn trai.', 'Con chó ngủ trên cái gì nhỉ?', 'At night, I sleep on his bed.']
  };
  const Q4 = W4.slice(1).map(w => ({ w, gt: vi(X4[w][0]), goi: vi(X4[w][1]), doc: en(X4[w][2]) })), DE4 = 'Bé đọc bài về con chó rồi chọn từ trong hộp cho mỗi chỗ trống.'; vi(DE4);
  dk({ id: 'doc4', so: 4, ten: 'Chọn từ điền vào bài', cau: Q4.length, mo(h, c) {
    STB.chay(h, c, Q4.length, {
      de: DE4, en: 'Read this. Choose a word from the box.', cuon: h => { const n = h.querySelector('.st-b-lo.nay'); if (n) n.scrollIntoView({ block: 'center' }); },
      vd: el => { el.className += ' doc'; el.innerHTML = D.hinh('dog') + `<div class="st-b-doan" lang="en"><p>I've got four legs and a long <b class="st-b-lo vd">${W4[0]}</b></p></div><div class="st-b-tu mot"><span class="st-b-w">${D.hinh(W4[0])}<b lang="en">${W4[0]}</b></span></div>`; },
      ve(i, el, K) {
        const lo = x => x === 0 ? `<b class="st-b-lo vd">${W4[0]}</b>` : `<button type="button" class="st-b-lo${x - 1 === i ? ' nay' : ''}${K.all[x - 1] ? ' day' : ''}${x - 1 === i && K.dung ? ' xong' : ''}${x - 1 === i && K.dap ? ' dap' : ''}" data-lo="${x - 1}" aria-label="Chỗ trống ${x}${K.all[x - 1] ? ', ' + K.all[x - 1] : ''}"><i>${x}</i>${esc(K.all[x - 1] || '')}</button>`;
        el.innerHTML = `<div class="st-b-doc4"><div class="st-b-voi">${D.hinh('dog', 'Con chó')}</div><div class="st-b-doan" lang="en">${B4.map(b => `<p>${b.map(x => typeof x === 'number' ? lo(x) : esc(x)).join('')}</p>`).join('')}</div></div><div class="st-b-p"><div class="st-b-tu"></div></div>`;
        el.querySelectorAll('[data-lo]').forEach(b => { b.onclick = () => K.di(+b.dataset.lo); if (!K.thi) b.tabIndex = -1; });
        const t = el.querySelector('.st-b-tu');
        HOP.forEach(w => { const da = w === W4[0] || K.all.some((v, j) => v === w && j !== i), b = STB.chuNut(`${D.hinh(w)}<b lang="en">${w}</b>`, () => K.tra(w), 'st-b-w' + (da ? ' da' : '') + (K.v === w && (K.thi || K.khoa) ? ' chon' : '') + (!K.khoa && K.sai === w ? ' mo' : '')); b.dataset.w = w; b.disabled = K.khoa || w === W4[0]; b.setAttribute('aria-pressed', K.v === w); t.appendChild(b); });
        const l = STB.loaCau(K, Q4[i].doc); if (l && K.khoa) el.querySelector('.st-b-p').appendChild(l);
      },
      sauSai: () => null,
      dung: (i, v) => v === Q4[i].w, chu: (i, v) => v, da: i => Q4[i].w, gt: i => Q4[i].gt, goi: i => Q4[i].goi, dich: i => Q4[i].doc, dapV: i => Q4[i].w
    });
  } });

  /* ================= Đọc viết 5: ba tranh con khỉ và chiếc mũ, đáp án lấy từ ST2.D.mu ================= */
  const S = D.mu, VD5 = [{ q: 'Where are the people?', t: 'at the ', w: S[0].noi }, { q: 'How many children are there?', t: '', w: SO[S[0].tre] }];
  const Q5 = [
    { tr: 0, q: "What is on Grandpa's head?", t: 'a ', w: S[0].dau, goi: 'Bé nhìn xem ông đội gì trên đầu nhé.', gt: 'Ông đội một chiếc mũ trên đầu.' },
    { tr: 1, q: 'What animal is in the tree?', t: 'a ', w: S[1].con, goi: 'Bé nhìn xem con gì đang ở trên cây nhé.', gt: 'Con khỉ đang ở trên cây.' },
    { tr: 1, q: "What colour is the girl's dress?", t: '', w: S[1].vay, goi: 'Bé nhìn màu váy của bạn gái rồi viết tên màu nhé.', gt: `Váy của bạn gái màu ${ST.MV[S[1].vay]}.` },
    { tr: 2, q: 'Where are the bananas now?', t: 'in the ', w: S[2].cho, goi: 'Bé nhìn xem những quả chuối nằm trong cái gì nhé.', gt: 'Những quả chuối ở trong chiếc thuyền.' },
    { tr: 2, q: 'How many bananas are there?', t: '', w: SO[S[2].chuoi], goi: 'Bé đếm số quả chuối rồi viết số bằng chữ nhé.', gt: `Có ${SOV[S[2].chuoi]} quả chuối.` }
  ];
  Q5.forEach(q => { q.goi = vi(q.goi); q.gt = vi(q.gt); q.hoi = en(q.q); q.dich = en(cap(`${q.t}${q.w}.`)); });
  const DE5 = 'Bé xem tranh, đọc câu hỏi rồi viết một từ vào chỗ trống.'; vi(DE5);
  dk({ id: 'doc5', so: 5, ten: 'Xem tranh, viết một từ', cau: Q5.length, mo(h, c) {
    const o = {
      de: DE5, en: 'Look at the pictures and read the questions. Write one-word answers.',
      vd: el => { el.innerHTML = D.canh('mu', 0) + `<div>${VD5.map(q => `<div class="st-b-vd5"><p class="st-b-cau">${STB.anh(q.q)}</p><p class="st-b-dong" lang="en">${esc(q.t)}<b>${q.w}</b></p></div>`).join('')}</div>`; },
      ve(i, el, K) {
        const q = Q5[i], v = K.v || '', giu = !K.thi && K.sai ? 1 : 0, MAX = 12;
        el.innerHTML = `<div class="st-b-hinh lon"><div class="st-b-ba">${[0, 1, 2].map(j => `<i class="${j === q.tr ? 'nay' : ''}">${j + 1}</i>`).join('')}</div>${D.canh('mu', q.tr)}</div><div class="st-b-p"><div class="st-b-hc"><p class="st-b-cau">${STB.anh(q.q)}</p></div><p class="st-b-dong${K.dung ? ' xong' : K.dap ? ' dap' : ''}" lang="en" aria-live="polite">${esc(q.t)}<b>${esc(v)}${!K.khoa ? '<u></u>' : ''}</b>${giu && !K.khoa ? `<small lang="vi">${q.w.length} chữ cái</small>` : ''}</p></div>`;
        const p = el.querySelector('.st-b-p'); loa(el, K, q.hoi);
        const go = k => { if (K.khoa) return; if (k === '=') { if (v.length > giu || !giu && v) K.tra(v); return; } const w = k === '<' ? (v.length > giu ? v.slice(0, -1) : v) : v.length < MAX ? v + k : v; if (w !== v) { K.dat(w); el.innerHTML = ''; o.ve(i, el, K); } };
        if (!K.khoa) p.appendChild(STB.banPhim(go, !K.thi));
        K.phim(e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Backspace') { e.preventDefault(); go('<'); } else if (e.key === 'Enter' && !K.thi && !/^BUTTON$/.test((document.activeElement || {}).tagName)) go('='); else if (/^[a-zA-Z]$/.test(e.key)) go(e.key.toLowerCase()); });
      },
      sauSai: i => Q5[i].w[0],
      dung: (i, v) => String(v).trim().toLowerCase() === Q5[i].w, chu: (i, v) => v, da: i => Q5[i].w, gt: i => Q5[i].gt, goi: i => Q5[i].goi, dich: i => Q5[i].dich, dapV: i => Q5[i].w
    };
    STB.chay(h, c, Q5.length, o);
  } });
  Object.assign(ST2.Q, { doc1: Q1, vd1: VD1, doc2: Q2, vd2: VD2, doc3: Q3, vd3: W3[0], doc4: Q4, hop4: HOP, bai4: B4, doc5: Q5, vd5: VD5 });
})();
