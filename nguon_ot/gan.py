# -*- coding: utf-8 -*-
"""Gắn "Ôn từ tiếng Anh", "Tối nay 5 phút", "Sao lưu" vào app Bingo. Chạy: python gan.py <index.html> [tệp ra]
Chèn hai khối có dấu mốc OT (CSS và JS), không sửa dòng nào của app. Chạy lại nhiều lần vẫn cùng kết quả. Gắn SAU nguon_va (và nguon_kn nếu có)."""
import re, sys, os
D = os.path.dirname(os.path.abspath(__file__)); rd = lambda f: open(os.path.join(D, f), encoding='utf-8', newline='').read().replace('\r\n', '\n').rstrip('\n') + '\n'
f = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f; s = open(f, encoding='utf-8', newline='').read()
s = re.sub(r'/\*OT-CSS\*/.*?/\*OT-CSS-HET\*/\n', '', s, flags=re.S); s = re.sub(r'/\*OT-JS\*/.*?/\*OT-JS-HET\*/\n', '', s, flags=re.S)
assert '/*VA-JS-HET*/' in s, 'phải gắn nguon_va trước (cần vaGop)'
js = '/*OT-JS*/\n' + ''.join(rd(x) for x in ['ot_loi.js', 'ot_man.js', 'bm_toinay.js', 'bm_saoluu.js']) + '/*OT-JS-HET*/\n'
css = '/*OT-CSS*/\n' + rd('ot.css') + '/*OT-CSS-HET*/\n'
moc = '/* ===================== Khởi động ====================='; assert s.count(moc) == 1, 'không thấy mốc Khởi động'
i = s.index(moc)
s = s[:i] + js + s[i:]
j = max(s.rfind('/*VA-CSS-HET*/\n') + len('/*VA-CSS-HET*/\n'), s.rfind('/*KN-CSS-HET*/\n') + len('/*KN-CSS-HET*/\n') if '/*KN-CSS-HET*/\n' in s else 0)
s = s[:j] + css + s[j:]
open(out, 'w', encoding='utf-8', newline='').write(s); print('đã gắn OT', len(s))
