# UX design — Trang chủ HDSD (`docs/hdsd/web-m/index.html`)

Ngày: 2026-12-01 · Skill: `/ux-design` · Prototype: 3 khung A / B / C (scratchpad, phone 390 × 844)

## Vấn đề

1. `web-m/` không còn `index.html` (bản cũ chuyển vào `bk/`): `rmms.vn/hdsd/` không có trang chủ, script deploy HDSD dừng khi thiếu file này.
2. Hai trang `cai-dat/`, `ly-trinh/` không có chỗ dẫn tới nhau.

## Chốt: A — Lộ trình có số bước

- **Bắt đầu** (`#bat-dau`): 1 Chuẩn bị thiết bị → `cai-dat/` (Cài đặt app · Cấp quyền · Đăng nhập, kèm dấu hiệu sẵn sàng) · 2 Xác nhận tuyến, lý trình → `ly-trinh/` (Xem · Thêm · Xóa · Đổi tuyến) · 3 Xác nhận tổ chức — Đang soạn.
- **Làm việc theo vai trò** (`#vai-tro`): Tuần đường · Tuần kiểm · Quản lý (tổ trưởng, hạt trưởng, văn phòng, Cục) — Đang soạn. Màu vai = màu thẻ Views trong app (`MeTabPage.tsx` `VIEW_CHOICES`).
- Mục Đang soạn: mờ, không có link.
- Mã QR trang chủ (nút đầu trang) + Mã QR / Sao chép liên kết từng mục; bộ mã QR giống trang con (`gen-web-video/tool/qr-encode.mjs`).
- Máy tính: rộng tối đa 980px, vai trò 3 cột.

## Bỏ

- B — Hai tab: ẩn một nửa nội dung, người mới không thấy thứ tự toàn trang.
- C — Danh sách đánh dấu: lưu trên máy người xem, dễ hiểu nhầm là trạng thái thật của thiết bị.

## Variants · control

Một trang, dùng cho điện thoại và máy tính. `ux_component`: không có (trang tĩnh mới, không dùng control có sẵn của app).
