# UX design - Trang giới thiệu RMMS (rmms.vn)

**Ngày chốt:** 2026-12-06 · `/ux-design` + brainstorming · prototype `docs/gioi-thieu/prototype.html`

## Mục đích

Trang công khai rmms.vn. Người lần đầu vào xem video ngay đầu trang, đọc năng lực hệ thống, cuối trang liên hệ tư vấn.

## Đã chốt (user)

| Mục | Quyết định |
|-----|-----------|
| Nội dung | Nguyên văn `docs/gioi-thieu/raw-gioi-thieu.txt`, không gắn nhãn trạng thái |
| Vị trí video | Đầu trang |
| Cuối trang | Kêu gọi liên hệ tư vấn |
| Cách dựng | A: một trang HTML tĩnh, video nén đặt cùng trang |
| Bố cục | **B - Chia đôi** |

## Sửa sau chốt (user, 2026-12-06)

| Mục | Quyết định |
|-----|-----------|
| Phần đầu trang | Theo **A**: tên hệ thống ở giữa trên nền màu, video lớn nổi lên bên dưới. Các phần còn lại theo B |
| 18 phân hệ | Tự chạy qua 4 khối (7 giây / khối). **Chỉ dừng khi bấm** vào thẻ khối hoặc vào nội dung; bấm lần nữa chạy tiếp; rê chuột không dừng. Bấm thẻ khác = mở khối đó và dừng. Trạng thái báo bằng **icon trên thẻ đang mở** (tam giác = đang chạy, hai vạch = đã dừng), không dùng chip. Agent thêm: mặc định dừng khi máy bật giảm chuyển động; tạm nghỉ khi khối ra khỏi màn hình hoặc tab bị ẩn |
| Màu nền | Lấy từ trang đăng nhập rmms.vn: `linear-gradient(135deg, #b4f5bd 0%, #3aadee 100%)`, nút `#2563eb` |
| Logo | Logo RMMS thật: `https://rmms.vn/icons/icon-512.png` → `img/logo-512.png` (có cả `img/logo.svg`) |
| Ảnh màn | Chụp lại từ `https://rmms.vn` ngày 2026-12-06, 1440 × 900 ở mật độ 2x (2880 × 1800), điện thoại 393 × 852 ở 3x. Chỉ điều hướng, không lưu gì trên hệ thống |

Ảnh đang dùng: `/so-ts/hang-muc` · `/gis/tai-san` · `/su-co` · `/m/tuan-duong/ban-do` · `/ai-kd/du-bao-bt` · `/sc-bt` (cột «Cán bộ» làm mờ vì là họ tên thật).
Không dùng: `/chi-dao`, `/bao-cao/dashboard`, `/th/bao-tri`, `/hd-ns` (trống dữ liệu) · `/m/tuan-duong` (lộ họ tên nhân viên) · `/m/trang-chu` (có logo Cục Đường bộ).

## Bố cục B (bản chốt đầu)

1. Đầu trang: chữ bên trái (tên hệ thống, khẩu hiệu, đoạn giới thiệu 1, nút Liên hệ tư vấn + Xem 18 phân hệ), video bên phải. Điện thoại: video lên trên.
2. Ba thẻ số lớn (100% · 15% - 25% · Thời gian thực) + đoạn giới thiệu 2.
3. 18 phân hệ: 4 thẻ bấm theo khối; mỗi khối danh sách bên trái, ảnh màn bên phải.
4. Lợi thế công nghệ: 3 thẻ.
5. Khối liên hệ: hotline bấm gọi, email, tên công ty, website.

## Phương án bỏ

| Phương án | Lý do |
|-----------|-------|
| A - Điện ảnh (nền tối, 4 cột, dải ảnh) | User chọn B |
| C - Kể chuyện (video tràn màn, khối so le) | User chọn B |
| Nhúng YouTube | Khung và gợi ý của bên khác, có mạng cơ quan chặn |
| Route trong app RMMS | Trang công khai bị buộc theo lịch deploy app |

## Agent tự quyết (user đã duyệt trong bản thiết kế)

- Dấu «–» trong raw đổi thành «-». Chỗ duy nhất khác raw.
- Phân hệ chưa có màn (HDM-4, IRI/PCI, lưu lượng xe, ngân sách): chỉ chữ, không dựng ảnh giả.
- Video: nén 720p khoảng 15-25 MB, có poster, chỉ tải khi bấm phát.
- Một bố cục cho máy tính + tablet, bố cục riêng cho điện thoại.
- Ngoài phạm vi: form liên hệ, bản tiếng Anh, trang chính sách riêng tư, đo lượt truy cập.

## Lệch giữa raw và sản phẩm thật (đã báo user, user giữ raw)

HDM-4 (NPV, IRR), AADT/ESAL, chuẩn World Bank, «tiết kiệm 15% - 25%», «100% số hóa», «sao lưu tự động» không có trong `docs/context`. IRI/PCI, dự báo xuống cấp mới ở mức tối thiểu. `ke-hoach`, `thien-tai`, `atgt` còn dòng placeholder.

## Còn mở

| Việc | Trạng thái |
|------|-----------|
| Nén `RMMS_v4.mp4` (155 MB, 2:57) | Xong 2026-12-07: `video/RMMS_v4-720p.mp4` 21,5 MB (cả hai file video nằm trong `docs/gioi-thieu/video/` từ 2026-12-09) (1280 × 720, H.264 + AAC, faststart), trang đã trỏ sang bản này. User cho cài ffmpeg (winget `Gyan.FFmpeg`) |
| Ảnh màn | Đã chụp lại. Khối 3 chỉ có 1 ảnh; HDM-4, ngân sách, hợp đồng chưa có màn có dữ liệu |
| Logo RMMS | Đã dùng logo thật |
| Tên miền + nơi host | User tự set-up (2026-12-07). `https://rmms.vn/` hiện là ứng dụng (chuyển về `/login`) |
| Ảnh dự báo bảo trì | Xong 2026-12-07: chụp lại, cột «Mô hình» làm mờ (user quyết) |
