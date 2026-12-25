# nguon_st2: Luyện thi Starters, đề số 2

Đề tự soạn theo cấu trúc công khai của Pre A1 Starters, cùng số câu và cách chấm với đề 1: Nghe 4 phần (20 câu), Đọc và viết 5 phần (25 câu), Nói 4 phần (6, 5, 8, 5 câu). Đọc `../nguon_st/DOC.md` trước.

## Gắn vào app
`python gan.py <index.html> [tệp ra]`, sau `nguon_st`. Chèn hai khối `/*ST2-CSS*/`, `/*ST2-JS*/` trước mốc "Khởi động", không sửa dòng nào của app. Chạy lại nhiều lần ra cùng một tệp, gỡ hai khối ra thì còn đúng app cũ. Gắn lại `nguon_st` thì phải gắn lại gói này ngay sau đó.

## Tệp
| Tệp | Việc |
|---|---|
| `st2_khung.js` | tuyến `#/st2`, chỗ chọn Đề 1 hay Đề 2 ở màn đầu, luyện, thi thử, kết quả, lưu và gộp, báo cáo tuần |
| `st2_tranh.js` | tranh mới và dữ liệu tranh `ST2.D` (màu, số lượng, chỗ đứng); lời thoại và đáp án đọc từ đây |
| `st2_nghe.js`, `st2_doc.js`, `st2_noi.js` | câu hỏi, lời nghe, cách bày từng phần |
| `st2.css` | chỗ chọn đề; phần còn lại dùng kiểu dáng của `nguon_st` |
| `cau_moi.json` | câu tiếng Anh chưa có tệp tiếng: `{k, t, lang, giong}`. Achernar: `vkey('en', câu)`; Puck: `ST.key(câu)` |
| `thu.py` | bộ thử |

## Dùng chung với đề 1
- Máy chạy bài nghe nằm kín trong `st_nghe.js`. `st2_nghe.js` biến các trường của `ST.NG.nghe1` thành trường đọc động: màn đang mở có `ST.C.de === 2` thì trả bộ câu đề 2, còn lại trả đúng giá trị cũ. Đổi tên trường trong bộ câu của `st_nghe.js` thì sửa danh sách tên ở đầu `st2_nghe.js`.
- Đọc viết chạy bằng `STB.chay`. Nói thì viết lại vì máy của đề 1 không mở ra ngoài: sửa lỗi ở `st_noi.js` thì sửa cả `st2_noi.js`.
- Mã phần thi giống đề 1 (`nghe1`, `doc3`...) để dùng chung biểu tượng và kiểu dáng.

## Dữ liệu
Tiến độ đề 2 ở `p.st2`, cùng khuôn với `p.st` của đề 1; gói này không ghi vào `p.st`. Gộp hai máy bằng `stGop`. Nhật ký `{ id: 'st2-nghe1', s: 'st2' }`, thi thử `st2-thi-nghe`, `st2-thi-doc`.

## Thử
`python thu.py tat [thư mục web]`, hoặc từng phần cách nhau dấu phẩy: `gan, kiem, gop, cu, luyen, thi, dodang, de1, cau, anh`. Biến môi trường `CO=390,820` để chỉ chạy vài cỡ màn, `IDS=nghe1,doc5` để chỉ luyện vài phần. `cu` thử giữ tiến độ đề 1 khi lên bản mới, `de1` chạy lại đề 1 trong bản đã gắn, `cau` sinh lại `cau_moi.json`, `anh` chụp mọi màn.
