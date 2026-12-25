/* Gợi ý bằng hình ngay lần sai đầu, và màn chơi gọn. Bọc runQuiz: câu nào chưa có q.help thì dựng hình theo dạng câu; câu nào không có hình riêng thì hiện dòng nhắc. */
const GY = (() => {
  const so = (n, k) => `<em style="--i:${k}">${n}</em>`;
  /* Khung 10 ô (một hay hai khung): mỗi ô {c: màu, n: số hiện lên khi đếm} */
  const khung = o => {
    const K = []; for (let i = 0; i < Math.max(o.length, 1); i += 10) K.push(o.slice(i, i + 10));
    let d = 0;
    return `<div class="gytf${K.length > 1 ? ' hai' : ''}">${K.map(k => `<div class="tf${K.length > 1 ? ' sm' : ''}">${Array.from({ length: 10 }, (_, i) => k[i] ? `<i><b class="cb ${k[i].c}">${k[i].n == null ? '' : so(k[i].n, k[i].k == null ? d++ : k[i].k)}</b></i>` : '<i></i>').join('')}</div>`).join('')}</div>`;
  };
  const day = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const eq = (a, op, b, r) => `<div class="eq">${a} ${SGN(op)} ${b} ${SGN('=')} ${r}</div>`, HOI = '<span class="q">?</span>';
  const buoc = a => `<div class="lusteps gyb">${a.map(x => `<span>${x}</span>`).join('')}</div>`;
  const hang = (en, a, b) => en ? `${a} <small>${a === 1 ? 'ten' : 'tens'}</small> ${b} <small>${b === 1 ? 'one' : 'ones'}</small>` : `${a} <small>chục</small> ${b} <small>đơn vị</small>`;
  const F = {
    gop(m, q) { const a = +m[1], b = +m[2]; return a + b > 20 ? '' : khung(day(a + b, i => ({ c: i < a ? '' : 'c2', n: i + 1 }))); },
    tach(m, q) { const w = +m[1], a = +m[2]; return w > 20 ? '' : khung(day(w, i => i < a ? { c: '' } : { c: 'c2', n: i - a + 1 })); },
    cong(m, q) { const a = +m[1], b = +m[2]; if (a + b > 20 || !b || !a) return ''; const l = Math.max(a, b), s = Math.min(a, b); return khung(day(l + s, i => i < l ? { c: '' } : { c: 'c2', n: i + 1 })) + eq(a, '+', b, HOI); },
    congmay(m, q) { const a = +m[1], b = +m[2]; if (a + b > 20 || !b) return ''; return khung(day(a + b, i => i < a ? { c: '' } : { c: 'c2', n: i - a + 1 })) + eq(a, '+', HOI, a + b); },
    tru(m, q) { const a = +m[1], b = +m[2]; if (a > 20 || !b) return ''; return khung(day(a, i => i < a - b ? { c: '' } : { c: 'gyx', n: i, k: a - 1 - i })) + eq(a, '-', b, HOI); },   /* đếm lùi từ số lớn, khớp lời đọc */
    thutu(m, q) { const s = m[1].split(',').map(Number), d = s[1] - s[0], t = (d > 0 ? '+' : '−') + Math.abs(d); return `<div class="train gyr">${s.map((v, i) => `<span class="${v === +q.a ? 'miss' : ''}">${v === +q.a ? '?' : v}${i < s.length - 1 ? `<u>${t}</u>` : ''}</span>`).join('')}</div>`; },
    ss(m, q) { const a = +m[1], b = +m[2]; if (Math.max(a, b) <= 10) return luPairs(a, b); return `<div class="gyh">${[a, b].map(n => `<div><b>${n}</b>${luSt(n)}</div>`).join('')}</div>`; },
    chucdv(m, q, en) { const n = +m[1], t = Math.floor(n / 10), u = n % 10; let d = 0; return luBox(luSt(n)) + `<div class="gyc">${day(t, i => `<i class="t">${so((i + 1) * 10, d++)}</i>`).join('')}${day(u, i => `<i>${so(t * 10 + i + 1, d++)}</i>`).join('')}</div>`; },
    cdv(m, q, en) { return luBox(luSt(+m[1])) + `<div class="bignum">${m[1]}</div>`; },
    nghe(m, q) { return q.vis + luBox(luSt(+m[1])); },
    nhatbe(m, q, en) { return `<table class="gyt"><tr><th>${en ? 'Tens' : 'Chục'}</th><th>${en ? 'Ones' : 'Đơn vị'}</th></tr>${m[1].split(',').map(n => `<tr><td>${Math.floor(n / 10)}</td><td>${n % 10}</td></tr>`).join('')}</table>`; },
    lien(m, q) { const n = +m[1], r = +q.a; return `<div class="train">${[-2, -1, 0, 1, 2].map(d => n + d).filter(x => x >= 0 && x <= 100).map(x => `<span class="${x === r ? 'miss' : ''}">${x === r ? '?' : x}</span>`).join('')}</div>`; },
    c100(m, q, en) { const a = +m[1], b = +m[2], u = [a % 10, b % 10], t = [Math.floor(a / 10), Math.floor(b / 10)]; return `<div class="gyh">${luSt(a)}${luSt(b)}</div>` + buoc([`<small>${en ? 'Ones' : 'Đơn vị'}</small> ${u[0]} + ${u[1]}`, `<small>${en ? 'Tens' : 'Chục'}</small> ${t[0]} + ${t[1]}`]); },
    t100(m, q, en) { const a = +m[1], b = +m[2], u = [a % 10, b % 10], t = [Math.floor(a / 10), Math.floor(b / 10)]; return luBox(luSticks(t[0], u[0], { cross: u[1], crossT: t[1] })) + buoc([`<small>${en ? 'Ones' : 'Đơn vị'}</small> ${u[0]} − ${u[1]}`, `<small>${en ? 'Tens' : 'Chục'}</small> ${t[0]} − ${t[1]}`]); }
  };
  const D = [[/^tg(\d+)\+(\d+)$/, 'gop'], [/^tg(\d+)-(\d+)$/, 'tach'], [/^c(\d+)\+(\d+)$/, 'cong'], [/^c\?(\d+)\+(\d+)$/, 'congmay'], [/^t(\d+)-(\d+)$/, 'tru'], [/^tt([\d,]+)$/, 'thutu'], [/^ss(\d+)-(\d+)$/, 'ss'],
    [/^cdv(\d+)$/, 'cdv'], [/^sl(\d+)$/, 'nghe'], [/^sb([\d,]+)$/, 'nhatbe'], [/^sa(\d+)(?:true|false)$/, 'lien'], [/^C(\d+)\+(\d+)$/, 'c100'], [/^T(\d+)-(\d+)$/, 't100'], [/^l(\d+)\+(\d+)$/, 'c100'], [/^l(\d+)-(\d+)$/, 't100']];
  function hinh(q, L) {
    const k = String(q.key || ''), en = L === 'en';
    if (/^cd\d+$/.test(k)) return /<rect/.test(q.vis || '') ? F.chucdv(k.match(/(\d+)/), q, en) : '';   /* "cd" còn là câu tờ lịch, câu đó không có que tính */
    for (const [r, f] of D) { const m = k.match(r); if (m) return F[f](m, q, en) || ''; }
    return '';
  }
  /* Lời gợi ý cũ chưa khớp câu hỏi thì đổi (chỉ Toán, Maths) */
  function loi(q) {
    const k = String(q.key || ''), t = (q.t && q.t.vi) || ''; let m;
    if (/^dt/.test(k) && /thấp/.test(t)) return T('Các cây mọc trên cùng một mặt đất. Cây thấp hơn thì ngọn ở gần mặt đất hơn.', 'They all stand on the ground. The shorter one is closer to the ground.');
    if ((m = k.match(/^tt([\d,]+)$/))) { const s = m[1].split(',').map(Number), d = s[1] - s[0]; if (s[0] === +q.a && d === 1) return T('Bé nhìn số đứng sau dấu hỏi rồi bớt đi 1 nhé.', 'Look at the number after the gap. It is one less.'); }
    if ((m = k.match(/^c(\d+)\+(\d+)$/)) && (+m[1] === 0 || +m[2] === 0)) return T('Cộng với 0 nghĩa là không thêm gì cả. Số vẫn giữ nguyên như lúc đầu.', 'Add 0 means add nothing. The number stays the same.');
    return null;
  }
  /* Dòng nhắc bằng chữ. Câu nghe và các môn không phải Toán thì không in lời gợi ý, vì lời đó thường chứa sẵn đáp án */
  function chu(q, cfg) {
    const k = String(q.key || ''), toan = cfg.subj === 'toan' || cfg.subj === 'maths'; let m;
    if (!toan || q.speak || q.play || /^sl\d/.test(k)) return T('Bé bấm Nghe lại rồi nghe thật kĩ nhé.', 'Tap Listen again and listen carefully.');
    if ((m = k.match(/^c\?(\d+)\+(\d+)$/))) return T(`Bé đếm tiếp từ ${m[1]} đến ${+m[1] + +m[2]}: có mấy chấm xanh?`, `Count on from ${m[1]} to ${+m[1] + +m[2]}. How many blue dots?`);
    return q.hint;
  }
  const nhac = (h, L, giu) => { const a = h && (h[L] || h.vi), b = L === 'en' && h && h.vi && h.vi !== a ? h.vi : ''; return a ? `<p class="lutip gyl"${giu ? ' data-giu' : ''}>${esc(a)}${b ? `<small>${esc(b)}</small>` : ''}</p>` : ''; };
  return {
    them(q, cfg) {
      if (!q || q.gy) return q;
      const toan = cfg.subj === 'toan' || cfg.subj === 'maths', moi = toan && loi(q); if (moi) q.hint = moi;
      let h = q.help || '';
      if (!h && toan) try { h = hinh(q, cfg.L); } catch (e) { h = ''; }
      return Object.assign(q, { gy: 1, help: h + nhac(chu(q, cfg), cfg.L, !h) || null });
    }, hinh
  };
})();
runQuiz = (cu => cfg => { const f = cfg.make; return cu(Object.assign({}, cfg, { make: i => GY.them(f(i), cfg) })); })(runQuiz);
/* Lõi đổ q.help vào khung hình. Đưa dòng nhắc xuống chỗ báo đúng sai; câu không có hình gợi ý thì trả lại y nguyên hình cũ (còn số bé đã đếm);
   khung vốn trống thì hình gợi ý nằm dưới lời báo, để bố cục hai cột trên máy ngang không đổi chỗ các đáp án */
ACT.ans = (cu => el => {
  const v = $('.qvis'), cuC = v ? [...v.childNodes] : [], r = cu(el), l = v && v.isConnected && v.querySelector(':scope > .gyl'), fb = $('#fb');
  if (!l && fb && GY.nho && GY.nho.v === v && el.classList.contains('wrong') && !fb.contains(GY.nho.l)) fb.appendChild(GY.nho.l);   /* sai lần nữa: lõi viết lại lời báo, giữ dòng nhắc */
  if (!l || !fb) return r;
  GY.nho = { v, l };
  const giu = l.hasAttribute('data-giu'); fb.appendChild(l);
  if (!giu && !cuC.length) { const s = $('#storyslot'); if (s) { const d = document.createElement('div'); d.className = 'gyo'; d.append(...v.childNodes); s.prepend(d); } }
  if (giu || !cuC.length) { v.replaceChildren(...cuC); v.classList.remove('helped'); } else delete v.dataset.k;
  return r;
})(ACT.ans);
