# -*- coding: utf-8 -*-
"""Thử phần người B: python thu_b.py [noi_dung,luyen,thi,noi,anh,tran,cau]. Dựng trang riêng ở thu_b/trang.html từ web/index.html bằng gan.py, máy chủ cổng 8872, trình duyệt chặn mọi địa chỉ ngoài máy."""
import sys, os, re, json, subprocess; D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D + '/thu_b')
import may; from playwright.sync_api import sync_playwright
VIEC = (sys.argv[1] if len(sys.argv) > 1 else 'noi_dung,luyen,thi,noi,tran,cau').split(',')
subprocess.run([sys.executable, D + '/gan.py', os.environ.get('GOC', '/home/claude/nhatanh/index.html'), D + '/thu_b/trang.html'], check=True)
LOI = []; ok = 0
def kt(d, t):
    global ok
    if d: ok += 1
    else: LOI.append(t); print('  SAI:', t)
U = 'http://127.0.0.1:8872/thu_b/trang.html'; sv = may.mo(D)
IM = "Speech.say=(p,o)=>{Speech.token++;window.__noi=(window.__noi||[]).concat(p);return Promise.resolve()};ST.docB=t=>{Speech.token++;(window.__noi=window.__noi||[]).push({t,lang:'enb'});return Promise.resolve()};confetti=()=>{};"
def moi(p, w=390, h=844, mic=True):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
    c = b.new_context(viewport={'width': w, 'height': h}, has_touch=w < 1000, device_scale_factor=1); g = c.new_page()
    g.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    g.on('pageerror', lambda e: kt(False, 'lỗi JS ' + str(e)[:300])); g.on('console', lambda m: kt(False, 'console ' + m.text[:200]) if m.type == 'error' and 'ERR_' not in m.text and '404' not in m.text else None)
    if not mic: g.add_init_script("delete window.MediaRecorder")
    g.goto(U); g.wait_for_timeout(500)
    g.evaluate("()=>{if(!prof()){const r=newProfile('Bingo','🦜');if(r&&r.id&&!S.profiles.includes(r))S.profiles.push(r);S.cur=S.profiles[0].id;save()}}"); return b, g
def di(g, r, im=True):
    if im: g.evaluate(IM)
    g.evaluate("r=>{const o=document.querySelector('.overlay');if(o)o.remove();if(location.hash==='#/'+r)render();else location.hash='#/'+r}", r); g.wait_for_timeout(120)
def tran(g, t): 
    x = g.evaluate("()=>{const w=document.documentElement.clientWidth,o=[];document.querySelectorAll('.st-san *').forEach(e=>{if(e.closest('svg')&&e.tagName!=='svg')return;const r=e.getBoundingClientRect();if(r.width&&(r.right>w+1||r.left<-1))o.push(e.className||e.tagName)});return [document.documentElement.scrollWidth-w,o.slice(0,3)]}"); kt(x[0] <= 0 and not x[1], f'tràn {t} {x}')
def nho(g, t):   # vùng chạm từ 48 px
    x = g.evaluate("()=>[...document.querySelectorAll('.st-san button:not([disabled])')].filter(e=>!e.classList.contains('st-b-lo')).map(e=>[e.className,Math.round(e.getBoundingClientRect().width),Math.round(e.getBoundingClientRect().height)]).filter(x=>x[1]<48||x[2]<48).slice(0,4)"); kt(not x, f'nút nhỏ {t} {x}')
nut = lambda g, t: g.locator('.st-b .btn', has_text=re.compile('^' + t + '$')).first.click()
# trả lời câu i của phần đọc viết; dung: đúng hay sai
def tra(g, ph, dung, thi=False):
    i = g.evaluate("()=>+document.querySelector('.st-b-so .nay').textContent-1")
    q = g.evaluate("([p,i])=>{const q=STB.Q[p][i];return {dung:q.dung,w:q.w}}", [ph, i])
    if ph in ('doc1', 'doc2'):
        v = q['dung'] == dung; g.locator('.st-b-hai2 button').nth(0 if v else 1).click()
    elif ph == 'doc3':
        n = len(q['w']); da = g.locator('.st-b-o .day').count(); x = g.evaluate("i=>STB.Q.doc3[i].x", i)
        w = q['w']; used = g.evaluate("()=>[...document.querySelectorAll('.st-b-t')].map(e=>e.disabled)"); cho = list(w[da:])
        if not dung:
            r = sorted(cho); cho = r if r != cho else r[::-1]
            if ''.join(cho) == w[da:]: cho = [w[da+1], w[da]] + list(w[da+2:])
        for k in cho:
            j = next(z for z in range(len(x)) if x[z] == k and not used[z]); used[j] = True; g.locator(f'.st-b-t[data-j="{j}"]').click()
    elif ph == 'doc4': g.locator(f'.st-b-w[data-w="{q["w"] if dung else ("pencil" if not g.locator(".st-b-w.mo").count() else "clock")}"]').click()
    else:
        da = g.locator('.st-b-dong b').inner_text().strip()
        for k in (q['w'][len(da):] if dung else 'zz'): g.locator('.st-b-k', has_text=re.compile('^' + k + '$')).click()
        if not thi: g.locator('.st-b-k.xg').click()
