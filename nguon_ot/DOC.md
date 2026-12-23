# nguon_ot: Ôn từ tiếng Anh, Tối nay 5 phút, Sao lưu bằng tệp

Phần gắn thêm cho app Bingo (`index.html`). Không sửa dòng nào của app, chỉ thêm hai khối có dấu mốc
`/*OT-CSS*/ … /*OT-CSS-HET*/` và `/*OT-JS*/ … /*OT-JS-HET*/` (ngay trước mốc "Khởi động").

## Gắn vào app
1. Gắn `nguon_va` trước (bắt buộc, vì dùng `vaGop`, `vaGopBe`, `vaObj`), rồi `nguon_kn` nếu có, sau cùng mới tới phần này.
2. `python gan.py <index.html>` (ghi đè) hoặc `python gan.py <index.html> <tệp ra>`. Chạy lại nhiều lần ra cùng một tệp. Gắn lại phần này sau khi đã có `nguon_hn` thì gắn lại `nguon_hn` ngay sau đó để giữ đúng thứ tự.
3. Đưa `cau_moi.json` (`[{"k","lang","t"}]`, 178 câu tiếng Anh, 3 câu tiếng Việt) vào lượt thu tiếng. Chưa thu thì `Speech.say` đọc bằng giọng máy.

## Tệp
| Tệp | Việc |
|---|---|
| `ot_loi.js` | kho từ, câu ví dụ, sổ ôn, lịch 1, 3, 7, 14, 30 ngày, gộp sổ hai máy, nạp từ khi xong bài |
| `ot_man.js` | màn `#/ontu`, ba nhịp của mỗi thẻ, màn kết, thẻ ở trang English, khung trong Báo cáo tuần |
| `bm_toinay.js` | thẻ "Tối nay 5 phút" đầu tab Kế hoạch |
| `bm_saoluu.js` | lưu ra tệp và khôi phục từ tệp, ở tab Cài đặt |
| `ot.css` | kiểu dáng, có luật riêng cho máy thấp (dưới 700 px) và máy nằm ngang (từ 1100 px) |
| `thu.py` | bộ thử |

## Cho trang chủ (phiên viết hn)
- `otCan(p)`: số thẻ còn phải ôn hôm nay, 0 là đã xong. Chỉ đọc, không ghi gì vào hồ sơ.
- `go('ontu')`: màn mở đầu (xem trước các từ, nút Bắt đầu). `go('ontu/choi')`: vào chơi thẳng.
- Phần này không thêm thẻ nào vào trang chủ.

## Dữ liệu
- `p.ot = { w: { từ: { h, due, ok, no, t } }, d, n }`. `h` là mức 0 tới 5; `due` là số ngày theo `dayNo()`; `d`, `n` là ngày ôn gần nhất và số thẻ đã ôn trong ngày đó (tối đa 6).
- Đúng ngay thì lên một mức; sai thì về mức 0, hỏi lại trong lượt và hẹn ngày mai.
- Thứ tự: từ mức thấp trước, chừa một chỗ cho từ mới và một chỗ cho từ trễ hẹn lâu nhất (từ 5 ngày).
- Nhật ký: `{ id: 'ot', s: 'ot', m: 'ot-the', st, c, n, t }`.
- Khi gộp hai máy: mỗi từ lấy bản có `t` mới hơn. Bấm xoá tiến độ thì xoá luôn `p.ot`.
- Từ không có hình rõ nghĩa thì hỏi chọn nghĩa, và chỉ vào sổ khi từ, nghĩa và câu ví dụ đều đã có tiếng thu.
- Tệp sao lưu: `{ app: 'bingoLop1', v: 1, luc, S }`. Tệp sai loại, hỏng hoặc có nội dung lạ thì báo rõ và không đổi gì. Khôi phục luôn là gộp, tôn trọng `xoaLuc` và `S.xoa`.

## Thử
Chạy máy chủ tĩnh trong thư mục web rồi:
`python thu.py http://127.0.0.1:<cổng>/index.html <phần>`
Phần: `lich`, `dang`, `choi`, `nghe`, `bome`, `saoluu`, `gop`, `cau` (sinh `cau_moi.json`), `anh <thư mục>`, `tat` (mọi phần trừ `cau`, `anh`). Ghép nhiều phần bằng dấu phẩy. Chỉ dùng dữ liệu giả, mọi địa chỉ ngoài 127.0.0.1 đều bị chặn.

## Chưa kiểm
- iPhone, iPad thật: tải tệp sao lưu khi app mở từ màn hình chính, chọn tệp, nghe tiếng thật.
- Đồng bộ thật giữa hai máy (mới thử hàm gộp bằng dữ liệu giả).
- Từ đã thuộc có thể trễ hẹn khoảng 10 ngày khi bé sai nhiều (thử 60 ngày, sai 20 phần trăm), vì mỗi ngày chỉ 6 thẻ.
