"""Chạy với hàm đọc thật (không thay thế) và đối chiếu từ vựng với tu_starters.txt"""
import sys,re; sys.path.insert(0,'/home/claude/st/thu_b'); import may
from playwright.sync_api import sync_playwright
tu=set(re.findall(r"[a-z']+",open('/home/claude/st/tu_starters.txt',encoding='utf-8').read().lower())); s=may.mo()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']); g=b.new_page(viewport={'width':390,'height':844}); L=[]; g.on('pageerror',lambda e:L.append(str(e))); g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    g.goto('http://127.0.0.1:8872/thu_b/trang.html'); g.wait_for_timeout(500); g.evaluate("()=>{newProfile('Bingo')}")
    w=g.evaluate("[...new Set(STB.loi.filter(x=>x.v!='vi').map(x=>x.t).concat(STB.Q.bai4.flat().filter(x=>typeof x=='string'),STB.Q.doc3.map(q=>q.w),STB.Q.hop4,STB.Q.vd5.map(q=>q.q+' '+q.w),STB.Q.vd2.map(q=>q.t)).join(' ').toLowerCase().split(/[^a-z']+/))].filter(Boolean)")
    print('ngoài danh sách:',[x for x in w if not any(y in tu for y in (x,re.sub('s$','',x),re.sub('ing$','',x),re.sub('ing$','e',x)))])
    g.evaluate("location.hash='#/st/p/doc2'"); g.wait_for_timeout(900); g.locator('.st-b .btn').first.click()
    for i in range(5):
        g.locator('.st-b .st-loa').first.click(); g.wait_for_timeout(150); g.locator('[data-v="%s"]'%('yes' if g.evaluate("i=>STB.Q.doc2[i].dung",i) else 'no')).click(); g.wait_for_timeout(900); g.locator('.st-b-chan .btn').first.click()
    g.wait_for_timeout(500); print('kết quả', g.locator('.overlay p').first.inner_text(),'| lỗi',L); b.close()
s.shutdown()
