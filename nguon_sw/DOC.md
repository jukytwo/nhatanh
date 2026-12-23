# nguon_sw: dùng khi mất mạng (SW), Đợt B, 23/12/2026, Guest

Gắn: `python gan.py <index.html>` SAU nguon_hn; lệnh này chép thêm `sw.js` ra cạnh trang (phải đăng cùng).

- sw.js: trang lấy trên mạng trước, quá 4 giây hoặc mất mạng thì dùng bản đã lưu (có mạng là thấy ngay bản mới); tiếng đã nghe thì có sẵn, cũ quá 30 ngày thì âm thầm lấy lại, tối đa khoảng 6.000 tệp; trả từng khúc (206) cho iPhone, iPad.
- sw_core.js: đăng kí ở đường dẫn /nhatanh/ hoặc máy chủ thử, không đăng kí trong khung; thẻ "Dùng khi không có mạng" trong Góc bố mẹ, Cài đặt, tải sẵn tiếng của tuần (khoảng 1.400 câu, 39 MB).
- GỠ: đăng sw.js chỉ gồm `self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^bingo-/.test(x)).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));`
- Thử: `python thu.py <cổng> <thư mục trang> 1` và `... 2` (hai thư mục khác nhau, chạy song song). Chưa thử iPhone, iPad thật.
