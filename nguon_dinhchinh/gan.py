# -*- coding: utf-8 -*-
"""Đính chính kiến thức cho app Bingo: python gan.py <index.html> [tệp ra]. Gắn SAU CÙNG, chạy lại nhiều lần vẫn cùng kết quả.
Sửa thẳng vài đoạn chữ, đoạn mã lõi theo */sua.json (mục "ap": false thì không áp) và thêm lựa chọn thứ ba cho 44 câu quiz hai lựa chọn (anh/lua_chon3.json)."""
import re, sys, os, json
D = os.path.dirname(os.path.abspath(__file__)); f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f
s = open(f, encoding='utf-8', newline='').read(); s = re.sub(r'/\*DINHCHINH-JS\*/.*?/\*DINHCHINH-JS-HET\*/\n', '', s, flags=re.S); n = 0
for m in ('anh', 'tv_toan'):
    for x in json.load(open(os.path.join(D, m, 'sua.json'), encoding='utf-8')):
        if x.get('ap') is False: continue
        if x['moi'] in s and (x['cu'] not in s or x['cu'] in x['moi']): continue      # đã sửa rồi
        assert s.count(x['cu']) == x['so_cho'], ('không khớp', x['cu'][:80], s.count(x['cu'])); s = s.replace(x['cu'], x['moi']); n += 1
L = [[x['mon'], x['bai'], x['cau'], x['them']] for x in json.load(open(os.path.join(D, 'anh', 'lua_chon3.json'), encoding='utf-8'))]
js = '/*DINHCHINH-JS*/\n/* Thêm lựa chọn thứ ba cho các câu quiz chỉ có hai lựa chọn */\n' + json.dumps(L, ensure_ascii=False, separators=(',', ':')) + '.forEach(([m, b, c, o]) => { const u = CAMS[m].units.find(x => x.id === b), q = u && u.quiz[c]; if (q && q.o.length === 2 && !q.o.some(x => x.en === o.en)) q.o.push(o); });\n/*DINHCHINH-JS-HET*/\n'
m = '/* ===================== Khởi động ====================='; assert s.count(m) == 1; i = s.index(m); s = s[:i] + js + s[i:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn DINHCHINH', len(s), '| đoạn sửa', n, '| lựa chọn thêm', len(L))
