# Mục Truyện tranh tiếng Anh của Bingo (thêm ngày 22/12/2026)

Mục này được thêm thẳng vào index.html, chưa có trong bingo-lop1/app.html ở phiên "Cafe - Bingo". Trước khi dựng lại app Bingo, chạy:

    git pull
    python3 nguon_truyen/patch.py <đường dẫn tới bingo-lop1/app.html>

Bỏ qua bước này thì lần dựng sau sẽ làm mất 12 truyện. Lệnh chạy lại nhiều lần vẫn an toàn.

- stories.js: nội dung 12 truyện. art.js, art2.js: hình vẽ. engine.js: trình đọc. t.css: kiểu dáng.
- cau_cho_giong.json: các câu chưa có giọng thu sẵn (k là tên tệp trong vox/, không kèm đuôi .m4a). Câu en đọc bằng Achernar khoá miễn phí, câu vi đọc bằng Thùy Dung. Thu xong thì thêm k vào vox/index.json.
