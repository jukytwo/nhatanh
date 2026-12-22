/* Hình phụ riêng cho vài trang truyện */
Object.assign(TA.A, {
  crayon: o => `<rect x="-6" y="-46" width="12" height="46" rx="2" fill="${o.c}"/><path d="M-6 -46L-2.5 -58L2.5 -58L6 -46Z" fill="${o.c}"/><rect x="-6" y="-38" width="12" height="26" fill="rgba(255,255,255,.35)"/>`,
  ruler: () => '<rect x="-9" y="-52" width="18" height="72" rx="2" fill="#8CC6FF"/><path d="M-9 -44h7M-9 -36h11M-9 -28h7M-9 -20h11M-9 -12h7M-9 -4h11" stroke="#27367A" stroke-width="1.8"/>',
  plus: o => o.eq ? '<path d="M-11 -20L11 -20M-11 -9L11 -9" stroke="#27367A" stroke-width="6" stroke-linecap="round"/>' : '<path d="M-11 -14L11 -14M0 -25L0 -3" stroke="#27367A" stroke-width="6" stroke-linecap="round"/>',
  splat: () => '<path d="M-22 0L-14 -4L-9 -13L-4 -4L0 -15L4 -4L9 -13L14 -4L22 0L6 3L0 8L-6 3Z" fill="#2D7FF9"/>',
  rainbow: () => ['#E5484D', '#FF8A1F', '#FFD34D', '#22A65E', '#2D7FF9', '#8B47EA'].map((c, i) => `<path d="M${-150 + i * 13} 0A${150 - i * 13} ${150 - i * 13} 0 0 1 ${150 - i * 13} 0" fill="none" stroke="${c}" stroke-width="13.6"/>`).join(''),
  tear: () => '<path d="M0 0Q7 10 0 14Q-7 10 0 0Z" fill="#6EC1FF"/>',
  splash: () => [[-44, 24], [-30, 4], [-14, -10], [4, -14], [20, -4], [32, 14], [40, 34], [-6, 10], [12, 20], [26, 40], [-22, 30]].map((p, i) => `<path class="tdrop" style="animation-delay:${i * .12}s" d="M${p[0]} ${p[1] - 12}q8 11 0 15q-8 -4 0 -15Z" fill="#4FA9F2"/>`).join(''),
  frame: o => `<rect x="-88" y="-104" width="176" height="76" rx="10" fill="rgba(255,255,255,.16)" stroke="#FFE9A8" stroke-width="2.5"/>` + [1, 2, 3, 4].map(i => `<path d="M${-88 + i * 35.2} -104V-28" stroke="#FFE9A8" stroke-width="1.8"/>`).join('') + '<path d="M-88 -66H88" stroke="#FFE9A8" stroke-width="1.8"/>' + [...Array(o.n)].map((_, i) => `<g transform="translate(${-70.4 + (i % 5) * 35.2} ${i < 5 ? -70 : -32}) scale(.84)">${TA.A.star({})}</g>`).join(''),
  hot: o => `<circle cx="0" cy="0" r="${o.r}" fill="rgba(255,194,51,.16)" stroke="#FFC233" stroke-width="3" stroke-dasharray="5 5" class="tring"/>`,
  mat: () => '<path d="M-112 0L-92 -88L92 -88L112 0Z" fill="#FF8FA8"/><path d="M-56 0L-46 -88L0 -88L0 0ZM56 0L46 -88L92 -88L112 0Z" fill="#FFD0DA"/>',
  line: () => '<path d="M-78 0Q0 12 84 -4" stroke="#7A4B22" stroke-width="3" fill="none"/>',
  tail: () => '<path d="M0 -6Q34 -8 26 -34Q22 -46 32 -52" fill="none" stroke="#F39A3B" stroke-width="10" stroke-linecap="round"/><path d="M29 -47Q28 -50 32 -52" fill="none" stroke="#FFE9CC" stroke-width="10" stroke-linecap="round"/>'
});
TR_ST.forEach(s => s.pages.forEach(p => p.it.forEach(x => { if (x.o && x.o.pic) x.o.pic = x.o.pic.replace('@bingo', () => TA.A.bingo({ wave: 1 })); })));
