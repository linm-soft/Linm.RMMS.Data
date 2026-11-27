# UX — users view đoạn tuyến

## Zone

Form view `Xem nhân sự` (`UsersFormPage` `<dl>`), hàng full width **Đoạn tuyến / lý trình**.

## Hành vi

Mỗi phần tử `segments` một dòng: tuyến + lý trình từ km – đến km. Nhiều đoạn xếp dọc, khoảng 4px. Không có đoạn: `—`.

## GAP

GAP-WEB-EDIT-01 — cấm nối các đoạn bằng ` · ` trên một dòng ở view.

## Khu / Văn phòng

View và danh sách: **Khu** hiện tên org (ví dụ Khu Quản lý đường bộ I), không mã `REG-I`. Danh sách: cột **Khu** đứng ngay trước **Văn phòng**. Văn phòng giữ tên đã lưu.

## Duyệt yêu cầu đăng ký

Nút **Duyệt** trên modal «Yêu cầu đăng ký tài khoản» mở form đăng ký đã điền hồ sơ yêu cầu để xem lại. Admin sửa được tổ chức, khu, văn phòng, ô **Tôi là quản lý** và các ô xem theo tổ chức, khu, văn phòng, phòng ban, hệ thống. Các ô còn lại khóa. Khối xác nhận có CCCD và ô **Mật khẩu nhân sự đang dùng**, sẵn `RMMS@2026`. Nút **Xác nhận** gửi mật khẩu cùng các ô vừa sửa khi tạo hồ sơ. Nút **Từ chối** mở ô **Lý do từ chối**. Lý do trống thì không gửi. Checkbox **Xem dữ liệu lịch sử yêu cầu đăng ký** mở bảng yêu cầu đã xử lý, có ô lọc và lọc trạng thái. Bảng có tài khoản đã tạo, mã nhân viên và thời gian xác nhận.

## Đổi mã

View `Xem nhân sự`, nút **Đổi mã** (cần quyền sửa). Modal: ô **Mã mới**, nút **Tạo mã mới** (API `IMP.` kế tiếp), nút **Xem ảnh hưởng**, checkbox xác nhận, nút **Đổi mã**. Không tự đổi khi mới bấm Tạo mã mới. Tên đăng nhập giữ nguyên. Sau khi đổi, người đó đăng nhập lại.

## Đổi phòng ban

Toolbar danh sách, nút **Đổi phòng ban**. Modal có hai kiểu.

**Đổi phòng ban.** Hai ô chọn phòng ban (không lookup chức vụ), nút **Tải danh sách**. Danh sách chỉ hiện người và phòng ban. Xác nhận chuyển người của phòng ban tìm kiếm sang phòng ban đổi, cập nhật yêu cầu đăng ký cùng tên, và ngừng dùng mã nguồn.

**Đổi khu, văn phòng, tổ chức.** Một kiểu mỗi lần: **Đổi khu**, **Đổi văn phòng**, hoặc **Đổi tổ chức**. Mỗi ô chỉ khớp đúng loại trên cơ cấu: khu = `REG`, văn phòng = `VP`, tổ chức = `ORG` / `HQ` / `ADV`. Giá trị kind khác (ví dụ tổ chức đang là `VP-I.4`) hiện ở nguồn với nhãn **Không đúng loại** và đổi được sang node đúng loại. Đích chỉ là node đúng loại. Danh sách có checkbox từng người, mặc định chọn hết. Checkbox **Ngừng dùng nguồn** chỉ tắt node cùng loại, không tắt node kind khác. Giá trị không có node đúng loại thì không tắt.

Form nhân sự: chọn văn phòng chỉ ghi tên văn phòng. Không ghi mã `VP` vào ô tổ chức.

**Nhập danh sách.** Trước khi tạo, người dùng thấy tổ chức, khu và văn phòng sẽ ghi, rồi tick xác nhận. Văn phòng trong file không khớp `VP`, hoặc node `VP` không có khu/`tổ chức` đúng loại, thì dòng chưa khớp và phải chọn văn phòng trên cây.

## Xác nhận tổ chức — danh sách nhân sự

Người dùng xác nhận trên phone tại `/toi/to-chuc` rồi `/toi/to-chuc/xac-nhan`. Admin thấy cột **Thời gian xác nhận quản lý** trên danh sách nhân sự, trống khi chưa xác nhận. Hành động dòng **Xác nhận tổ chức** mở Slideout của người đó. Nút toolbar cùng tên mở Slideout với **Chỉ lệch** đã bật. Lần mới nhất đứng đầu, các lần cũ ở dưới. Dòng lệch có nhãn **Lệch**. Nút **Ghi vào hồ sơ** chỉ bật khi dòng mới nhất lệch và chưa ghi. Hồ sơ nhân sự không tự đổi khi người dùng xác nhận.
