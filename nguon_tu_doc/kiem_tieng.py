# -*- coding: utf-8 -*-
"""Soát từng tiếng trong 20 truyện: âm đầu, vần, thanh phải đã học tới bài đi kèm. python3 kiem_tieng.py [-v]
Tách tiếng viết độc lập với bản JS trong trang rồi đối chiếu hai bên. Dữ liệu trình tự: cafe_18_12/bingo-lop1/data/tv1.json."""
import json, re, subprocess, sys, unicodedata as U, os
D = os.path.dirname(os.path.abspath(__file__)); TV = json.load(open('/home/claude/cafe_18_12/bingo-lop1/data/tv1.json'))['units']
INI = ['ngh', 'ng', 'gh', 'gi', 'kh', 'ph', 'th', 'tr', 'ch', 'nh', 'qu', 'b', 'c', 'd', 'đ', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'x']
DAU = {'\u0300': 'huyền', '\u0301': 'sắc', '\u0309': 'hỏi', '\u0303': 'ngã', '\u0323': 'nặng'}
NGAM = ['a', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u', 'ư', 'y', 'ia', 'ua', 'ưa']
VAN = set(NGAM) | {a for u in TV if u['loai'] == 'van' for a in u['am']}
def tach(w):
    """trả về (âm đầu, vần, thanh) theo chữ viết; gi, qu là âm đầu"""
    n = U.normalize('NFD', w.lower()); th = [DAU[c] for c in n if c in DAU]; assert len(th) < 2, w
    s = U.normalize('NFC', ''.join(c for c in n if c not in DAU)); th = th[0] if th else 'ngang'
    if s == 'gi': return 'gi', 'i', th
    if s.startswith('gi') and s[2:] in VAN: return 'gi', s[2:], th
    if s.startswith('gi') and s[1:] in VAN: return 'gi', s[1:], th   # giếng: gi + iêng
    for i in INI:
        if i != 'gi' and s.startswith(i) and s[len(i):] in VAN: return i, s[len(i):], th
    if s in VAN: return '', s, th
    raise ValueError('không tách được: ' + w)
def luat(w, i, v, t):
    f = U.normalize('NFD', v)[0]; ie = f in 'ie'; e = []
    if i in ('k', 'gh', 'ngh') and not (ie or v == 'y'): e.append(i + ' phải đứng trước i, e, ê')
    if i in ('c', 'g', 'ng') and ie: e.append(i + ' không đứng trước i, e, ê')
    if re.search(r'(c|ch|t|p)$', v) and t not in ('sắc', 'nặng'): e.append('vần tắc chỉ đi với sắc, nặng')
    if v[0] == 'y' and i and v != 'y': e.append('yê chỉ đứng đầu tiếng')
    if v.startswith('iê') and not i: e.append('đầu tiếng phải viết yê')
    return e
def hoc(uid):
    """âm đầu, vần, thanh đã học tới hết bài uid"""
    A, V, T = {''}, set(), {'ngang'}
    for u in TV:
        if u['loai'] in ('am', 'van'):
            for a in u['am']:
                if u['loai'] == 'van' or a in NGAM: V.add(a)
                else: A.add(a)
        if u.get('dau'): T.add(u['dau'])
        if u['id'] == uid: return A, V, T
    raise KeyError(uid)
def tieng(t): return re.findall(r"[^\W\d_]+", U.normalize('NFC', t))
if __name__ == '__main__':
    js = open(D + '/truyen_tv.js', encoding='utf-8').read(); lib = D + '/tach.js'
    ST = json.loads(subprocess.check_output(['node', '-e', js + ';console.log(JSON.stringify(TDV_ST))']))
    loi, tong, bang, ten = [], 0, {}, {u['id']: u for u in TV}; W = set()
    for k, s in enumerate(ST):
        A, V, T = hoc(s['u']); n = []; vm = set(); am = set()
        for j, t in enumerate([s['t']] + [p['t'] for p in s['pages']]):
            ws = tieng(t); tong += len(ws)
            if j: n.append(len(ws))
            for w in ws:
                try: i, v, th = tach(w)
                except Exception as e: loi.append(f"{s['t']} tr{j}: {e}"); continue
                W.add(w.lower()); bang[w.lower()] = [i, v, th]; vm.add(v); am.add(i)
                x = [f'âm {i}'] * (i not in A) + [f'vần {v}'] * (v not in V) + [f'thanh {th}'] * (th not in T) + luat(w, i, v, th)
                if x: loi.append(f"{s['t']} tr{j}: “{w}” chưa học {', '.join(x)}")
        lab = [o[1] for q in s['q'] for o in q['o']]; chua = []
        for w in tieng(' '.join(lab)):
            try:
                i, v, th = tach(w); W.add(w.lower()); bang[w.lower()] = [i, v, th]
                if i not in A or v not in V or th not in T or luat(w, i, v, th): chua.append(w)
            except Exception: chua.append(w)
        pv = ten[s['u']]['am'] if ten[s['u']]['loai'] == 'ke-chuyen' else []
        print(f"{k+1:2} {s['u']} T{ten[s['u']]['tuan']:<2} {s['t']:<20} tiếng/trang {n}  vần đang ôn có dùng {len(set(pv)&(vm|am))}/{len(pv)}" + (f"  (nhãn chưa học: {chua})" if chua else ''))
        if chua: loi.append(s['t'] + ' nhãn: ' + ' '.join(chua))
    if os.path.exists(lib):
        r = json.loads(subprocess.check_output(['node', '-e', open(lib, encoding='utf-8').read() + ';const W=' + json.dumps(sorted(W)) + ';console.log(JSON.stringify(Object.fromEntries(W.map(w=>[w,tdvTach(w)]))))']))
        ls = [w for w in W if r[w][:3] != bang[w]]; print('đối chiếu bản JS:', len(W), 'tiếng khác nhau, lệch', len(ls), [(w, r[w], bang[w]) for w in ls][:5]); loi += ls
    print('tổng', tong, 'tiếng;', 'LỖI %d' % len(loi) if loi else 'không có tiếng nào ngoài phần đã học'); print('\n'.join(loi)); sys.exit(bool(loi))
