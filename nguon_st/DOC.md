# nguon_st: Luyện thi Starters (đề số 1)

Phần gắn thêm cho app Bingo, tuyến `#/st`. Đề tự soạn theo cấu trúc công khai của Pre A1 Starters, không phải đề của Cambridge. Chèn hai khối có dấu mốc `/*ST-CSS*/` và `/*ST-JS*/`, không sửa dòng nào của app.

## Gắn vào app
`python gan.py <index.html> [tệp ra]`. Gắn sau `nguon_tru0` (và mọi phần trước nó). Chạy lại nhiều lần ra cùng một tệp; gỡ hai khối ra thì còn đúng app cũ. Phần nào gắn lại sau này mà chèn trước mốc "Khởi động" thì gắn lại phần này ngay sau đó.

## Tệp
| Tệp | Việc |
|---|---|
| `st_khung.js` | khung: màn đầu, luyện, thi thử, kết quả, khiên, giọng đọc, lưu và gộp, thẻ vào, báo cáo tuần. Hợp đồng `ST.phan`, `c.*` ghi ở đầu tệp |
| `st_tranh_nghe.js` | màu, vật dùng chung `ST.H`, người `ST.nguoi`, tranh Nghe 1 tới 4 kèm dữ liệu `ST.N1` tới `ST.N4` |
| `st_nghe.js` | bốn bài nghe; lời thoại ghép từ dữ liệu tranh nên màu, chỗ, số không ghi hai nơi |
| `st_tranh_doc.js`, `st_doc.js`, `st_noi.js`, `st_b.css` | Đọc viết 1 tới 5, Nói 1 tới 4 (người B) |
| `st.css` | kiểu dáng của khung và phần Nghe |
| `thu.py`, `thu_b_dieu.py` | bộ thử gộp và cách chơi tự động phần Đọc viết, Nói |
| `tu_starters.txt` | từ dùng để soát lời thoại phần Nghe |
| `cau_moi_a.json`, `cau_moi_b.json` | câu cần thu tiếng |

## Giọng
- `k` (người dẫn), `a` (người lớn): Achernar, mã `vkey('en', câu)`. `vi`: Thùy Dung, mã `vkey('vi', câu)`. `b` (bé): Puck, mã `ST.key(câu)`, là hai nửa fnv trên chuỗi `enb|câu`.
- Mỗi câu một tệp, câu tách như `Speech.say`. Câu đánh vần dạng `L, E, M, O, N.` phải nghe rõ từng chữ.
- Chưa có tệp thì đọc giọng máy: bé dùng giọng en-GB khác, không có thì đọc cao hơn.

## Dữ liệu trong hồ sơ bé
`p.st = { l: { phần: { c: cao nhất, g: lần gần nhất, k: số lượt, t } }, cao: { nghe, doc }, gan: bài thi gần nhất { id, t, a, tg }, thi: bài đang dở { id, b, i, a, cu, tg, t }, bo: lượt đã bỏ }`
- `a[phần][câu] = [đúng 1/0, bé trả lời, đáp án, giải thích]`.
- Gộp hai máy (`stGop`, móc vào `vaGopBe`): điểm cao lấy số lớn, còn lại lấy bản mới; bài đã nộp hay đã bỏ không sống lại; xoá tiến độ thì mất luôn.
- Nhật ký: `{ id: 'st-nghe1', s: 'st', m: 'st-luyen' }`, thi thử là `st-thi-nghe`, `st-thi-doc` với `m: 'st-thi'`. Không tính vào ba chặng Hôm nay.
- Khiên ước lượng (`ST.khien`): từ 90% là 5, 75% là 4, 55% là 3, 35% là 2, còn lại 1. Đây là mức app tự đặt.

## Thử
`python thu.py tat`, hoặc từng phần cách nhau dấu phẩy: `gan, kiem, gop, cu, tieng, luyen, thi, dodang, cau, anh`. `gan` chép lại app từ `/home/claude/nhatanh/index.html` vào `web/` rồi gắn. Máy chủ cổng 8871, tự tắt. Mọi địa chỉ ngoài 127.0.0.1 bị chặn. Trừ phần `tieng`, tiếng được giả cho nhanh. Phần `cau` sinh lại `cau_moi_a.json`.
