# UX — users view đoạn tuyến

## Zone

Form view `Xem nhân sự` (`UsersFormPage` `<dl>`), hàng full width **Đoạn tuyến / lý trình**.

## Hành vi

Mỗi phần tử `segments` một dòng: tuyến + lý trình từ km – đến km. Nhiều đoạn xếp dọc, khoảng 4px. Không có đoạn: `—`.

## GAP

GAP-WEB-EDIT-01 — cấm nối các đoạn bằng ` · ` trên một dòng ở view.

## Khu / Văn phòng

View và danh sách: **Khu** hiện tên org (ví dụ Khu Quản lý đường bộ I), không mã `REG-I`. Danh sách: cột **Khu** đứng ngay trước **Văn phòng**. Văn phòng giữ tên đã lưu.

## Xác nhận tổ chức — danh sách nhân sự

Người dùng xác nhận trên phone tại `/toi/to-chuc` rồi `/toi/to-chuc/xac-nhan`. Admin thấy cột **Thời gian xác nhận quản lý** trên danh sách nhân sự, trống khi chưa xác nhận. Hành động dòng **Xác nhận tổ chức** mở Slideout của người đó. Nút toolbar cùng tên mở Slideout với **Chỉ lệch** đã bật. Lần mới nhất đứng đầu, các lần cũ ở dưới. Dòng lệch có nhãn **Lệch**. Nút **Ghi vào hồ sơ** chỉ bật khi dòng mới nhất lệch và chưa ghi. Hồ sơ nhân sự không tự đổi khi người dùng xác nhận.
