# nguon_kn: Nhìn nhanh, bù mục tiêu Maths, hình to trên máy tính bảng (23/12/2026, Guest)

Gắn: `python gan.py <index.html> [tệp ra]`, sau khối VA, chạy lại nhiều lần vẫn cùng kết quả. Chèn hai khối `/*KN-CSS*/`, `/*KN-JS*/`, không sửa dòng nào của app.

- kn_hinh.js: các hàm vẽ SVG (xúc xắc, khung 5, khung 10, dãy mẫu, tên lửa, lưới rô-bốt, dụng cụ đo, nhiệt kế, ca đong, cân, cốc, Venn, Carroll, hàng con vật).
- kn_gen.js: bộ sinh `G.knnhin, knmau, knxoay, knduong, kndo, kncoc, knloai, knthutu`; bảng `KN_BAI` nói bài nào dùng bộ nào và giữ lại dạng cũ nào. Bọc `lessonGens`, `ACT.ans`. Có sửa một lỗi sẵn của app: ở câu vị trí (lay `scene`) gợi ý sau hai lần sai sáng nhầm con vật (`knDungGoiY`).
- kn_nhin.js: màn `#/nhinnhanh` (tiếng Việt) và `#/nhinnhanh/maths` (tiếng Anh). Bảy bậc ở `KN_BAC`; luật lên xuống ở `knGhi`; lưu ở `p.kn = {b, cao, g, s}`. Kết thúc qua `finishSession`, dòng log `{id:'nhinnhanh', s:'toan'|'maths', m:'kn'}`. Thẻ vào ở trang Toán, bài m1-01b; một mục nhỏ ở báo cáo tuần của Góc bố mẹ.
- kn.css: phần cuối là hình và ô chọn to cho câu Toán, Maths từ 700 px trở lên.
- cau_moi.json: câu chưa có tiếng thu, sinh từ trang thật bằng `thu.py <url> cau`. Đổi chữ trong bộ sinh thì chạy lại.

Câu hỏi có hình bị che dùng `q.play` sẵn có của runQuiz: đọc xong đề thì hiện 2 giây rồi che; bấm Nghe lại thì xem lại được.

Thử (máy chủ tĩnh ở thư mục web, cổng 8861): `python thu.py http://localhost:8861/index.html sinh | choi | nhin | bang | cau | anh <thư mục> <mục>`. `sinh` tính lại đáp án từ hình vẽ, không dùng biến của bộ sinh. `choi` chạy đồng hồ nhanh gấp 30 và thay Speech bằng bản giả.
