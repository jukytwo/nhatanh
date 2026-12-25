# nguon_lamthat: P.E. và Wellbeing, thêm câu và phần Làm thật (25/12/2026)

Gắn: `python nguon_lamthat/gan.py <index.html> [tệp ra]`, sau `nguon_goiy`. Chạy lại nhiều lần ra cùng một tệp; gỡ hai khối `LAMTHAT-JS`, `LAMTHAT-CSS` là về như cũ.

| Tệp | Việc |
|---|---|
| `lamthat_dl.js` | dữ liệu `LT`: `sua` (lựa chọn thứ ba hoặc câu viết lại), `them` (ba câu mới mỗi bài), `vt` (chỗ của đáp án đúng), `lam` (việc làm thật) |
| `lamthat.js`, `lamthat.css` | ghép dữ liệu vào `CAMS.pe`, `CAMS.well`; màn chơi `runThat`; nút trong bài |
| `thu.py` | bộ thử; `BINGO_ANH=<thư mục>` thì chụp, `BINGO_CAU=1` thì ghi lại `cau_moi.json` |
| `cau_moi.json` | câu mới app sẽ đọc mà `vox/` chưa có tiếng |

## Làm thật
- Tuyến `#/p/pe/<bài>/that` và `#/p/well/<bài>/that`, mã chế độ `that`. Mỗi bài ba việc.
- Nút "Bé làm được rồi" chỉ mở khi app đọc xong lời dặn và qua ít nhất 4 giây. Ô đếm là để bố mẹ đếm cùng bé, không bắt buộc. Việc có `chan: 1` thì đếm hết chân thứ nhất rồi đếm lại từ 1 cho chân thứ hai.
- Sao tính bằng `finishSession(cfg, số việc làm được, số việc)`: 3/3 là ba sao, 2/3 là một sao, ít hơn thì chưa có sao.
- Không đưa vào "Tối nay 5 phút" (`BM_BO`) vì không phải câu đúng sai.
- Không có phép tính khoá cho bố mẹ ở nút xác nhận.

## Xưng hô
Giữ theo dữ liệu cũ của từng bài: P.E. bài 1 tới 5 và Wellbeing bài 5 gọi "bé", các bài còn lại gọi "em"; "mình" dùng cho điều ai cũng làm. Câu bé tự nói với người lớn xưng "con". Dòng dặn bố mẹ và nút chung luôn gọi "bé".

## Thử
`python thu.py <trang đã gắn> <trang trước khi gắn>`. Tiếng và thời gian được giả cho nhanh.
