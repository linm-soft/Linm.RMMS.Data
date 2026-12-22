# UX design — Chi tiết sự cố (RMMS phone web)

| | |
|--|--|
| Ngày chốt | 2026-12-17 |
| Màn | `/van-de/:id` — `Linm.Web.RMMS.Mobile/src/pages/WebRmmsIncident/IncidentDetailPage.tsx` |
| Prototype | https://claude.ai/artifact/FQVJUR2rhotZChKJ2sXvDH (khung B·1 … B·5 + Spec) |
| Phương án | **B — Tóm tắt trước** |
| Variants | Một view cho mọi vai (RMMS phone web không tách vai). Chưa áp iOS / Android |
| Trạng thái | Prototype đã duyệt. Chưa code |

Người dùng mở màn này để nắm sự cố rồi làm việc và giao việc.

## 1. Vấn đề của màn đang chạy

1. Loại / Tuyến / Km / Mức mỗi trường một hàng, ảnh nằm dưới màn đầu.
2. «Loại» lặp chữ: «Cột Km · Hư/Hỏng · Hư/Hỏng» (`IncidentDetailPage.tsx` nối `incidentKindLabel` sau `title` đã chứa nhãn).
3. Tọa độ và Tuyến hiện lần hai trong khối Ảnh (`RouteCaptureControl mode="view"`), kèm bản đồ nằm sẵn.
4. Chip «Có định vị» thừa khi đã có tọa độ.
5. Nhãn trạng thái luôn màu đỏ (`DetailView .badge`); «Mức» không màu.
6. Hạng mục kiểm tra là chữ thô, còn dấu «- ».
7. Thao tác nằm cuối trang; ô ghi chú đóng tách xa nút «Đóng sự cố».

## 2. Thiết kế đã chốt

Thứ tự khối theo `web-app/rule/detail-page-layout.md` (DETAIL-PAGE-01):

| # | Khối | Nội dung |
|---|------|----------|
| 1 | Header | Shell, không đổi |
| 2 | Thẻ tóm tắt | Mã + nhãn trạng thái (màu theo trạng thái) + nút nhỏ «Lịch sử» · loại · «tuyến · Km» · dòng «Vị trí đã ghim [lat, lng]» + nút bản đồ |
| 3 | Thông tin | Lưới 2 cột: Mức (chip màu) · Thời gian · Người phát hiện + số gọi được · Người xử lý (khi đã giao) · Hạng mục kiểm tra (danh sách) · Mô tả · Kết quả |
| 4 | Ảnh | Ảnh lớn + dải ảnh nhỏ. Không khối tọa độ, không bản đồ nằm sẵn |
| 5 | Công việc xử lý | Mỗi việc một thẻ: tên · mã, người được giao, thời hạn, tình trạng, timeline 5 mốc. Bấm thẻ → chi tiết công việc |
| 6 | Trao đổi · Ước lượng | Hai nút phụ |
| 7 | Thanh đáy | Xem luật bên dưới |

### Luật nghiệp vụ

| Luật | Chốt |
|------|------|
| Ai được đóng / mở lại | Ai xem được sự cố thì đóng được và mở lại được. Chưa siết quyền |
| Đóng | Có popup xác nhận, kèm ghi chú tùy chọn |
| Chặn đóng | Còn công việc khác `done` / `cancelled` → nút «Đóng sự cố» khóa, kèm dòng lý do. Việc «Đã hủy» không chặn |
| Mở lại | Sự cố «Đã đóng» / «Hoàn thành» có nút «Mở lại sự cố», có popup xác nhận. Đã có công việc → `in_progress`; chưa có → `new` |
| Lịch sử | Ghi khi tạo · giao việc · đóng · mở lại. Nút «Lịch sử» mở sheet timeline |
| Thanh đáy | Chưa đóng: «Đóng sự cố»; vai có quyền giao thêm «Giao việc xử lý» (hai nút một hàng, đóng bên trái, giao bên phải). Đã đóng: «Mở lại sự cố» |

### Control có sẵn vẽ khác bản đang chạy (`ux_component`)

| Control | Khác ở đâu | Chốt |
|---------|-----------|------|
| `RouteCaptureControl` chế độ xem | Prototype bỏ khối «Định vị người chụp / Vị trí vật thể / Tuyến» và bản đồ nằm sẵn | `layout` — dùng prop `photoOnly` có sẵn, màn khác không đổi |
| `DetailView` | Thêm lưới 2 cột và màu nhãn trạng thái | `layout` — thêm prop, mặc định giữ như cũ |
| Ô ghi chú đóng trong trang | Chuyển vào popup xác nhận | `layout` |

## 3. Backend cần làm

| # | Việc | Ghi chú |
|---|------|---------|
| 1 | `POST api/v1/incident/incidents/{id}/reopen` (API + BFF) | Chưa có |
| 2 | `close` trả 422 khi còn công việc dở | Hiện server không chặn |
| 3 | Bảng lịch sử sự cố + `GET …/{id}/history` | Entity mới → migration `Schema_*` |
| 4 | Quyền đóng / mở lại = quyền xem sự cố | Không thêm mã quyền |

Đã có sẵn: danh sách công việc theo sự cố (`maintenance/work-orders?incidentId=`), các mốc giờ của công việc, `assigneeName` trên `IncidentDto`.

Sự cố tạo trước đợt này không có lịch sử cũ.

## 4. Phương án đã bỏ

| Phương án | Lý do bỏ |
|-----------|----------|
| A — Ảnh trước | Người dùng chọn B. A còn đặt ảnh trước khối thông tin, trái thứ tự khối của luật trang chi tiết |
| Giữ ô ghi chú đóng trong trang | Không có bước xác nhận, dễ đóng nhầm |
| Giữ khối tọa độ + bản đồ nằm sẵn | Lặp dữ liệu; tọa độ đã có ở thẻ tóm tắt và trong trình xem ảnh |

## 5. Map khi code

Bảng Spec trên prototype là nguồn map 1-1: mỗi dòng một thay đổi code, không có dòng thì không sửa. Nhãn mới qua lookup `incident.*` + `labelOf` fallback. Giữ `data-field` cũ khi phần tử còn trên màn.
