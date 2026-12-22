# -*- coding: utf-8 -*-
"""Liệt kê câu cần thu giọng (chưa có trong vox/index.json) ra cau_cho_giong.json. Chạy: python3 cau_thu.py"""
import json, re, subprocess, os
D = os.path.dirname(os.path.abspath(__file__)); V = '/home/claude/nhatanh/vox/index.json'
T, W, N = json.loads(subprocess.check_output(['node', '-e', open(D + '/cau.js', encoding='utf-8').read() + ';console.log(JSON.stringify([Object.values(BTT),Object.values(BTW),BTD]))']))
def fnv(b, h):
    for c in b: h ^= c; h = (h * 16777619) & 0xffffffff
    return '%08x' % h
def key(l, t):
    b = (l + '|' + ' '.join(t.split())).encode(); return fnv(b, 0x811c9dc5) + fnv(b, 0x9747b28c)
has = set(json.load(open(V))['k']); ch = lambda t: [c.strip() for c in re.findall(r'.*?[.!?…]+(?=\s|$)|.+$', t, re.S) if c.strip()]
L = []
for t in T + W + N + [str(i) + '.' for i in range(0, 11)] + ['Đúng rồi!']:
    for c in ch(t):
        if c not in L: L.append(c)
m = [t for t in L if key('vi', t) not in has]
json.dump([{'k': key('vi', t), 'lang': 'vi', 't': t} for t in m], open(D + '/cau_cho_giong.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('tổng', len(L), 'câu khác nhau; cần thu', len(m), 'câu,', sum(map(len, m)), 'chữ')
f = D + '/thu/da_noi.json'
if os.path.exists(f):   # câu đã thực sự được đọc trong lượt thử gần nhất mà không nằm trong danh sách
    S = set(L) | {str(i) for i in range(101)}; x = {c for s in json.load(open(f)) if s.startswith('vi|') for c in ch(s[3:]) if c not in S and key('vi', c) not in has}
    print('đọc trong lúc chơi mà thiếu giọng, chưa có trong danh sách:', sorted(x)[:20])
