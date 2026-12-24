/* ===== ST · Đọc viết 1 tới 5 (người B) =====
Mọi câu tiếng Việt và tiếng Anh cần đọc đều khai qua STB.tu(v, t), nên STB.loi là danh sách đủ để thu tiếng. */
STB.loi = [];
STB.tu = (v, t) => { ST.tach(t).forEach(x => { if (!STB.loi.some(y => y.v === v && y.t === x)) STB.loi.push({ v, t: x }); }); return ST.tach(t).map(x => ({ v, t: x })); };
STB.vi = t => STB.tu('vi', t); STB.en = t => STB.tu('k', t);
STB.NOI = {
  dung: STB.vi('Đúng rồi!'), thu: STB.vi('Bé nhìn lại nhé.'), dap: STB.vi('Bé xem đáp án nhé.'), vd: 'Bé xem ví dụ trước nhé.',
  nghe: 'Bé nghe từ này nhé.', con: 'Bé còn câu chưa làm. Bé có muốn làm nốt không?'
};
['vd', 'nghe', 'con'].forEach(k => STB.vi(STB.NOI[k]));
STB.el = (h, cls) => { const d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = h || ''; return d; };
STB.chuNut = (t, fn, cls, nhan) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls || ''; b.innerHTML = t; if (nhan) b.setAttribute('aria-label', nhan); b.onclick = fn; return b; };

