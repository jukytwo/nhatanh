# nguon_va: bản vá an toàn (23/12/2026)

Chạy SAU các phần nguon_truyen, nguon_toan_tay, nguon_tu_doc, nguon_ghep_am, mỗi lần dựng lại trang:

    python nguon_va/gan.py index.html

Chèn hai khối `/*VA-CSS*/` và `/*VA-JS*/`, không sửa dòng nào của app, chạy lại nhiều lần vẫn cùng kết quả.

- va_core.js: tiếng đọc khi bé chạm nhanh hoặc tệp hỏng; đồng bộ đọc, gộp rồi mới ghi; nghe chọn English; hình vật dạng khối; vài câu chữ.
- va_ghep.js: trò Ghép tiếng chỉ đưa ra các ô ghép đúng chính tả, phù hợp trẻ em, không trùng âm. va_chan.js: danh sách chặn dạng mã băm.
- va.css: màu ô lựa chọn, dấu đúng và sai.
