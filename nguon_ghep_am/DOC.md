# Ghép âm và Kể lại truyện (app của Bingo, lớp 1)

Hai phần gắn thêm vào trang `index.html` của Bingo, không sửa mã lõi và không đụng khối TRUYEN.

## Gắn vào trang

    python3 nguon_truyen/patch.py <trang>     # chỉ khi trang chưa có 12 truyện tranh
    python3 gan.py <trang>                    # index.html hoặc bingo-lop1/app.html

`gan.py` chèn hai khối `GHEPAM-CSS` và `GHEPAM-JS` ngay sau khối TRUYEN tương ứng. Chạy lại bao nhiêu lần cũng ra một kết quả. Dựng lại app thì chạy lại lệnh này sau `patch.py`.

## Tệp

- `gv_art.js`: khoảng 110 hình SVG mới, khoá `g_...`, cộng vào `TA.A`; hai nền `g_sea`, `g_dark` cộng vào `TA.B`.
- `gv_data.js`: `GV_AM` (âm, từ mẫu, lời chỉ cho bố mẹ), `GV_W` (từ, nghĩa, hình), `GV_MAT` (từ mắt), `GV_CH` (14 chặng, mỗi chặng một truyện).
- `gv_core.js`, `gv.css`: màn hình. Đường dẫn `#/ghepam`, `#/ghepam/<chặng>`, `#/ghepam/<chặng>/<am|truot|xep|chon|doi|truyen>`.
- `kl_data.js`: từ khoá và đầu câu cho 72 tranh. `kl_core.js`, `kl.css`: màn hình `#/kelai/<số truyện từ 0>`.
- Các module bọc `render`, `back`, `finishSession`, `renderHome`, `renderList`, `trCover`. Module khác cũng bọc cùng kiểu thì chạy chung được: lấy hàm đang có, gỡ rồi gắn lại `hashchange`.

Sao và tiến độ nằm trong `p.done['gv-01'...]` (khoá `gv-am`, `gv-truot`, `gv-xep`, `gv-chon`, `gv-doi`, `gv-truyen`) và `p.done['e1-..'].b.kelai`.

## Âm rời

App cũ chưa có tệp thu âm rời nào, chữ cái đều được đọc bằng tên chữ. Phần Ghép âm chỉ phát âm rời khi có tệp thu; chưa có thì bỏ qua, làm sáng chữ rồi đọc cả từ (chậm rồi thường). Âm rời không bao giờ đi qua giọng máy.

`am_cho_thu.json` liệt kê 37 âm cần thu, mã tệp tính từ `en|/s/`, `en|/æ/`... **Đừng cho máy đọc thẳng các mã này**, phải có người nói đúng âm hoặc cắt từ tiếng của từ mẫu, rồi nghe kiểm bằng tai. Có tệp trong `vox/` và mã trong `vox/index.json` là app tự dùng. Khi đủ âm của một từ, app đọc từng âm trước rồi mới đọc cả từ.

`cau_cho_giong.json`: từ và câu cần thu, đúng định dạng của `nguon_truyen/cau_cho_giong.json`, xếp theo ưu tiên. Lập lại bằng `python3 lap_cho_giong.py`.

## Bản ghi âm của bé

Nằm trong IndexedDB `bingoKeLai` trên máy, không vào `localStorage` hay phần tiến độ đồng bộ. Bố mẹ xoá được ở bìa Kể lại truyện. Cách "Bingo nghe và khen" dùng bộ nhận giọng của trình duyệt như phần Tập nói đang có, hãng trình duyệt có thể xử lý tiếng nói trên máy chủ của họ; điều này ghi rõ ở phần gợi ý cho bố mẹ.

## Kiểm tra

    python3 kiem_truyen.py      # từng từ trong 14 truyện, từ luyện, chuỗi đổi chữ; so với phat_am.json trích từ CMUdict
    python3 kiem_kelai.py       # gợi ý của 72 tranh khớp lời truyện
    python3 thu_choi.py <trang> rong=390 chang=1-5 kl=0-3 anh=/tmp/anh

`thu_choi.py` cần trang nằm cạnh thư mục `vox/`, mở máy chủ ở cổng 8112 rồi tự tắt. Máy dùng chung thì chạy qua khoá: `/home/claude/thu3.sh 500 python3 thu_choi.py ...`, mỗi lần 5 đến 7 chặng. Thêm từ mới mà `phat_am.json` chưa có thì cài gói `cmudict` rồi chạy lại `kiem_truyen.py`.

Phép kiểm ghép âm: tách từ theo chữ ghép dài nhất, mọi chữ ghép phải thuộc âm đã học, và đọc theo các âm đó phải trùng phát âm trong từ điển. Nhờ vậy những từ như put, ball, car (trước chặng 13) bị chặn dù chữ cái đã học hết. Chữ s cuối từ được đọc là /s/ hoặc /z/.
