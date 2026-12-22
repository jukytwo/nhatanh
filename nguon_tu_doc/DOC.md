# Bé tự đọc: 20 truyện Tiếng Việt cho Bingo

## Gắn
    python3 gan.py <index.html hoặc app.html> [tệp ra]
Chèn hai khối có mốc TUDOC-CSS, TUDOC-JS, bọc renderHome, back, renderList, lessonTV; không sửa dòng nào khác. Cần có khối TRUYEN trước (dùng hình TA). Khối BANGTAY, GHEPAM gắn trước hay sau đều ra cùng trang. Chạy lại thì thay khối cũ.
Đường dẫn: #/tdv là kệ truyện, #/tdv/0 đến #/tdv/19 là từng truyện.

## Tệp
- truyen_tv.js: lời, cảnh, câu hỏi, thứ tự tranh, câu gợi kể, gợi ý bố mẹ. Mỗi truyện gắn với một bài (u).
- art_tv.js: hình thêm (v_...) và bối cảnh thêm. tach.js: tách tiếng, đánh vần. tdv_core.js: màn hình và cách chơi (TDV_LOI là lời dẫn). tdv.css.
- cau.js, cau.py: lập cau_cho_giong.json (câu, tiếng chưa có trong vox/index.json). `python3 cau.py -dv` in cách đánh vần từng tiếng. Sửa lời truyện thì chạy lại.

## Trình tự âm vần (theo tv1.json trong app)
a; b, huyền; c, sắc; e ê; o, hỏi; ô, nặng; d đ; ơ, ngã; i k; h l; u ư; ch kh; m n; g gi; gh nh; ng ngh; r s; t tr; th ia; ua ưa; ph qu; v x; y; rồi các vần từ bài 31 (an ăn ân) tới bài 79 (uyên uyêt).
Dữ liệu của app không có danh sách từ đọc nguyên khối chưa học âm vần, nên truyện không dùng ngoại lệ nào.
Truyện đi với các bài 5, 7, 10, 12, 15, 17, 20, 23, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80.

## Thử
- python3 kiem_tieng.py: soát từng tiếng (âm đầu, vần, thanh, luật c/k, g/gh, ng/ngh, vần tắc), đối chiếu với bản JS.
- node to_tranh.js 1 5 ra.png: in tờ tranh, không cần Chrome.
- /home/claude/thu3.sh 480 python3 thu.py --w 390 --truyen 1-10 [--anh] [--noi]: tự chơi. thu/index.html phải được dựng trước: python3 gan.py /home/claude/nhatanh/index.html thu/index.html
- thu_giong.py: chữ sáng theo tệp giọng thật, và trang vẫn chạy khi không có giọng nào.

## Lưu
Sao ở p.done[<mã bài>].b.tdv như các trò khác. p.tdv: all (bố mẹ mở hết), do (trang đang dở), n (số lần đọc), w (tiếng bé hay chạm, hiện trong Gợi ý cho bố mẹ).
