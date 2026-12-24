# -*- coding: utf-8 -*-
"""Cách chơi tự động phần của người B (Đọc viết, Nói), dùng trong thu.py. Đáp án lấy từ STB.Q, trả lời bằng cú bấm thật."""
NUT = '.st-b-chan button'
def _tra(T, id, i, dung):
    g = T.g
    if id == 'doc1': v = g.evaluate('i => STB.Q.doc1[i].dung', i); g.click(f'.st-b-dau.to[data-v="{int(v == dung)}"]')
    elif id == 'doc2': v = g.evaluate('i => STB.Q.doc2[i].dung', i); g.click(f'.st-b-dau.to[data-v="{"yes" if v == dung else "no"}"]')
    elif id == 'doc3':
        w = g.evaluate('i => STB.Q.doc3[i].w', i); g.evaluate('1')
        while g.query_selector('.st-b-o .day') and g.query_selector('.st-b-phu .white') and dung and not g.query_selector('.st-b-loi.bad'): g.click('.st-b-phu .white')
        co = g.eval_on_selector_all('.st-b-o .day', 'e => e.length'); w2 = w if dung else w[::-1] if w[::-1] != w else w[1:] + w[0]
        for ch in w2[co:] if dung else w2:
            n = [b for b in g.query_selector_all('.st-b-t:not([disabled])') if b.inner_text() == ch]
            if not n: n = g.query_selector_all('.st-b-t:not([disabled])')
            if not n: break
            n[0].click()
    elif id == 'doc4': w = g.evaluate('i => STB.Q.doc4[i].w', i); g.click(f'.st-b-w[data-w="{w if dung else ("clock" if i % 2 else "pencil")}"]')
    elif id == 'doc5':
        w = g.evaluate('i => STB.Q.doc5[i].w', i); k = lambda c: next(b for b in g.query_selector_all('.st-b-k') if b.inner_text().strip().lower() == c)
        while (g.inner_text('.st-b-dong b') or '').strip() and T.g.evaluate("(document.querySelector('.st-b-dong b').firstChild || {}).nodeType === 3") and not g.query_selector('.st-b-loi.bad'): g.click('.st-b-k.xoa')
        co = g.evaluate("(() => { const n = document.querySelector('.st-b-dong b').firstChild; return n && n.nodeType === 3 ? n.data.length : 0; })()")
        for c in (w[co:] if dung else 'xz'): k(c).click()
        if g.query_selector('.st-b-k.xg'): g.click('.st-b-k.xg')
def _bam(T, chu):
    for b in T.g.query_selector_all(NUT):
        if chu in b.inner_text(): b.click(); return True
    return False
def luyen(T, id, dung):
    g = T.g
    if id.startswith('doc'):
        g.click(f'{NUT}:has-text("Bắt đầu")')
        for i in range(5):
            _tra(T, id, i, dung)
            if not dung: g.wait_for_selector('.st-b-loi.bad'); g.wait_for_timeout(720); _tra(T, id, i, False)
            g.wait_for_selector(f'{NUT}:has-text("Câu tiếp"), {NUT}:has-text("Xong")'); _bam(T, 'Xong' if i == 4 else 'Câu tiếp')
    elif id == 'noi1':
        n = g.evaluate('STB.Q.noi1.length')
        for i in range(n):
            q = g.evaluate('i => { const q = STB.Q.noi1[i]; return { k: q.k, v: q.v, cho: q.cho }; }', i)
            def lam(ok):
                g.wait_for_timeout(30)
                if q['k'] == 'cham': _svg(T, f'.st-b-vat[data-vat="{q["v"] if ok else ("duck" if q["v"] == "flowers" else "flowers")}"]')
                else:
                    v = q['v'] if ok else next(x for x in ('guitar', 'sock', 'cake') if g.is_enabled(f'.st-b-xt[data-the="{x}"]'))
                    if 'chon' not in (g.get_attribute(f'.st-b-xt[data-the="{v}"]', 'class') or ''): g.click(f'.st-b-xt[data-the="{v}"]')
                    _svg(T, f'.st-b-cho[data-cho="{q["cho"]}"]')
            if not dung: lam(False); g.wait_for_timeout(950)
            if not g.query_selector(NUT): lam(True)
            g.wait_for_selector(NUT); g.click(NUT)
    else:
        n = T.g.evaluate('id => ST.P[id].cau', id)
        for i in range(n): g.wait_for_selector(f'.st-b-so i:nth-child({i + 1}).nay'); g.click(f'{NUT}:has-text("{"Bé nói được" if dung else "Cần tập thêm"}")')
def _svg(T, sel):
    g = T.g; g.eval_on_selector(sel, "e => e.scrollIntoView({block:'center'})"); r = g.eval_on_selector(sel, "e => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }"); g.mouse.click(*r)
def thi_nua(T, id, dung):
    g = T.g; g.wait_for_selector(NUT)
    if g.query_selector(f'{NUT}:has-text("Bắt đầu")'): _bam(T, 'Bắt đầu')
    _tra(T, id, 0, dung)
def thi(T, id, dung):
    g = T.g; g.wait_for_selector(NUT)
    if g.query_selector(f'{NUT}:has-text("Bắt đầu")'): _bam(T, 'Bắt đầu')
    while _bam(T, 'Câu trước'): pass
    for i in range(5):
        _tra(T, id, i, dung)
        if i < 4: _bam(T, 'Câu sau')
    if g.query_selector('.st-b-loi.ok, .st-b-loi.bad'): raise AssertionError(id + ': thi mà lộ đúng sai')
    _bam(T, 'Xong phần này')
