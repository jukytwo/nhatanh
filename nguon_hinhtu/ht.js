/* Đặt hình từ vựng (HTV) vào chỗ biểu tượng cảm xúc. Dữ liệu bài (trường e) giữ nguyên nên khóa lưu, đáp án, cách tránh hai hình trùng không đổi: chỉ thay phần nhìn thấy, sau khi trang đã vẽ xong và trước khi màn hình hiện.
   Chỉ thay khi biết chắc từ: đúng cả biểu tượng lẫn từ trong HTB. Không rõ từ thì để nguyên biểu tượng. */
const HT = (() => {
  const bo = e => String(e || '').replace(/\uFE0F/g, '').trim(), chu = w => String(w || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
  const B = new Map(), CO = new Set(), KHO = {}; let so = 0;
  Object.keys(HTB).forEach(k => HTB[k].split(';').forEach(d => { const [e, w] = d.split('|'); CO.add(bo(e)); w.split(',').forEach(x => B.set(bo(e) + '|' + chu(x), k)); }));
  const tim = (e, w) => B.get(bo(e) + '|' + chu(w)) || '';
  /* làm tròn một số lẻ cho nhẹ; mã clipPath mỗi lần một khác để hai hình giống nhau trên một trang không vướng nhau */
  const svg = k => { const h = KHO[k] || (KHO[k] = HTV[k]().replace(/(\.\d)\d+/g, '$1').replace(/\.0(?!\d)/g, '')); so++; return `<svg class="ht" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-ht="${k}">${h.replace(/ht-[a-z]+/g, m => m + so)}</svg>`; };
  /* các chỗ có thể ghi từ của một hình, chỗ chắc nhất trước */
  function tu(el, e) {
    const p = el.parentElement, L = [el.dataset.tu]; if (!p) return L;
    L.push(p.dataset.w); ['.wl', '.tw', 'b', 'small'].forEach(s => { const x = p.querySelector(':scope > ' + s); if (x) L.push(x.textContent); });
    if (el.nextSibling && el.nextSibling.nodeType === 3) L.push(el.nextSibling.textContent);
    const mot = D => { const x = (D || []).filter(w => bo(w.e) === e); return x.length === 1 ? x[0].w : ''; };
    if (p.classList.contains('qvis') && CUR && CUR.cfg && CUR.cfg.mode === 'ghep') L.push(mot((CUR.cfg.it || {}).tu));   /* Ghép tiếng: hình gợi ý không kèm chữ */
    const c = el.closest('[data-to^="l/"]'); if (c) { const u = IDX[c.dataset.to.split('/')[2]], w = u && !u.ic && (u.tu || u.words || [])[0]; if (w && bo(w.e) === e) L.push(w.w); }   /* thẻ bài: hình là từ đầu tiên của bài */
    return L;
  }
  function thay(el) {
    if (el.firstElementChild) return; const e = bo(el.textContent); if (!CO.has(e)) return;
    for (const w of tu(el, e)) { const k = w && tim(e, w); if (!k) continue;
      el.innerHTML = svg(k); const b = el.closest('button'); if (b && !b.textContent.trim() && !b.hasAttribute('aria-label')) b.setAttribute('aria-label', 'Hình'); return; }
  }
  const quet = n => { if (n.nodeType !== 1) return; if (n.classList.contains('emo')) thay(n); n.querySelectorAll('.emo').forEach(thay); };
  new MutationObserver(L => L.forEach(m => { if (m.target.nodeType === 1 && m.target.classList.contains('emo')) thay(m.target); m.addedNodes.forEach(quet); })).observe(document.body, { childList: true, subtree: true });
  /* chỗ hình đứng một mình không có chữ (mức khó của Luyện, Ôn từ): ghi sẵn từ vào data-tu */
  const ghi = (h, w) => typeof h === 'string' && w ? h.replace(/<span class="emo( doi)?">/, (m, d) => `<span class="emo${d || ''}" data-tu="${esc(w)}">`) : h;
  ['e_tu', 'e_nghe', 'e_am'].forEach(k => { const f = LGEN[k]; if (!f) return; LGEN[k] = function () { const q = f.apply(this, arguments); if (!q) return q; const w = k === 'e_am' ? String(q.fix).slice(2) : q.fix;
    (q.opts || []).forEach(o => { o.h = ghi(o.h, o.v); }); q.vis = ghi(q.vis, w); if (q.help) q.help.vis = ghi(q.help.vis, w); return q; }; });
  otHinh = (f => x => ghi(f(x), x.w))(otHinh);
  return { tim, svg, thay, bo, chu, B };
})();