/* ----- Khung chạy một phần Đọc viết -----
o: { de, en, vd(el, c), ve(i, el, K), dung(i, v), chu(i, v), da(i), gt(i) [{v,t}], goi(i, v) [{v,t}], dich(i) câu tiếng Anh đầy đủ để đọc khi luyện, dapV(i) giá trị đúng, trong(v) còn trống? }
K: { v, dat(v) đổi mà chưa chấm, tra(v) trả lời, khoa, thi, sai (câu trả lời sai lần đầu, chưa sai thì null), dung, dap (đang hiện đáp án), all, di(i) } */
STB.chay = (h, c, n, o) => {
  const ds = c.lai && c.lai.length ? c.lai.slice() : Array.from({ length: n }, (_, i) => i), trong = o.trong || (v => v == null || v === '');
  let x = c.cu && Array.isArray(c.cu.a) ? { i: c.cu.i | 0, a: c.cu.a.slice() } : { i: c.lai ? 0 : -1, a: [] }; if (x.i > ds.length) x.i = 0;
  const kq = {}; let xong = false, go = null;   /* kq[i]: 'ok' | 'no' khi luyện */
  const luu = () => c.luu({ i: x.i, a: Array.from({ length: n }, (_, i) => x.a[i] == null ? null : x.a[i]) });
  const ghi = i => c.ghi(i, !trong(x.a[i]) && o.dung(i, x.a[i]), trong(x.a[i]) ? '' : o.chu(i, x.a[i]), o.da(i), o.gt(i).map(y => y.t).join(' '));
  const phim = e => { if (go && c.song()) go(e); }; document.addEventListener('keydown', phim); c.roi(() => { xong = true; document.removeEventListener('keydown', phim); });
  const di = k => { if (xong) return; c.dung(); x.i = k; luu(); ve(); if (o.cuon && k > 0) return o.cuon(h); const top = h.getBoundingClientRect().top + window.scrollY; if (window.scrollY > top - 90) window.scrollTo(0, Math.max(0, top - 90)); };
  const cham = () => ds.map((i, k) => `<i class="${k === x.i ? 'nay ' : ''}${c.thi ? (trong(x.a[i]) ? '' : 'co') : kq[i] || ''}">${i + 1}</i>`).join('');
  function nop() { if (xong) return; if (c.thi) for (let i = 0; i < n; i++) ghi(i); xong = true; c.xong(); }
  function hoiNop() {
    const con = ds.filter(i => trong(x.a[i])); if (!con.length) return nop();
    const d = STB.el(`<p>Bé còn ${con.length} câu chưa làm: ${con.map(i => 'câu ' + (i + 1)).join(', ')}.</p>`, 'st-b-hoi'); d.setAttribute('role', 'alert');
    d.append(c.nut('Làm nốt', () => di(ds.indexOf(con[0])), true), c.nut('Xong phần này', nop)); const f = h.querySelector('.st-b-chan'); f.innerHTML = ''; f.appendChild(d); c.noi([{ v: 'vi', t: STB.NOI.con }]); d.scrollIntoView({ block: 'nearest' });
  }
  function ve() {
    go = null; h.innerHTML = ''; const goc = STB.el('', 'st-b' + (c.thi ? ' thi' : '') + (x.i < 0 ? '' : ' cau')); h.appendChild(goc);
    if (x.i < 0) {
      goc.appendChild(c.de(o.de, o.en)); const v = STB.el('<span class="st-b-nhan">Ví dụ</span>', 'st-b-the st-b-vd'), t = STB.el('', 'st-b-vdt'); v.appendChild(t); o.vd(t, c); goc.appendChild(v);
      const f = STB.el('', 'st-b-chan'); f.appendChild(c.nut('Bắt đầu', () => di(0), true)); goc.appendChild(f);
      setTimeout(() => { if (c.song() && x.i < 0) c.noi([{ v: 'vi', t: o.de }, { v: 'vi', t: STB.NOI.vd }]); }, 300); return;
    }
    const i = ds[x.i]; if (i == null) { x.i = 0; return ve(); }
    goc.appendChild(c.de(o.de, o.en));
    const hd = STB.el(cham(), 'st-b-so'); hd.setAttribute('aria-label', `Câu ${i + 1} trên ${n}`); goc.appendChild(hd);
    const than = STB.el('', 'st-b-the'), fb = STB.el('', 'st-b-loi'), f = STB.el('', 'st-b-chan'); fb.setAttribute('role', 'status'); goc.append(than, fb, f);
    const cuoi = x.i === ds.length - 1; let lan = 0, cho = 0, dut = false;
    const K = {
      thi: c.thi, c, v: x.a[i], all: x.a, khoa: false, sai: null, kq,
      phim: fn => { go = fn; },
      dat(v) { if (K.khoa || xong) return; K.v = x.a[i] = v; if (c.thi) { luu(); ghi(i); hd.innerHTML = cham(); chan(); } },
      tra(v) {
        if (K.khoa || xong || Date.now() < cho) return; K.v = x.a[i] = v;
        if (c.thi) { Sfx.tap(); luu(); ghi(i); hd.innerHTML = cham(); veThan(); chan(); return; }
        const ok = o.dung(i, v); if (!lan) { ghi(i); kq[i] = ok ? 'ok' : 'no'; }
        lan++;
        if (ok) { K.khoa = true; dut = true; Sfx.ok(); K.dung = true; veThan(); loi(STB.NOI.dung, 'ok'); chan(); c.noi([...STB.NOI.dung, ...o.dich(i)]); }
        else if (lan < 2) { cho = Date.now() + 700; Sfx.no(); K.sai = v; if (o.sauSai) x.a[i] = K.v = o.sauSai(i, v); veThan(); const g = o.goi(i, v); loi(g.filter(y => y.v === 'vi'), 'bad'); c.noi(g); }
        else { K.khoa = true; dut = true; Sfx.no(); x.a[i] = K.v = o.dapV(i); K.dap = true; veThan(); const g = o.gt(i); loi(g, 'bad'); chan(); c.noi([...STB.NOI.dap, ...g, ...o.dich(i)]); }
        hd.innerHTML = cham(); (dut ? f : fb).scrollIntoView({ block: 'nearest' });
      },
      di: j => { const k = ds.indexOf(j); if (k >= 0 && c.thi) di(k); }
    };
    const loi = (g, k) => { fb.className = 'st-b-loi ' + k; fb.textContent = g.map(y => y.t).join(' '); };
    const veThan = () => { go = null; than.innerHTML = ''; o.ve(i, than, K); };
    const chan = () => {
      f.innerHTML = '';
      if (c.thi) { if (x.i > 0) f.appendChild(c.nut('Câu trước', () => di(x.i - 1))); f.appendChild(cuoi ? c.nut('Xong phần này', hoiNop, !trong(x.a[i])) : c.nut('Câu sau', () => di(x.i + 1), !trong(x.a[i]))); }
      else if (dut) f.appendChild(cuoi ? c.nut('Xong', nop, true) : c.nut('Câu tiếp', () => di(x.i + 1), true));
    };
    veThan(); chan(); hd.innerHTML = cham();
  }
  ve();
};
/* nút loa đọc câu tiếng Anh, chỉ có khi luyện */
STB.loaCau = (K, ds) => K.thi ? null : K.c.loa(() => K.c.noi(ds), 'Nghe câu tiếng Anh');
STB.anh = t => `<span lang="en">${esc(t)}</span>`;
/* bàn phím chữ cái to; go(chữ) hoặc go('<') để xoá, go('=') khi xong */
STB.banPhim = (go, xong) => {
  const d = STB.el('', 'st-b-phim'); 'abcdefghijklmnopqrstuvwxyz'.split('').forEach(k => d.appendChild(STB.chuNut(k, () => { Sfx.tap(); go(k); }, 'st-b-k')));
  d.appendChild(STB.chuNut('<svg viewBox="0 0 34 24" aria-hidden="true"><path d="M11 3h19a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H11L2 12z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 8l8 8M24 8l-8 8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>', () => { Sfx.tap(); go('<'); }, 'st-b-k xoa', 'Xoá một chữ'));
  if (xong) d.appendChild(STB.chuNut('Xong', () => go('='), 'st-b-k xg')); return d;
};

