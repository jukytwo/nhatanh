/* ===== ST · Nói 1 tới 4 (người B). Nói 1 máy chấm; Nói 2 tới 4 bé ghi âm rồi tự đánh dấu. Bản ghi nằm trong biến của câu đang mở, sang câu khác hay rời màn là bỏ ===== */
(() => {
  const { D, SO } = STB, vi = STB.vi, a = t => STB.tu('a', t), b = t => STB.tu('b', t), F = D.trai;
  const VT = { duck: 'con vịt', flowers: 'những bông hoa', bird: 'con chim', sheep: 'đàn cừu', cow: 'con bò', boy: 'bạn trai', lorry: 'xe tải', house: 'ngôi nhà', tree: 'gốc cây', robot: 'người máy', clock: 'cái đồng hồ', banana: 'quả chuối', guitar: 'đàn ghi ta', cake: 'chiếc bánh', sock: 'chiếc tất' };
  const GT = { under: 'dưới', 'next to': 'cạnh', on: 'lên', 'in front of': 'trước' };

  /* ================= Nói 1: nghe lệnh, chạm vật và đặt thẻ ================= */
  const THE = ['clock', 'guitar', 'banana', 'robot', 'sock', 'cake'];
  const cham = (v, noi) => ({ k: 'cham', v, t: `${F[v].so > 1 ? 'Where are' : "Where's"} the ${v}?`, da: v, gt: vi(noi), goi: vi(`Bé tìm ${VT[v]} trong tranh nhé.`) });
  const dat = (v, cho) => { const z = F.cho[cho]; return { k: 'dat', v, cho, t: `Put the ${v} ${z.gt} the ${cho}.`, da: `${v}, ${z.gt} the ${cho}`, gt: vi(`Đặt ${VT[v]} ${GT[z.gt]} ${VT[cho]}.`), goiV: vi(`Bé tìm thẻ có ${VT[v]} nhé.`), goiC: vi(`Đúng đồ vật rồi! Bé đặt ${VT[v]} ${GT[z.gt]} ${VT[cho]} nhé.`) }; };
  const Q1 = [cham('duck', 'Con vịt ở dưới ao.'), cham('bird', 'Con chim đậu trên cây.'), cham('flowers', 'Những bông hoa ở góc tranh.'), dat('robot', 'tree'), dat('clock', 'lorry'), dat('banana', 'cow')];
  Q1.forEach(q => { q.doc = a(q.t); });
  const DE1 = 'Bé nghe cô hỏi rồi chạm vào tranh nhé.', DE1B = 'Bây giờ bé chọn một thẻ rồi đặt vào đúng chỗ trong tranh nhé.', L1 = a('Look at the picture.'), HAY = a('Well done!'); vi(DE1); vi(DE1B);
  ST.phan({ id: 'noi1', ky: 'noi', so: 1, ten: 'Chạm và đặt đồ vật', cau: Q1.length, lai: true, mo(h, c) {
    const ds = c.lai && c.lai.length ? c.lai.slice() : Q1.map((_, i) => i), xep = [], kq = {}; let k = 0, lan = 0, khoa = false, chon = null, cho = 0;
    /* làm lại riêng câu sai thì các thẻ đã đặt đúng ở câu khác vẫn hiện sẵn */
    if (c.lai) Q1.forEach((q, i) => { if (q.k === 'dat' && !ds.includes(i)) xep.push([q.v, q.cho]); });
    const goc = STB.el('', 'st-b st-b-noi1'); h.appendChild(goc);
    const q = () => Q1[ds[k]];
    const doc = dau => { const x = []; if (dau && k === 0) x.push({ v: 'vi', t: q().k === 'dat' ? DE1B : DE1 }, ...L1); else if (dau && q().k === 'dat' && Q1[ds[k - 1]].k !== 'dat') x.push({ v: 'vi', t: DE1B }); return c.noi([...x, ...q().doc]); };
    function ve() {
      const s = q(), dt = s.k === 'dat'; goc.innerHTML = ''; goc.appendChild(c.de(dt ? DE1B : DE1, dt ? 'Listen and put the card.' : 'Listen and point.'));
      goc.appendChild(STB.el(ds.map((i, j) => `<i class="${j === k ? 'nay ' : ''}${kq[i] || ''}">${i + 1}</i>`).join(''), 'st-b-so'));
      const the = STB.el('', 'st-b-the'), hc = STB.el(`<p class="st-b-cau" id="stbcau">${lan || khoa ? STB.anh(s.t) : 'Chạm loa để nghe lại'}</p>`, 'st-b-hc'); hc.prepend(c.loa(() => doc(false), 'Nghe lại câu của cô')); the.appendChild(hc);
      const o = dt ? Object.keys(F.cho).map(z => { const t = F.cho[z]; return xep.some(y => y[1] === z) ? '' : `<ellipse class="st-b-cho${chon && !khoa ? ' mo' : ''}" data-cho="${z}" cx="${t.x}" cy="${t.y}" rx="27" ry="11"/>`; }).join('') : '';
      const vung = dt ? '' : Object.keys(F.cham).map(v => { const e = F.cham[v]; return `<ellipse class="st-b-vat${khoa && v === s.v ? ' dung' : lan > 1 && v === s.v ? ' dung' : ''}" data-vat="${v}" cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}"/>`; }).join('');
      const tr = STB.el(STB.canh('trai', xep, o + vung), 'st-b-hinh lon'); the.appendChild(tr); goc.appendChild(the);
      const svg = tr.firstElementChild; svg.addEventListener('click', e => { if (dt) thaVao(e); else chamVao(e); });
      if (dt) {
        const hg = STB.el('', 'st-b-xthe'); THE.forEach(v => { const da = xep.some(y => y[0] === v), n = STB.chuNut(STB.hinh(v), null, 'st-b-xt' + (chon === v ? ' chon' : '') + (da ? ' da' : ''), 'Thẻ ' + VT[v]); n.dataset.the = v; n.disabled = da || khoa; keo(n, v, svg); hg.appendChild(n); }); goc.appendChild(hg);
      }
      const fb = STB.el('', 'st-b-loi'); fb.setAttribute('role', 'status'); const f = STB.el('', 'st-b-chan'); goc.append(fb, f);
      if (khoa) f.appendChild(k === ds.length - 1 ? c.nut('Xong', () => c.xong(), true) : c.nut('Câu tiếp', tiep, true));
    }
    const bao = (g, l) => { const f = goc.querySelector('.st-b-loi'); f.className = 'st-b-loi ' + l; f.textContent = g.filter(y => y.v === 'vi').map(y => y.t).join(' '); };
    const toaDo = e => { const s = goc.querySelector('.st-b-canh'), m = s.getScreenCTM(); if (!m) return null; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return p.x < 0 || p.y < 0 || p.x > 400 || p.y > 320 ? null : p; };
    const trongE = (p, e) => ((p.x - e[0]) / e[2]) ** 2 + ((p.y - e[1]) / e[3]) ** 2 <= 1, trongR = (p, r) => p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3];
    function chamVao(e) {
      const p = toaDo(e), s = q(); if (!p || khoa || Date.now() < cho) return;
      const v = trongE(p, F.cham[s.v]) ? s.v : Object.keys(F.cham).find(z => trongE(p, F.cham[z])); if (!v) return;
      cham1(v === s.v, v, s.goi);
    }
    function thaVao(e) {
      const p = toaDo(e), s = q(); if (!p || khoa || Date.now() < cho) return; if (!chon) { bao(vi1, 'bad'); c.noi(vi1); return; }
      const z = trongR(p, F.cho[s.cho].v) ? s.cho : Object.keys(F.cho).find(y => trongR(p, F.cho[y].v) && !xep.some(t => t[1] === y)); if (!z) return;
      const v = chon; cham1(v === s.v && z === s.cho, `${v}, ${F.cho[z].gt} the ${z}`, v === s.v ? s.goiC : s.goiV, v === s.v);
    }
    function cham1(ok, tl, goi, giu) {
      const s = q(), i = ds[k]; if (!lan) { c.ghi(i, ok, tl, s.da, s.gt.map(y => y.t).join(' ')); kq[i] = ok ? 'ok' : 'no'; }
      lan++; cho = Date.now() + 500; if (!giu || ok) chon = null;
      if (ok || lan > 1) { khoa = true; chon = null; if (s.k === 'dat') xep.push([s.v, s.cho]); ok ? Sfx.ok() : Sfx.no(); ve(); const g = ok ? [...STB.NOI.dung, ...HAY] : [...STB.NOI.dap, ...s.gt]; bao(ok ? STB.NOI.dung : s.gt, ok ? 'ok' : 'bad'); c.noi(ok ? g : [...g, ...s.doc]); }
      else { Sfx.no(); ve(); bao(goi, 'bad'); c.noi([...goi, ...s.doc]); }
    }
    /* chạm thẻ rồi chạm chỗ đặt, hoặc kéo thẻ thả vào tranh */
    function keo(n, v, svg) {
      let bd = null, bong = null; const thoi = () => { if (bong) bong.remove(); bong = bd = null; };
      c.roi(thoi);
      n.addEventListener('pointerdown', e => { if (khoa || n.disabled) return; bd = [e.clientX, e.clientY]; try { n.setPointerCapture(e.pointerId); } catch (x) {} });
      n.addEventListener('pointermove', e => { if (!bd) return; if (!bong && Math.hypot(e.clientX - bd[0], e.clientY - bd[1]) > 8) { bong = STB.el(STB.hinh(v), 'st-b-bong'); document.body.appendChild(bong); goc.querySelectorAll('.st-b-cho').forEach(y => y.classList.add('mo')); } if (bong) { bong.style.left = e.clientX + 'px'; bong.style.top = e.clientY + 'px'; } });
      n.addEventListener('pointercancel', () => { thoi(); });
      n.addEventListener('pointerup', e => { const co = !!bong; thoi(); if (co) { n.dataset.keo = 1; setTimeout(() => { delete n.dataset.keo; }, 60); chon = v; const r = svg.getBoundingClientRect(); if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) thaVao(e); else { chon = null; ve(); } } });
      n.onclick = () => { if (khoa || n.dataset.keo) return; Sfx.tap(); chon = chon === v ? null : v; goc.querySelectorAll('.st-b-xt').forEach(y => y.classList.toggle('chon', y.dataset.the === chon)); goc.querySelectorAll('.st-b-cho').forEach(y => y.classList.toggle('mo', !!chon)); };
    }
    function tiep() { c.dung(); k++; lan = cho = 0; khoa = false; chon = null; ve(); doc(true); }
    ve(); setTimeout(() => { if (c.song()) doc(true); }, 300);
  } });
  const vi1 = vi('Bé chọn một thẻ trước nhé.');
  STB.Q.noi1 = Q1;

  /* ================= Nói 2, 3, 4: hỏi, ghi âm, nghe lại, nghe mẫu, gợi ý ================= */
  const NN = { de: 'Bé nghe câu hỏi, bấm micro rồi trả lời nhé.', hong: 'Máy này chưa dùng được micro. Bé trả lời cùng bố mẹ nhé.', im: 'Máy chưa nghe rõ. Bé bấm micro rồi nói to hơn nhé.' }; Object.values(NN).forEach(vi);
  const IC = { mic: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="5" width="14" height="24" rx="7" fill="currentColor"/><path d="M10 22v2a14 14 0 0 0 28 0v-2M24 38v6M16 44h16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>', dung: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="13" y="13" width="22" height="22" rx="5" fill="currentColor"/></svg>' };
  const cau = (hoi, mau, goi, dau) => ({ hoi: a(hoi), t: hoi, mau: b(mau), m: mau, goi: vi(goi), dau });
  function hoiDap(P, ds0, hinh) {
    return function (h, c) {
      const ds = c.lai && c.lai.length ? c.lai.slice() : ds0.map((_, i) => i), kq = {}; let k = 0, chay = 0, dang = false, ban = null, hen = 0, dangMo = false, hong = false;
      const goc = STB.el('', 'st-b st-b-noi'); h.appendChild(goc);
      c.roi(() => { chay++; clearTimeout(hen); ban = null; });
      const q = () => ds0[ds[k]], im = () => { c.dung(); KLA.stop(); };
      function ve() {
        const s = q(), i = ds[k]; goc.innerHTML = ''; ban = null; dang = dangMo = false;
        goc.appendChild(c.de(NN.de, P.en)); goc.appendChild(STB.el(ds.map((x, j) => `<i class="${j === k ? 'nay ' : ''}${kq[x] || ''}">${x + 1}</i>`).join(''), 'st-b-so'));
        const the = STB.el('', 'st-b-the'); the.appendChild(STB.el(hinh(i), 'st-b-hinh' + (P.lon ? ' lon' : '')));
        const p = STB.el('', 'st-b-p'), hc = STB.el(`<p class="st-b-cau">${STB.anh(s.t)}</p>`, 'st-b-hc'); hc.prepend(c.loa(() => { if (!dang) { KLA.stop(); c.noi(s.hoi); } }, 'Nghe câu hỏi')); p.appendChild(hc);
        p.appendChild(STB.el('', 'st-b-mic')); p.appendChild(STB.el('', 'st-b-giup')); the.appendChild(p); goc.appendChild(the);
        const g = p.querySelector('.st-b-giup');
        g.append(STB.chuNut('Gợi ý', () => { if (dang) return; im(); Sfx.tap(); hien('goi', `${s.goi.map(y => esc(y.t)).join(' ')}${s.dau ? `<b lang="en">${esc(s.dau)} …</b>` : ''}`); c.noi(s.goi); }, 'btn soft sm'), STB.chuNut('Nghe câu mẫu', () => { if (dang) return; im(); Sfx.tap(); hien('mau', `<b lang="en">${esc(s.m)}</b>`); c.noi(s.mau); }, 'btn soft sm'));
        const o = STB.el('', 'st-b-hien'); o.setAttribute('role', 'status'); p.appendChild(o);
        const f = STB.el('', 'st-b-chan hai'); f.append(c.nut('Bé nói được', () => dau(true), true), c.nut('Cần tập thêm', () => dau(false))); goc.appendChild(f); mic();
      }
      const hien = (l, t) => { const o = goc.querySelector('.st-b-hien'); o.className = 'st-b-hien ' + l; o.innerHTML = t; };
      function mic() {
        const m = goc.querySelector('.st-b-mic'); if (!m) return; m.innerHTML = '';
        if (hong || !KLR.can()) { m.innerHTML = `<p class="st-b-nh">${NN.hong}</p>`; return; }
        const n = STB.chuNut(dang ? IC.dung : IC.mic, bam, 'st-b-mc' + (dang ? ' on' : ''), dang ? 'Dừng ghi âm' : 'Ghi âm'); m.appendChild(n);
        if (dang) m.appendChild(STB.el('<i></i>', 'st-b-song')); else m.appendChild(STB.el(ban ? 'Ghi lại' : 'Bấm rồi nói', 'st-b-nh'));
        if (ban && !dang) m.appendChild(STB.chuNut('Nghe lại bé nói', () => { im(); Sfx.tap(); KLA.play(ban); }, 'btn sm st-b-nl'));
      }
      async function bam() {
        if (dangMo) return; if (dang) return ngung();
        im(); ban = null; dangMo = true; const my = ++chay;
        try { await KLR.start(lv => { const s = goc.querySelector('.st-b-song i'); if (s) s.style.width = Math.max(6, lv * 100) + '%'; }); }
        catch (e) { if (my !== chay) return; dangMo = false; hong = true; mic(); c.noi([{ v: 'vi', t: NN.hong }]); return; }
        if (my !== chay || !c.song()) { KLR.stop(true); return; }
        dangMo = false; dang = true; mic(); hen = setTimeout(() => { if (my === chay && dang) ngung(); }, 20000);
      }
      async function ngung() {
        clearTimeout(hen); const my = chay; dang = false; const r = await KLR.stop(); if (my !== chay || !c.song()) return;
        if (r && r.voiced !== null && r.voiced < 160) { ban = null; hien('goi', NN.im); c.noi([{ v: 'vi', t: NN.im }]); } else ban = r && r.blob; mic(); if (ban) KLA.play(ban);
      }
      async function dau(ok) {
        chay++; clearTimeout(hen); if (KLR.cur) KLR.stop(true); KLA.stop(); c.dung(); const i = ds[k]; c.ghi(i, ok, ok ? 'Bé nói được' : 'Cần tập thêm', q().m, ''); kq[i] = ok ? 'ok' : 'no'; ban = null;
        if (++k >= ds.length) return c.xong(); ve(); window.scrollTo(0, 0); c.noi(q().hoi);
      }
      ve(); setTimeout(() => { if (c.song()) c.noi([{ v: 'vi', t: NN.de }, ...q().hoi]); }, 300);
    };
  }
  /* Nói 2: hỏi về tranh nông trại, câu mẫu tính từ dữ liệu tranh */
  const mB = F.cow.mau.join(' and ');
  const Q2 = [
    Object.assign(cau("What's this?", "It's a lorry.", 'Đây là xe tải. Bé nói tên bằng tiếng Anh nhé.', "It's a"), { v: 'lorry' }),
    Object.assign(cau('What colour is the lorry?', `It's ${F.lorry.mau}.`, 'Bé nhìn màu của xe tải rồi nói tên màu nhé.', "It's"), { v: 'lorry' }),
    Object.assign(cau('How many sheep are there?', `There are ${SO[F.sheep.so]} sheep.`, 'Bé đếm đàn cừu rồi nói số nhé.', 'There are'), { v: 'sheep' }),
    Object.assign(cau("What's the boy eating?", `He's eating an ${F.boy.an}.`, 'Bé nhìn xem bạn trai đang ăn gì nhé.', "He's eating"), { v: 'boy' }),
    Object.assign(cau('Tell me about the cow.', `It's ${mB}. It's big. It's ${F.cow.o[0]} the ${F.cow.o[1]}.`, 'Bé kể con bò màu gì, to hay nhỏ, đứng cạnh cái gì nhé.', "It's"), { v: 'cow' })
  ];
  ST.phan({ id: 'noi2', ky: 'noi', so: 2, ten: 'Trả lời về bức tranh', cau: Q2.length, lai: true, mo: hoiDap({ en: 'Look at the picture and answer.', lon: true }, Q2, i => { const e = F.cham[Q2[i].v]; return STB.canh('trai', null, `<ellipse class="st-b-vong" cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}"/>`); }) });

  /* Nói 3: bốn thẻ, mỗi thẻ hai câu */
  const T3 = [
    ['banana', cau("What's this?", "It's a banana.", 'Đây là quả chuối. Bé nói tên bằng tiếng Anh nhé.', "It's a"), cau('Do you like bananas?', 'Yes, I do.', 'Bé nói xem mình có thích chuối không nhé.', 'Yes, I')],
    ['guitar', cau("What's this?", "It's a guitar.", 'Đây là đàn ghi ta. Bé nói tên bằng tiếng Anh nhé.', "It's a"), cau('Can you play the guitar?', "No, I can't.", 'Bé nói xem mình có biết chơi đàn không nhé.', 'No, I')],
    ['shoes', cau('What are these?', "They're shoes.", 'Đây là đôi giày. Bé nói tên bằng tiếng Anh nhé.', "They're"), cau('What colour are your shoes?', "They're blue.", 'Bé nhìn giày của mình rồi nói màu nhé.', "They're")],
    ['bike', cau("What's this?", "It's a bike.", 'Đây là xe đạp. Bé nói tên bằng tiếng Anh nhé.', "It's a"), cau('Have you got a bike?', "Yes, I have.", 'Bé nói xem mình có xe đạp không nhé.', 'Yes, I')]
  ];
  const Q3 = T3.flatMap(x => [x[1], x[2]]);
  ST.phan({ id: 'noi3', ky: 'noi', so: 3, ten: 'Nói về các tấm thẻ', cau: Q3.length, lai: true, mo: hoiDap({ en: 'Look at the card and answer.' }, Q3, i => STB.hinh(T3[i >> 1][0])) });

  /* Nói 4: về bản thân */
  const Q4 = [
    Object.assign(cau("What's your name?", "My name's Bill.", 'Bé nói tên của mình nhé.', "My name's"), { h: 'ban' }),
    Object.assign(cau('How old are you?', "I'm six.", 'Bé nói mình mấy tuổi nhé.', "I'm"), { h: 'cake' }),
    Object.assign(cau("What's your friend's name?", "My friend's name is Lucy.", 'Bé nói tên một bạn của bé nhé.', "My friend's name is"), { h: 'ban' }),
    Object.assign(cau('Have you got a brother or a sister?', "Yes, I've got a brother.", 'Bé kể nhà mình có anh, chị hay em nhé.', "I've got a"), { h: 'anhchi' }),
    Object.assign(cau("What's your favourite food?", 'My favourite food is chicken.', 'Bé nói món bé thích ăn nhất nhé.', 'My favourite food is'), { h: 'fruit' })
  ];
  ST.phan({ id: 'noi4', ky: 'noi', so: 4, ten: 'Nói về bản thân', cau: Q4.length, lai: true, mo: hoiDap({ en: 'Answer the questions about you.' }, Q4, i => STB.hinh(Q4[i].h)) });
  Object.assign(STB.Q, { noi2: Q2, noi3: Q3, noi4: Q4 });
})();
