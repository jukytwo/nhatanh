# nguon_hn: Đường đi hôm nay (HN) và Cầu nối làm bằng tay (CN), Đợt B, 23/12/2026, Guest

Gắn: `python gan.py <index.html>`, SAU nguon_va, nguon_kn, nguon_ot. Chạy lại nhiều lần vẫn cùng kết quả, không sửa dòng lõi.

- hn.js: trang chủ mới ba chặng Toán, Tiếng Việt, English. Đường đi chọn một lần mỗi ngày, giữ ở `p.hn = {d, b:[{n,k,to,sub}]}`. Chặng xong khi p.log hôm nay có dòng cùng nhóm từ 1 sao, hoặc đã làm hai lần. Trang chủ cũ nằm ở `#/tatca` (bỏ thẻ học sinh, ba nhiệm vụ, lời vẹt). `missions`, `dayParty` gán lại để cột trái trên laptop khớp.
- Lịch theo thứ: HN_TOAN, HN_EN (chủ nhật là 0). 'kn' chỉ dùng khi có hàm `knStart`, 'ot' khi có `otCan`; **đổi tên hàm kiểm trong hnChonToan, hnChonEn cho khớp module thật**.
- cn.js: luyện Toán, Maths dưới 60% thì màn kết quả có nút Làm bằng tay, và `p.cn = {id, d}` hẹn bài đó vào chặng Toán hôm sau; làm xong thì `xong: 1`. 9 bài Maths (tiền, phân số, dữ liệu…) không có bài bằng tay tương ứng thì không mời.
- Thử: `python thu.py <url>` (7 ngày, ba cỡ, đủ ba chặng; cầu nối mọi bài).
