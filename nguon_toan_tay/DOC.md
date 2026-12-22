# Toán bằng tay (Bingo, lớp 1)

Bé kéo, gom, xếp đồ vật để tự thấy phép toán. Đủ 41 bài Toán của app, mỗi bài 3 vòng khó dần và một câu hỏi nhỏ ở cuối (vì sao, hoặc đoán tiếp).

## Gắn vào app
    python3 gan.py <index.html hoặc app.html> [tệp ra]
Gắn SAU khi trang đã có khối TRUYEN (module dùng lại hình vẽ `TA`). Chỉ chèn hai khối giữa dấu mốc BANGTAY-CSS và BANGTAY-JS, chạy lại nhiều lần vẫn cùng kết quả, không sửa dòng nào của app: các hàm renderHome, renderList, lessonToan, startPlay được bọc lại lúc chạy. Dựng lại app.html từ đầu thì chạy lại patch.py của truyện rồi tới gan.py.

Lối vào: thẻ "Toán bằng tay" ở trang chủ và trang Toán (địa chỉ `#/bangtay`), nút "Làm bằng tay" trong từng bài (`#/p/toan/<bài>/bt`). Sao lưu bằng finishSession của app với kiểu chơi `bt`.

## Tệp
- cau.js: mọi câu đọc thành tiếng (BTT, BTW, BTD) và gợi ý cho bố mẹ (BTN).
- loi.js: hình vẽ, sân kéo thả (btStage), trình chạy bài (runBT).
- viec1.js, viec2.js: 25 kiểu chơi trong BTX, mỗi kiểu có gen (sinh số liệu), start (dựng sân), why (câu hỏi cuối).
- gan_bai.js: bảng BTL ghi bài nào chơi kiểu nào, trang danh sách, lối vào.
- bt.css, gan.py.
- cau_cho_giong.json: câu chưa có giọng, cùng định dạng của truyện. cau_thu.py tạo lại tệp này. Thu xong thì thêm k vào vox/index.json.

Tính điểm: mỗi vòng 2 điểm, sai trên 2 lần thì 1 điểm; tổng 8 điểm. Làm xong luôn được ít nhất 1 sao, sai không bị trừ.

## Thử (cổng 8111)
- `./chay.sh` gắn vào thu/index.html rồi tự chơi cả 41 bài. Thêm `--tap` (chạm chọn rồi chạm chỗ đặt), `--sai` (thả trượt trước mỗi vòng), `--w 360 --h 640`, `--anh` (chụp hình), `--bai t1-10,t1-11`.
- `python3 kiem.py` sinh 400 đề cho mỗi vòng để kiểm phạm vi số, đáp án duy nhất; thả sai mọi món vào mọi chỗ để kiểm vật tự về và có câu gợi ý.