/* ================= Đọc viết 1: dấu tích hay dấu chéo ================= */
(() => {
  const { D, SO, SO_VI, MAU_VI } = STB, vi = STB.vi, en = STB.en;
  const T = { duck: ['a duck', 'con vịt'], teddy: ['a teddy bear', 'gấu bông'], robot: ['a robot', 'người máy'], lemon: ['a lemon', 'quả chanh vàng'], shoes: ['shoes', 'đôi giày'], socks: ['socks', 'đôi tất'], bike: ['a bike', 'chiếc xe đạp'], flowers: ['flowers', 'những bông hoa'], sheep: ['a sheep', 'con cừu'], cow: ['a cow', 'con bò'] };
  const cau = (hinh, noi) => { const s = T[noi][0]; return { hinh, noi, t: /^an? /.test(s) ? `This is ${s}.` : `These are ${s}.`, dung: hinh === noi }; };
  const VD = [cau('duck', 'duck'), cau('teddy', 'robot')], Q = [cau('lemon', 'lemon'), cau('socks', 'shoes'), cau('bike', 'bike'), cau('flowers', 'flowers'), cau('cow', 'sheep')];
  const DE = 'Bé đọc câu và nhìn tranh. Câu đúng thì chọn dấu tích, câu sai thì chọn dấu chéo.'; vi(DE);
  Q.forEach(q => { q.gt = vi(q.dung ? `Trong tranh là ${T[q.hinh][1]}, nên câu này đúng.` : `Trong tranh là ${T[q.hinh][1]}, không phải ${T[q.noi][1]}.`); q.goi = vi(`Câu này nói về ${T[q.noi][1]}. Bé nhìn lại tranh nhé.`); q.doc = en(q.t); const s = T[q.hinh][0]; q.dich = en(/^an? /.test(s) ? `This is ${s}.` : `These are ${s}.`); });
  const dau = d => d ? '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 25l10 11 20-24" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 12l24 24M36 12L12 36" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';
  ST.phan({ id: 'doc1', ky: 'doc', so: 1, ten: 'Dấu tích hay dấu chéo', cau: Q.length, lai: true, mo(h, c) {
    STB.chay(h, c, Q.length, {
      de: DE, en: 'Look and read. Put a tick or a cross in the box.',
      vd: el => { el.className += ' hai'; VD.forEach(q => el.appendChild(STB.el(`${STB.hinh(q.hinh)}<p class="st-b-cau">${STB.anh(q.t)}</p><span class="st-b-dau ${q.dung ? 'dg' : 'sa'}">${dau(q.dung)}</span>`, 'st-b-vd1'))); },
      ve(i, el, K) {
        const q = Q[i]; el.innerHTML = `<div class="st-b-hinh">${STB.hinh(q.hinh)}</div><div class="st-b-p"><div class="st-b-hc"><p class="st-b-cau">${STB.anh(q.t)}</p></div><div class="st-b-hai2"></div></div>`;
        const l = STB.loaCau(K, q.doc); if (l) el.querySelector('.st-b-hc').prepend(l);
        [true, false].forEach(v => { const b = STB.chuNut(dau(v), () => K.tra(v), `st-b-dau to ${v ? 'dg' : 'sa'}`, v ? 'Dấu tích, câu đúng' : 'Dấu chéo, câu sai'); b.dataset.v = v ? 1 : 0; if (K.v === v && (K.thi || K.khoa)) b.classList.add('chon'); if (!K.khoa && K.sai === v) b.classList.add('mo'); b.setAttribute('aria-pressed', K.v === v); b.disabled = K.khoa; el.querySelector('.st-b-hai2').appendChild(b); });
      },
      dung: (i, v) => v === Q[i].dung, chu: (i, v) => v ? '✓' : '✗', da: i => Q[i].dung ? '✓' : '✗', gt: i => Q[i].gt, goi: i => [...Q[i].goi, ...Q[i].doc], dich: i => Q[i].dich, dapV: i => Q[i].dung, trong: v => v !== true && v !== false
    });
  } });
  STB.Q = { doc1: Q };

  /* ================= Đọc viết 2: yes hoặc no, câu và đáp án tính từ STB.D.phong ================= */
  const P = D.phong, soN = (k, n) => { const m = k.replace(/s$/, ''); return n === 1 ? `There is one ${m}` : `There are ${SO[n]} ${m}s`; };
  const TV = { sofa: 'Ghế dài', oranges: 'quả cam', clock: 'cái đồng hồ', table: 'Trên bàn', wall: 'Trên tường', robot: 'người máy', guitar: 'đàn ghi ta', 'reading a book': 'đọc sách', 'eating a burger': 'ăn bánh kẹp' };
  const G2 = {
    mau: (v, m) => ({ t: `The ${v} is ${m}.`, dung: P[v].mau === m, gt: `${TV[v]} trong tranh ${MAU_VI[P[v].mau]}.` }),
    so: (v, n) => ({ t: `${soN(v, n)} ${P[v].o[0]} the ${P[v].o[1]}.`, dung: P[v].so === n, gt: `${TV[P[v].o[1]]} có ${SO_VI[P[v].so]} ${TV[v]}.` }),
    o: (v, g, o) => ({ t: `The ${v} is ${g} the ${o}.`, dung: P[v].o[0] === g && P[v].o[1] === o, gt: '' }),
    co: (v, d) => ({ t: `The ${v} has got a ${d}.`, dung: P[v].co === d, gt: `Bạn trai đang cầm ${TV[P[v].co]}.` }),
    choi: (v, d) => ({ t: `The ${v} is playing the ${d}.`, dung: P[v].choi === d, gt: `Bạn gái đang chơi ${TV[P[v].choi]}.` }),
    lam: (v, d) => ({ t: `The old ${v} is ${d}.`, dung: P[v].lam === d, gt: `Bà đang ${TV[P[v].lam]}.` })
  };
  const VD2 = [G2.o('dog', 'under', 'table'), G2.so('clock', 2)];
  const Q2 = [Object.assign(G2.mau('sofa', 'blue'), { goi: 'Bé tìm chiếc ghế dài trong tranh nhé.', kh: [132, 196, 104, 54] }), Object.assign(G2.so('oranges', 4), { goi: 'Bé đếm số quả cam trên bàn nhé.', kh: [328, 192, 58, 26] }), Object.assign(G2.co('boy', 'robot'), { goi: 'Bé nhìn xem bạn trai cầm gì nhé.', kh: [82, 250, 42, 62] }), Object.assign(G2.choi('girl', 'guitar'), { goi: 'Bé nhìn xem bạn gái đang chơi gì nhé.', kh: [228, 256, 50, 60] }), Object.assign(G2.lam('woman', 'eating a burger'), { goi: 'Bé nhìn xem bà đang làm gì nhé.', kh: [160, 168, 44, 68] })];
  Q2.forEach(q => { q.gt = vi(q.gt); q.goi = vi(q.goi); q.doc = en(q.t); });
  const DE2 = 'Bé nhìn tranh rồi đọc câu. Đúng thì chọn yes, sai thì chọn no.'; vi(DE2);
  ST.phan({ id: 'doc2', ky: 'doc', so: 2, ten: 'Đúng hay sai: yes, no', cau: Q2.length, lai: true, mo(h, c) {
    STB.chay(h, c, Q2.length, {
      de: DE2, en: 'Look and read. Write yes or no.',
      vd: el => { el.innerHTML = STB.canh('phong') + `<div>${VD2.map(q => `<div class="st-b-vd2"><p class="st-b-cau">${STB.anh(q.t)}</p><b class="st-b-yn ${q.dung ? 'dg' : 'sa'}" lang="en">${q.dung ? 'yes' : 'no'}</b></div>`).join('')}</div>`; },
      ve(i, el, K) {
        const q = Q2[i], vong = !K.thi && K.sai != null ? `<ellipse class="st-b-vong" cx="${q.kh[0]}" cy="${q.kh[1]}" rx="${q.kh[2]}" ry="${q.kh[3]}"/>` : '';
        el.innerHTML = `<div class="st-b-hinh lon">${STB.canh('phong', null, vong)}</div><div class="st-b-p"><div class="st-b-hc"><p class="st-b-cau">${STB.anh(q.t)}</p></div><div class="st-b-hai2"></div></div>`;
        const l = STB.loaCau(K, q.doc); if (l) el.querySelector('.st-b-hc').prepend(l);
        ['yes', 'no'].forEach(v => { const b = STB.chuNut(v, () => K.tra(v), `st-b-dau to chu ${v === 'yes' ? 'dg' : 'sa'}`); b.lang = 'en'; b.dataset.v = v; if (K.v === v && (K.thi || K.khoa)) b.classList.add('chon'); if (!K.khoa && K.sai === v) b.classList.add('mo'); b.setAttribute('aria-pressed', K.v === v); b.disabled = K.khoa; el.querySelector('.st-b-hai2').appendChild(b); });
      },
      dung: (i, v) => v === (Q2[i].dung ? 'yes' : 'no'), chu: (i, v) => v, da: i => Q2[i].dung ? 'yes' : 'no', gt: i => Q2[i].gt, goi: i => [...Q2[i].goi, ...Q2[i].doc], dich: i => Q2[i].dung ? Q2[i].doc : [], dapV: i => Q2[i].dung ? 'yes' : 'no'
    });
  } });
  STB.Q.doc2 = Q2; STB.Q.vd2 = VD2;

  /* ================= Đọc viết 3: ghép chữ cái ================= */
  const W3 = [['fish', 'hsif', 'con cá'], ['bee', 'ebe', 'con ong'], ['frog', 'gofr', 'con ếch'], ['snake', 'kesan', 'con rắn'], ['monkey', 'yonmek', 'con khỉ'], ['giraffe', 'fagefir', 'con hươu cao cổ']];
  const Q3 = W3.slice(1).map(([w, x, v]) => ({ w, x, v, doc: en(cap(w) + '.'), gt: vi(`Đây là ${v}.`), goi: [...vi(STB.NOI.nghe)] })), DE3 = 'Bé nhìn tranh rồi chạm vào các chữ cái để ghép thành từ đúng.'; vi(DE3);
  const oChu = (w, v, cls) => `<div class="st-b-o ${cls || ''}" lang="en">${w.split('').map((_, i) => `<span class="${v[i] ? 'day' : ''}">${v[i] || ''}</span>`).join('')}</div>`;
  const chu3 = (i, v) => (v || []).map(k => Q3[i].x[k]).join('');
  const xep = w => { const q = Q3.find(z => z.w === w), d = []; for (const k of w) { const j = q.x.split('').findIndex((y, t) => y === k && !d.includes(t)); d.push(j); } return d; };
  ST.phan({ id: 'doc3', ky: 'doc', so: 3, ten: 'Ghép chữ cái thành từ', cau: Q3.length, lai: true, mo(h, c) {
    STB.chay(h, c, Q3.length, {
      de: DE3, en: 'Look at the pictures. Look at the letters. Write the words.',
      vd: el => { el.className += ' doc'; const [w, x] = W3[0]; el.innerHTML = STB.hinh('fish') + oChu(w, w.split(''), 'xong') + `<div class="st-b-chu nho" lang="en">${x.split('').map(k => `<span class="st-b-t dung">${k}</span>`).join('')}</div>`; },
      ve(i, el, K) {
        const q = Q3[i], v = Array.isArray(K.v) ? K.v : []; el.innerHTML = `<div class="st-b-hinh">${STB.hinh(q.w)}</div><div class="st-b-p"></div>`; const p = el.querySelector('.st-b-p');
        const o = STB.el('', 'st-b-o' + (K.dung ? ' xong' : K.dap ? ' dap' : '')); o.lang = 'en'; const giu = !K.thi && K.sai ? 1 : 0;
        q.w.split('').forEach((_, j) => { const b = document.createElement('span'); b.textContent = v[j] == null ? '' : q.x[v[j]]; if (v[j] != null) b.className = 'day'; o.appendChild(b); }); o.setAttribute('aria-label', `Bé đã ghép: ${chu3(i, v) || 'chưa có chữ nào'}`); p.appendChild(o);
        const lai = () => { el.innerHTML = ''; this.ve(i, el, K); }, them = k => { const w = v.concat(k); Sfx.tap(); if (w.length === q.w.length && !K.thi) return K.tra(w); K.dat(w); lai(); };
        const t = STB.el('', 'st-b-chu'); t.lang = 'en'; q.x.split('').forEach((k, j) => { const b = STB.chuNut(k, () => { if (!K.khoa && !v.includes(j)) them(j); }, 'st-b-t' + (v.includes(j) ? ' dung' : ''), 'Chữ ' + k); b.dataset.j = j; b.disabled = K.khoa || v.includes(j); t.appendChild(b); }); if (!K.khoa) p.appendChild(t);
        const ph = STB.el('', 'st-b-phu'); if (!K.khoa) ph.appendChild(STB.chuNut('Xoá một chữ', () => { if (v.length <= giu) return; Sfx.tap(); K.dat(v.slice(0, -1)); lai(); }, 'btn white sm')); if (K.sai != null || K.khoa) { const l = STB.loaCau(K, q.doc); if (l) ph.appendChild(l); } p.appendChild(ph);
        K.phim(e => { if (K.khoa || e.ctrlKey || e.metaKey) return; if (e.key === 'Backspace') { e.preventDefault(); if (v.length > giu) { K.dat(v.slice(0, -1)); lai(); } } else { const j = q.x.split('').findIndex((k, z) => k === e.key.toLowerCase() && !v.includes(z)); if (j >= 0) them(j); } });
      },
      sauSai: i => xep(Q3[i].w).slice(0, 1),
      dung: (i, v) => chu3(i, v) === Q3[i].w, chu: chu3, da: i => Q3[i].w, gt: i => Q3[i].gt, goi: i => [...Q3[i].goi, ...Q3[i].doc], dich: i => Q3[i].doc, dapV: i => xep(Q3[i].w), trong: v => !Array.isArray(v) || !v.length
    });
  } });
  STB.Q.doc3 = Q3; STB.Q.vd3 = W3[0];

  /* ================= Đọc viết 4: đoạn văn về con voi ================= */
  const B4 = [
    ["I am a big, grey animal. I've got two very big ", 0, ' and four long ', 1, '.'],
    ["I've got a long nose, and I can pick up things with it. I eat ", 2, ' and I drink a lot of ', 3, '.'],
    ["I can't fly, but I can walk and swim. You can see me in a ", 4, '. Children like me and they take ', 5, ' of me.'],
    ['What am I? I am an elephant!']
  ];
  const W4 = ['ears', 'legs', 'fruit', 'water', 'zoo', 'photos'], HOP = ['photos', 'clock', 'legs', 'ears', 'water', 'pencil', 'zoo', 'fruit'];
  const V4 = { legs: 'Voi có bốn cái chân dài.', fruit: 'Voi ăn hoa quả.', water: 'Voi uống rất nhiều nước.', zoo: 'Bé có thể gặp voi ở sở thú.', photos: 'Các bạn nhỏ chụp ảnh voi.' }, G4 = { legs: 'Voi có bốn cái gì nhỉ?', fruit: 'Voi ăn gì nhỉ?', water: 'Voi uống gì nhỉ?', zoo: 'Bé gặp voi ở đâu nhỉ?', photos: 'Các bạn nhỏ chụp gì nhỉ?' };
  const C4 = { legs: "I've got two very big ears and four long legs.", fruit: 'I eat fruit and I drink a lot of water.', water: 'I eat fruit and I drink a lot of water.', zoo: 'You can see me in a zoo.', photos: 'Children like me and they take photos of me.' };
  const Q4 = W4.slice(1).map(w => ({ w, gt: vi(V4[w]), goi: vi(G4[w]), doc: en(C4[w]) })); HOP.forEach(w => en(cap(w) + '.'));
  const DE4 = 'Bé đọc bài về con voi rồi chọn từ trong hộp cho mỗi chỗ trống.'; vi(DE4);
  const doan = (f, d) => d.map(b => `<p>${b.map(x => typeof x === 'number' ? f(x) : esc(x)).join('')}</p>`).join('');
  ST.phan({ id: 'doc4', ky: 'doc', so: 4, ten: 'Chọn từ điền vào bài', cau: Q4.length, lai: true, mo(h, c) {
    STB.chay(h, c, Q4.length, {
      de: DE4, en: 'Read this. Choose a word from the box.', cuon: h => { const n = h.querySelector('.st-b-lo.nay'); if (n) n.scrollIntoView({ block: 'center' }); },
      vd: el => { el.className += ' doc'; el.innerHTML = STB.hinh('elephant') + `<div class="st-b-doan" lang="en"><p>I've got two very big <b class="st-b-lo vd">ears</b></p></div><div class="st-b-tu mot"><span class="st-b-w">${STB.hinh('ears')}<b lang="en">ears</b></span></div>`; },
      ve(i, el, K) {
        el.innerHTML = `<div class="st-b-doc4"><div class="st-b-voi">${STB.hinh('elephant', null, 'Con voi')}</div><div class="st-b-doan" lang="en">${doan(x => x === 0 ? '<b class="st-b-lo vd">ears</b>' : `<button type="button" class="st-b-lo${x - 1 === i ? ' nay' : ''}${K.all[x - 1] ? ' day' : ''}${x - 1 === i && K.dung ? ' xong' : ''}${x - 1 === i && K.dap ? ' dap' : ''}" data-lo="${x - 1}" aria-label="Chỗ trống ${x}${K.all[x - 1] ? ', ' + K.all[x - 1] : ''}"><i>${x}</i>${esc(K.all[x - 1] || '')}</button>`, B4)}</div></div><div class="st-b-p"><div class="st-b-tu"></div></div>`;
        el.querySelectorAll('[data-lo]').forEach(b => { b.onclick = () => K.di(+b.dataset.lo); if (!K.thi) b.tabIndex = -1; });
        const t = el.querySelector('.st-b-tu');
        HOP.forEach(w => { const da = w === W4[0] || K.all.some((v, j) => v === w && j !== i), b = STB.chuNut(`${STB.hinh(w)}<b lang="en">${w}</b>`, () => K.tra(w), 'st-b-w' + (da ? ' da' : '') + (K.v === w && (K.thi || K.khoa) ? ' chon' : '') + (!K.khoa && K.sai === w ? ' mo' : '')); b.dataset.w = w; b.disabled = K.khoa || w === W4[0]; b.setAttribute('aria-pressed', K.v === w); t.appendChild(b); });
        const l = STB.loaCau(K, Q4[i].doc); if (l && K.khoa) el.querySelector('.st-b-p').appendChild(l);
      },
      sauSai: () => null,
      dung: (i, v) => v === Q4[i].w, chu: (i, v) => v, da: i => Q4[i].w, gt: i => Q4[i].gt, goi: i => Q4[i].goi, dich: i => Q4[i].doc, dapV: i => Q4[i].w
    });
  } });
  STB.Q.doc4 = Q4; STB.Q.hop4 = HOP; STB.Q.bai4 = B4;

  /* ================= Đọc viết 5: ba tranh kể chuyện chiếc bánh; đáp án lấy từ STB.D.banh ================= */
  const S5 = D.banh;
  const VD5 = [{ tr: 0, q: 'Where are the children?', t: 'in the ', w: S5[0].noi }, { tr: 0, q: 'How many children are there?', t: '', w: SO[S5[0].tre] }];
  const Q5 = [
    { tr: 0, q: 'What is on the table?', t: 'a ', w: S5[0].ban, goi: 'Bé nhìn xem trên bàn có gì nhé.', gt: 'Trên bàn có một chiếc bánh.' },
    { tr: 1, q: 'What animal is eating the cake?', t: 'a ', w: S5[1].an, goi: 'Bé nhìn xem con gì đang ăn bánh nhé.', gt: 'Con chó đang ăn bánh.' },
    { tr: 1, q: 'What toy has the boy got?', t: 'a ', w: S5[1].trai, goi: 'Bé nhìn xem bạn trai cầm gì nhé.', gt: 'Bạn trai cầm một quả bóng.' },
    { tr: 2, q: 'What fruit are the children eating?', t: 'some ', w: S5[2].an, goi: 'Bé nhìn xem hai bạn đang ăn quả gì nhé. Có nhiều quả thì cuối từ có chữ s.', gt: 'Hai bạn đang ăn chuối. Có nhiều quả nên cuối từ có chữ s.' },
    { tr: 2, q: 'Where is the dog now?', t: `${S5[2].dog[0]} the `, w: S5[2].dog[1], goi: 'Bé nhìn xem con chó ngồi dưới cái gì nhé.', gt: 'Con chó ngồi dưới gốc cây.' }
  ];
  Q5.forEach(q => { q.goi = vi(q.goi); q.gt = vi(q.gt); q.hoi = en(q.q); q.dich = en(cap(`${q.t}${q.w}.`)); });
  const DE5 = 'Bé xem tranh, đọc câu hỏi rồi viết một từ vào chỗ trống.'; vi(DE5);
  ST.phan({ id: 'doc5', ky: 'doc', so: 5, ten: 'Xem tranh, viết một từ', cau: Q5.length, lai: true, mo(h, c) {
    STB.chay(h, c, Q5.length, {
      de: DE5, en: 'Look at the pictures and read the questions. Write one-word answers.',
      vd: el => { el.innerHTML = STB.canh('banh', 0) + `<div>${VD5.map(q => `<div class="st-b-vd5"><p class="st-b-cau">${STB.anh(q.q)}</p><p class="st-b-dong" lang="en">${esc(q.t)}<b>${q.w}</b></p></div>`).join('')}</div>`; },
      ve(i, el, K) {
        const q = Q5[i], v = K.v || '', giu = !K.thi && K.sai ? 1 : 0, MAX = 12;
        el.innerHTML = `<div class="st-b-hinh lon"><div class="st-b-ba">${[0, 1, 2].map(j => `<i class="${j === q.tr ? 'nay' : ''}">${j + 1}</i>`).join('')}</div>${STB.canh('banh', q.tr)}</div><div class="st-b-p"><div class="st-b-hc"><p class="st-b-cau">${STB.anh(q.q)}</p></div><p class="st-b-dong${K.dung ? ' xong' : K.dap ? ' dap' : ''}" lang="en" aria-live="polite">${esc(q.t)}<b>${esc(v)}${!K.khoa ? '<u></u>' : ''}</b>${giu && !K.khoa ? `<small lang="vi">${q.w.length} chữ cái</small>` : ''}</p></div>`;
        const p = el.querySelector('.st-b-p'), l = STB.loaCau(K, q.hoi); if (l) p.querySelector('.st-b-hc').prepend(l);
        const go = k => { if (K.khoa) return; if (k === '=') { if (v.length > giu || !giu && v) K.tra(v); return; } const w = k === '<' ? (v.length > giu ? v.slice(0, -1) : v) : v.length < MAX ? v + k : v; if (w !== v) { K.dat(w); el.innerHTML = ''; this.ve(i, el, K); } };
        if (!K.khoa) p.appendChild(STB.banPhim(go, !K.thi));
        K.phim(e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Backspace') { e.preventDefault(); go('<'); } else if (e.key === 'Enter' && !K.thi && !/^BUTTON$/.test((document.activeElement || {}).tagName)) go('='); else if (/^[a-zA-Z]$/.test(e.key)) go(e.key.toLowerCase()); });
      },
      sauSai: i => Q5[i].w[0],
      dung: (i, v) => String(v).trim().toLowerCase() === Q5[i].w, chu: (i, v) => v, da: i => Q5[i].w, gt: i => Q5[i].gt, goi: i => Q5[i].goi, dich: i => Q5[i].dich, dapV: i => Q5[i].w
    });
  } });
  STB.Q.doc5 = Q5; STB.Q.vd5 = VD5;
})();