DOC = [('doc1', 5), ('doc2', 5), ('doc3', 5), ('doc4', 5), ('doc5', 5)]
def luyen(g, ph, n, dung):
    di(g, 'st/p/' + ph); g.wait_for_selector('.st-b'); tran(g, ph + ' ví dụ'); nut(g, 'Bắt đầu')
    for i in range(n):
        tran(g, f'{ph} {i+1}'); nho(g, f'{ph} {i+1}'); tra(g, ph, dung)
        if not dung:
            kt(g.locator('.st-b-loi.bad').count() == 1, f'{ph} {i+1} không có gợi ý'); kt(g.locator('.st-b-chan .btn').count() == 0, f'{ph} {i+1} sang câu quá sớm'); tran(g, f'{ph} {i+1} gợi ý'); g.wait_for_timeout(720); tra(g, ph, False); 
        # bee: đã cho chữ b thì chỉ còn hai chữ e, lần hai luôn đúng
        kt(g.locator('.st-b-loi.' + ('ok' if dung or (ph == 'doc3' and i == 0) else 'bad')).count() == 1, f'{ph} {i+1} phản hồi'); tran(g, f'{ph} {i+1} xong'); nut(g, 'Xong' if i == n - 1 else 'Câu tiếp')
    g.wait_for_selector('.overlay'); t = g.locator('.overlay').inner_text(); kt(f'{n if dung else 0}/{n}' in t, f'{ph} kết quả {t[:80]}')
