# -*- coding: utf-8 -*-
"""Lập cau_cho_giong.json: các câu, tiếng chưa có trong vox/index.json. python3 cau.py [-dv: in cách đánh vần để soát]"""
import json, subprocess, sys, os, collections
D = os.path.dirname(os.path.abspath(__file__)); r = json.loads(subprocess.check_output(['node', D + '/cau.js']))
def fnv(b, h):
    for c in b: h ^= c; h = (h * 16777619) & 0xffffffff
    return '%08x' % h
def key(l, t): b = (l + '|' + ' '.join(t.split())).encode(); return fnv(b, 0x811c9dc5) + fnv(b, 0x9747b28c)
has = set(json.load(open('/home/claude/nhatanh/vox/index.json'))['k']); m = [(t, g) for t, g in r['L'] if key('vi', t) not in has]
json.dump([{'k': key('vi', t), 'lang': 'vi', 't': t} for t, g in m], open(D + '/cau_cho_giong.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('tổng', len(r['L']), 'thiếu', len(m), dict(collections.Counter(g for t, g in m)))
if '-dv' in sys.argv: print('\n'.join(r['dv']))
