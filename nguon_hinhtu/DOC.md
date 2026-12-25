# nguon_hinhtu: hình từ vựng vẽ riêng (25/12/2026, Guest)

99 hình SVG khung 64x64 thay cho biểu tượng cảm xúc ở 137 cặp "biểu tượng và từ". Từ chưa có hình thì giữ biểu tượng.

Gắn: `python nguon_hinhtu/gan.py index.html [tệp ra]`, sau `nguon_goiy`. Chạy lại nhiều lần cùng kết quả; gỡ hai khối `HINHTU` là về đúng trang cũ.
Thử: `python nguon_hinhtu/thu.py <index đã gắn> [index chưa gắn]`. Có tệp thứ hai thì so đề, phương án, đáp án hai bên. `BINGO_ANH=<thư mục>` thì chụp màn hình (ảnh có tên và ảnh của bé, không đưa ra ngoài).

## Tệp
- `hinh.js`: `HTV` là nét vẽ, `HTB` là bảng `tên hình: 'biểu tượng|từ,từ;biểu tượng khác|từ'`.
- `ht.js`: thay phần nhìn thấy sau khi trang vẽ xong. Phải đúng cả biểu tượng lẫn từ mới thay. Trường `e` trong dữ liệu không đổi nên khóa lưu, đáp án, cách tránh hai hình trùng vẫn như cũ.
- `ht.css`: cỡ hình bằng biểu tượng bên cạnh để không lộ đáp án.

Thêm hình: thêm một dòng vào `HTV`, một dòng vào `HTB`, gắn lại, chạy `thu.py` (có kiểm hai từ trong một bài ra cùng hình).
Chưa thay: hình trong bài toán, trong câu "Did you know?", trong tranh SVG của trò Nhìn nhanh, và `vui.html`.

## Từ và lý do vẽ
| Hình cho từ | Trước đây dùng | Lý do |
|---|---|---|
| con cóc | 🐸 ếch | sai con vật |
| chim yến, chích choè, chim hải âu, chim hót líu lo | 🐦 | bốn từ một hình |
| nón lá | 👒 mũ vành | sai đồ vật |
| tre, cây tre, luỹ tre | 🎋 cây treo giấy của Nhật | sai nghĩa |
| quả chanh | 🍋 chanh vàng | chanh Việt Nam màu xanh, gặp 8 lần |
| con tằm | 🐛 | trùng con sâu |
| dòng suối, dòng sông, river, công viên, park | 🏞️ | nhiều từ một hình |
| lớp học | 🏫 | trùng trường học |
| đống rơm, ruộng bậc thang | 🌾 | hai từ một hình |
| nải chuối, dùi trống, ống hút, cái ly, cốc, cái đĩa, hộp sơn, cái nồi, áo sơ mi, cỏ | 🍌 🥁 🥤 🥛 🍽️ 🎨 🍲 👕 🌿 | hình chỉ gần nghĩa hoặc trùng từ khác |
| thơm, hoa thơm, mùa xuân, pink | 🌸 | trùng bông hoa |
| nắng, sunlight, ánh nắng, night, ban đêm, buổi tối, bầu trời, cơn bão | ☀️ 🌞 🌙 🌃 ☁️ 🌀 | trùng mặt trời, mặt trăng, đám mây, nét xoắn |
| lá, leaf, con đường, đồ chơi, học sinh, học toán, ăn cơm | 🍃 🍂 🛣️ 🧸 🧒 🔢 🍚 | gặp nhiều, hình chưa sát |
| cờ Việt Nam | 🇻🇳 | máy Windows hiện chữ VN |
| khoẻ mạnh, healthy, strong, force, arm | 💪 | năm từ một hình |
| nghe, hearing, listen, sight, smell, ngửi hoa, taste, touch, skin | 👂 👀 👃 🌷 👅 ✋ 🫱 | giác quan trùng bộ phận cơ thể trong cùng bài |
| head, hair | 🙆 🙂 💇 | sai nghĩa (vòng tay, mặt cười, cắt tóc) |
| push, pull, flute, maracas, space | 🫸 🪢 🪈 🪇 🫧 | biểu tượng mới, máy cũ hiện ô trống; pull là cái nút dây |
| kick, hop, skip, jump, crawl, balance, arms out, beam, warm up | 🦶 🐸 🤸 🦘 🐻 🦩 👐 🚶 🔥 | việc bé làm mà hình là con vật hay đồ khác |
| root, stem, seed, grow, fruit, food, animal, eat | 🥕 🌿 🌰 📈 🌱 🍎 🦴 🐶 🍽️ | sai nghĩa hoặc trùng apple, dog |
| plastic, glass, fabric, soft | 🥤 🥛 🧸 | vật liệu trùng cốc nước, sữa, gấu bông |
| triangle (nhạc cụ) | 🔔 | trùng bell; triangle hình học vẫn dùng 🔺 |
| stripes, spots, zigzag, straight line, clay | 🦓 🐞 ⚡ 📏 🏺 | trùng zebra, ladybird; chưa đúng nét vẽ |
| tap, turn off the tap, waste | 🚰 🚿 | biển báo nước uống, vòi sen; tap là vòi nhỏ giọt, turn off the tap là tay vặn vòi khoá |
| dirty, same, different, share, help, sort, idea | 🟤 🟰 🔀 🤲 🧸 🤝 🙋 🙌 🗂️ 💡 | hình trừu tượng hoặc trùng từ khác |
| sister, brother, anh trai | 👧 👦 | trùng girl, boy |
| name, kitchen, desk, table, tablet, helmet, nói, talk | 📛 🍳 🪑 🍽️ 📱 ⛑️ 🗣️ | hình của vật khác |

## Sửa sau lượt soát của giáo viên
- balance: đứng một chân, tay chống hông (trước đây dang tay, trùng arms out). beam: thanh gỗ to và đậm, bé để tay xuôi.
- force: mũi lực đẩy quả bóng lăn, khác push. warm up: chạy tại chỗ. Thêm skip.
- chim yến: thân nâu sẫm, đuôi ngắn, không còn họng đỏ. cơn bão: thêm cây nghiêng. helmet: mũ xe máy. food: bát thức ăn cho thú nuôi.
- soft: bé ôm gối, bỏ lông vũ vì cùng bài có feather. touch, clay, stem: vẽ lại cho rõ ở cỡ 48.
