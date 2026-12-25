# nguon_goiy: gợi ý bằng hình ngay lần sai đầu, màn chơi gọn (25/12/2026, CHƯA ĐĂNG)

Gắn: `python nguon_goiy/gan.py index.html`, sau nguon_tru0 và nguon_st. Chạy lại nhiều lần vẫn cùng kết quả, không sửa dòng lõi.

- goiy.js bọc `runQuiz` và `ACT.ans`. Câu Toán, Maths chưa có `q.help` thì dựng hình theo khóa câu: khung mười ô đếm được, bó que, bảng chục và đơn vị, dãy số có bước nhảy. Lõi đổ q.help vào khung hình; `ACT.ans` đưa dòng nhắc xuống chỗ báo đúng sai, và trả lại y nguyên hình cũ nếu câu không có hình gợi ý (giữ số bé đã chạm đếm).
- Câu đếm giữ nguyên hình để bé tự chạm đếm. Câu nghe và các môn không phải Toán chỉ in "Bé bấm Nghe lại...", không in lời gợi ý vì lời đó chứa sẵn đáp án.
- Khung hình vốn trống thì hình gợi ý nằm trong #storyslot, để bố cục hai cột ở màn ngang không đổi chỗ các đáp án.
- Ba lời gợi ý cũ chưa khớp câu hỏi đã đổi: cây thấp hơn, dấu hỏi ở đầu dãy, cộng với 0. Phần chữ mới chưa có tiếng thu, app đọc bằng giọng máy.
- goiy.css: đang làm câu hỏi thì ẩn dải logo, tên, ảnh và chữ mờ; nút to hơn, nằm gần tay. Nhận màn câu hỏi bằng `:has(#storyslot)`; máy không hỗ trợ thì giữ giao diện cũ.
- Đã qua một lượt soát độc lập 25/12, sửa 3 lỗi nặng và các lỗi vừa. Chưa thử iPhone, iPad thật, chưa nghe giọng thật.
- Thử: `python thu.py <trang> [0,1,2,3,4]` (mọi dạng câu, năm cỡ màn, đáp án không nhảy chỗ); `python thu2.py <trang>` (hình khớp phép tính, chạm đếm tiếp sau khi sai, ô sáng đúng đáp án).
