# -*- coding: utf-8 -*-
"""Thử giọng thật (không giả Speech): tệp thu sẵn phát được thì chữ sáng lần lượt; tắt hẳn giọng máy thì vẫn đọc hết được trang."""
import threading, http.server, functools, os, json, glob
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); V = max(glob.glob('/home/claude/nhatanh/vox/*.m4a')[:400], key=os.path.getsize)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *x): pass
    def translate_path(s, p):
        p = p.split('?')[0]
        if p.startswith('/vox/'): q = '/home/claude/nhatanh' + p; return q if os.path.exists(q) else V
        return super().translate_path(p)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8117), functools.partial(H, directory=D + '/thu')); threading.Thread(target=srv.serve_forever, daemon=True).start(); err = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--mute-audio', '--autoplay-policy=no-user-gesture-required']); pg = b.new_page(viewport={'width': 390, 'height': 780}); pg.on('pageerror', lambda e: err.append(str(e)))
    pg.goto('http://127.0.0.1:8117/index.html'); pg.wait_for_timeout(900)
    for giong in (True, False):
        pg.evaluate("location.hash='#/tdv'"); pg.wait_for_timeout(200); pg.evaluate("location.hash='#/tdv/13'"); pg.wait_for_timeout(300); pg.click('[data-act="tdvnext"]')
        if giong: pg.evaluate("tdvCau(TDV.s.pages[0].t).forEach(c=>{VOX.has[vkey('vi',c)]=1})")
        else: pg.evaluate("Speech.ok=false;VOX.has={}")
        pg.wait_for_timeout(500); pg.click('#tdvtx .tdvw'); pg.wait_for_timeout(3500); pg.click('[data-act="tdvxong"]'); seen = []
        for _ in range(120):
            w = pg.evaluate("(document.querySelector('#tdvtx .tdvw.on')||{}).dataset?.w"); 
            if w is not None and (not seen or seen[-1] != w): seen.append(w)
            pg.wait_for_timeout(50)
        print('có giọng' if giong else 'không giọng', 'chữ sáng lần lượt:', seen, '| đi tiếp được:', bool(pg.query_selector('#tdvnav [data-act="tdvnext"]')))
    b.close()
srv.shutdown(); print('lỗi JS:', err or 'không')