with sync_playwright() as p:
    if 'noi_dung' in VIEC:
        b, g = moi(p); R = g.evaluate(open(D + '/thu_b/noi_dung.js', encoding='utf-8').read())
        for x in R['sai']: kt(False, x)
        ok += R['dung']; [(di(g, x), g.wait_for_timeout(150), kt(len(g.locator('#app').inner_text()) > 40, 'màn cũ ' + x)) for x in ('home', 's/eng', 'tatca', 'ontu', 'ghepam', 's/toan', 's/tv', 'st')]; print('nội dung:', R['dung'], 'điều đúng;', R['tom']); b.close()
    if 'luyen' in VIEC:
        for w, h in ((390, 844), (360, 640)):
            b, g = moi(p, w, h)
            for d in (True, False):
                for ph, n in DOC: luyen(g, ph, n, d)
                if d is False:   # làm lại câu sai
                    g.locator('.overlay .btn', has_text='Làm lại 5 câu sai').click(); kt(g.locator('.st-b-so i').count() == 5, 'làm lại đủ câu'); 
            # làm lại đúng một câu sai
            di(g, 'st/p/doc4'); nut(g, 'Bắt đầu')
            for i in range(5):
                if i == 2: tra(g, 'doc4', False); g.wait_for_timeout(720)
                tra(g, 'doc4', True); nut(g, 'Xong' if i == 4 else 'Câu tiếp')
            kt('4/5' in g.locator('.overlay').inner_text(), 'ghi lần đầu'); g.locator('.overlay .btn', has_text='Làm lại 1 câu sai').click(); kt(g.locator('.st-b-so i').all_inner_texts() == ['3'], 'chỉ câu 3'); tra(g, 'doc4', True); nut(g, 'Xong'); kt(g.locator('.overlay').count() == 1, 'xong làm lại')
            b.close(); print('luyện', w, 'xong')
    if 'thi' in VIEC:
        for w, kieu in ((390, 'dung'), (360, 'sai'), (820, 'bo')):
            b, g = moi(p, w, 844); g.evaluate("()=>{stD().thi={id:Date.now(),b:'doc',i:0,a:{},cu:{},tg:{nghe:0,doc:0},t:Date.now()};save()}"); di(g, 'st/thi'); g.evaluate('window.__noi=[]')
            for ph, n in DOC:
                kt(g.locator(f'[data-phan="{ph}"]').count() == 1, f'thi tới {ph}'); nut(g, 'Bắt đầu')
                for i in range(n):
                    if kieu == 'bo' and i % 2: nut(g, 'Xong phần này' if i == n - 1 else 'Câu sau'); continue
                    tra(g, ph, kieu != 'sai', True); tran(g, f'thi {ph} {i+1}'); nho(g, f'thi {ph} {i+1}')
                    kt(g.locator('.st-b-loi:not(:empty)').count() == 0 and g.locator('.st-b-the .st-loa').count() == 0, f'thi {ph} {i+1} lộ gợi ý hay loa')
                    if i == 1:   # thoát, tải lại trang rồi vào tiếp
                        tr = g.locator('.st-b-the').inner_html(); g.evaluate("location.hash='#/st'"); g.wait_for_timeout(80); g.reload(); g.wait_for_timeout(500); di(g, 'st/thi'); kt(g.locator('.st-b-so .nay').inner_text() == '2', f'{ph} vào lại đúng câu'); boc = lambda s: re.sub(r'<svg.*?</svg>', '', s, flags=re.S); kt(boc(g.locator('.st-b-the').inner_html()) == boc(tr), f'{ph} vào lại giữ câu trả lời')
                        nut(g, 'Câu trước'); nut(g, 'Câu sau')
                    nut(g, 'Xong phần này' if i == n - 1 else 'Câu sau')
                if kieu == 'bo':
                    kt(g.locator('.st-b-hoi').count() == 1, f'{ph} hỏi khi còn câu trống'); nut(g, 'Làm nốt'); kt(g.locator('.st-b-so .nay').inner_text() == '2', f'{ph} về câu trống')
                    for _ in range(3): nut(g, 'Câu sau')
                    nut(g, 'Xong phần này'); g.locator('.st-b-hoi .btn', has_text='Xong phần này').click()
            g.wait_for_timeout(150); r = g.evaluate("()=>{const x=stD().gan;return x&&Object.fromEntries(['doc1','doc2','doc3','doc4','doc5'].map(k=>[k,x.a[k]]))}"); kt(r, 'có kết quả thi')
            mong = {'dung': 5, 'sai': 0, 'bo': 3}[kieu]
            for ph, n in DOC: kt(sum(x[0] for x in r[ph]) == mong and len(r[ph]) == n, f'thi {kieu} {ph} {r[ph]}'); kt(all(x[2] and x[3] for x in r[ph]), f'{ph} thiếu đáp án, giải thích')
            en = [x for x in g.evaluate('window.__noi||[]') if x.get('lang') != 'vi']; kt(not en, f'thi mà đọc tiếng Anh {en[:2]}'); tran(g, 'kết quả'); b.close(); print('thi', kieu, 'xong')
    if 'noi' in VIEC:
        def bam(g, x, y):
            r = g.locator('.st-b-canh').bounding_box(); s = r['width'] / 400
            if r['y'] < 70 or r['y'] + y * s > g.viewport_size['height']: g.evaluate("()=>document.querySelector('.st-b-canh').scrollIntoView({block:'center'})"); r = g.locator('.st-b-canh').bounding_box()
            g.mouse.click(r['x'] + x * s, r['y'] + y * s)
        for w in (390, 360):
            b, g = moi(p, w)
            for d in (True, False):
                di(g, 'st/p/noi1')
                for i in range(6):
                    q = g.evaluate("i=>{const q=STB.Q.noi1[i],F=STB.D.trai;return {k:q.k,v:q.v,cho:q.cho,c:F.cham[q.v],z:q.cho&&F.cho[q.cho]}}", i); tran(g, f'noi1 {i+1}'); nho(g, f'noi1 {i+1}')
                    for lan in range(1 if d else 2):
                        if q['k'] == 'cham': bam(g, *((q['c'][0], q['c'][1]) if d else (322, 100)))
                        elif d and i == 4:   # kéo thả
                            t = g.locator(f'[data-the="{q["v"]}"]'); t.scroll_into_view_if_needed(); a = t.bounding_box(); r = g.locator('.st-b-canh').bounding_box(); s = r['width'] / 400; g.mouse.move(a['x'] + 40, a['y'] + 40); g.mouse.down(); g.mouse.move(a['x'] + 40, a['y'] - 30, steps=4); g.mouse.move(r['x'] + q['z']['x'] * s, r['y'] + q['z']['y'] * s, steps=5); g.mouse.up()
                        else: g.locator('[data-the="%s"]' % (q['v'] if d else 'sock')).click(); bam(g, q['z']['x'], q['z']['y'] - 8)
                        if not d: g.wait_for_timeout(540)
                    kt(g.locator('.st-b-loi.' + ('ok' if d else 'bad')).count() == 1, f'noi1 {i+1} phản hồi {d}'); nut(g, 'Xong' if i == 5 else 'Câu tiếp')
                kt(('6/6' if d else '0/6') in g.locator('.overlay').inner_text(), f'noi1 kết quả {d}')
            for ph, n in (('noi2', 5), ('noi3', 8), ('noi4', 5)):
                di(g, 'st/p/' + ph)
                for i in range(n):
                    tran(g, f'{ph} {i+1}'); nho(g, f'{ph} {i+1}'); g.locator('.st-b-giup .btn').nth(0).click(); kt(g.locator('.st-b-hien.goi').inner_text(), 'gợi ý'); g.locator('.st-b-giup .btn').nth(1).click(); kt(g.locator('.st-b-hien.mau').inner_text(), 'mẫu')
                    if i == 0:
                        g.locator('.st-b-mc').click(); g.wait_for_selector('.st-b-mc.on'); g.wait_for_timeout(1300); tran(g, 'đang ghi'); g.locator('.st-b-mc').click(); g.wait_for_selector('.st-b-nl', timeout=4000); g.locator('.st-b-nl').click()
                    if i == 1: g.locator('.st-b-mc').click(); g.wait_for_selector('.st-b-mc.on')   # đang ghi mà sang câu
                    nut(g, 'Bé nói được' if i % 2 == 0 else 'Cần tập thêm')
                    g.wait_for_timeout(60); kt(not g.evaluate('!!KLR.cur'), f'{ph} còn ghi khi sang câu')
                kt(f'{(n + 1) // 2}/{n}' in g.locator('.overlay').inner_text(), ph + ' kết quả'); g.locator('.overlay .btn', has_text='Tập thêm').click(); kt(g.locator('.st-b-so i').count() == n // 2, ph + ' tập thêm')
            g.locator('.st-b-mc').click(); g.wait_for_selector('.st-b-mc.on'); g.evaluate("location.hash='#/st'"); g.wait_for_timeout(200); kt(not g.evaluate('!!KLR.cur'), 'rời màn còn ghi'); b.close(); print('nói', w, 'xong')
        b, g = moi(p, 390, 844, False); di(g, 'st/p/noi4'); kt('chưa dùng được micro' in g.locator('.st-b-mic').inner_text(), 'không có micro'); b.close()
    if 'tran' in VIEC or 'anh' in VIEC:
        for w, h in ((360, 640), (390, 844), (820, 1180), (1180, 820)):
            b, g = moi(p, w, h)
            for ph in ('doc1', 'doc2', 'doc3', 'doc4', 'doc5', 'noi1', 'noi2', 'noi3', 'noi4'):
                di(g, 'st/p/' + ph); g.wait_for_timeout(100); tran(g, f'{ph} {w}')
                chup = lambda t: 'anh' in VIEC and g.screenshot(path=f'{D}/thu_b/anh/{w}_{ph}_{t}.png', full_page=True)
                chup('a')
                if ph[0] == 'd': nut(g, 'Bắt đầu'); chup('b'); tran(g, f'{ph} {w} câu'); tra(g, ph, False); tran(g, f'{ph} {w} sai'); g.evaluate('window.scrollTo(0,0)'); chup('c'); 'anh' in VIEC and g.screenshot(path=f'{D}/thu_b/anh/{w}_{ph}_m.png')
                elif ph == 'noi1':
                    for i in range(3): q = g.evaluate("i=>STB.D.trai.cham[STB.Q.noi1[i].v]", i); r = g.locator('.st-b-canh').bounding_box(); s = r['width'] / 400; g.mouse.click(r['x'] + q[0] * s, r['y'] + q[1] * s); nut(g, 'Câu tiếp')
                    g.locator('[data-the="robot"]').click(); tran(g, f'noi1 {w} đặt'); g.evaluate('window.scrollTo(0,0)'); chup('b')
                else: g.locator('.st-b-giup .btn').nth(0).click(); chup('b')
            if 'anh' in VIEC:   # màn thi giữa chừng và hỏi khi còn câu trống
                g.evaluate("()=>{stD().thi={id:Date.now(),b:'doc',i:3,a:{},cu:{},tg:{nghe:0,doc:0},t:Date.now()};save()}"); di(g, 'st/thi'); nut(g, 'Bắt đầu'); tra(g, 'doc4', True, True); nut(g, 'Câu sau'); chup('thi1')
                for _ in range(3): nut(g, 'Câu sau')
                nut(g, 'Xong phần này'); chup('thi2'); g.screenshot(path=f'{D}/thu_b/anh/{w}_thi_m.png')
            b.close()
    if 'cau' in VIEC:
        b, g = moi(p); L = g.evaluate("()=>STB.loi.map(x=>({k:x.v==='b'?ST.key(x.t):vkey(x.v==='vi'?'vi':'en',x.t),lang:x.v==='vi'?'vi':'en',giong:x.v==='b'?'Puck':x.v==='vi'?'Thùy Dung':'Achernar',t:x.t}))"); b.close()
        co = set(json.load(open('/home/claude/nhatanh/vox/index.json'))['k']); M = {x['k']: x for x in L if x['k'] not in co}
        json.dump(list(M.values()), open(D + '/cau_moi_b.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0); from collections import Counter; print('câu cần đọc', len(L), '| chưa có tiếng', len(M), dict(Counter(x['giong'] for x in M.values())))
sv.shutdown(); print('ĐÚNG', ok, 'SAI', len(LOI)); sys.exit(1 if LOI else 0)
