/* Bớt 0: gợi ý cũ bảo bé "gạch đi 0 hình" hoặc "đếm lùi" 0 bước, nghe vô lý. Đổi sang câu nói đúng ý bớt 0. */
(() => {
  const cu = G.tru;
  G.tru = (p, c) => {
    const q = cu(p, c);
    if (/^t\d+-0$/.test(q.key)) q.hint = T('Bớt đi 0 nghĩa là không bớt gì cả. Số vẫn giữ nguyên như lúc đầu.', 'Take away 0 means take nothing away. The number stays the same.');
    return q;
  };
})();
