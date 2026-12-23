# UX design — Ghi nhận sự cố: tài sản một dòng + «Bỏ qua mở ca» cho quản lý

| Mục | Nội dung |
|-----|----------|
| Màn | `IncidentCreatePage` bước `form` |
| Variants | `/van-de/moi` · `/phan-anh` · bản nhúng camera (`embed`) — cùng một view, không nhánh riêng |
| Prototype | https://claude.ai/artifact/KQBdvki1tX87nhFXZcoSfg — khung **CHỐT** (A + phần ca theo B) + khung Spec |
| Trạng thái | Đã code 22/12/2026 (chưa commit) |

## Vì sao

- Thẻ «TÀI SẢN ĐÃ CHỌN» cao khoảng 150px nhưng chỉ chứa một thông tin là tên loại. Nó đẩy phần ảnh và phần ca xuống dưới.
- **Cấp quản lý đi kiểm tra đột xuất trên tuyến** thì không mở ca tuần. Hiện form chặn lưu với lỗi «Không có ca đang tuần» và bắn toast đỏ.

## Mục tiêu / không làm

- Mục tiêu:
  - Tài sản hiện thành một dòng `{icon} Tên … Đổi ›`.
  - Quản lý không có ca thì tick «Bỏ qua mở ca, tạo sự cố» để lưu được.
- Không làm:
  - Không đổi API.
  - Không gắn sự cố vào ca bằng tay.
  - Không đổi bản native.
- Anti-goal: nhân viên tuần đường bỏ qua được việc mở ca. Họ phải giữ nguyên bị chặn.

## Phương án

| | Mô tả | Kết quả |
|---|---|---|
| A | Dòng trắng 52px (`button.assetRow`, bấm cả dòng để đổi). Ô tick dùng `.resolvedBox` có sẵn, đặt dưới thẻ «Ca / tuyến» | **Lấy phần tài sản** |
| B | Dòng chữ trơn với link «Đổi». Ô tick là hàng mới bên trong thẻ Ca | **Lấy phần ca / tuyến**: ô tick nằm trong thẻ Ca, không thêm khối riêng |
| **CHỐT** | Tài sản theo A + ca / tuyến theo B | Người dùng chọn 22/12/2026 |

Phương án «mọi người đều tick được» đã bị loại. Người dùng chọn **chỉ quản lý**, để giữ kỷ luật mở ca của tuần đường.

## Thiết kế (map 1-1 theo khung Spec)

1. **Tài sản**
   - Thay `.wallet` bằng `button.assetRow`. Nút gồm:
     - icon `ak32TypeIconSvg(asset.value)` cỡ 22×27;
     - tên loại;
     - «Đổi» kèm `DemoIcon chevron-right`.
   - Bấm cả dòng làm đúng việc của nút «Đổi» cũ.
   - Giữ `data-field="assetCard"` và `assetPick`.
   - Không hiển thị nhãn `incident.asset.section` nữa.
   - Loại «Chưa xác định» (`UNIDENTIFIED`) hiện icon mặc định của `ak32TypeIconSvg`.
2. **Ô tick** (theo B)
   - Điều kiện hiện: `profile.isManager && !offline && !loadingSession && !session`.
   - Control: hàng thứ hai trong `.cardGroup[data-field=sessionStamp]` — `label.sessionSkipRow` (CSS mới: `border-top: 1px solid var(--rmms-fr-border)`, `padding: 12px 14px`, flex, gap 10px, chữ 16px/600, checkbox 20×20), `data-field="sessionSkip"`.
   - Nhãn: `incident.session.skip` «Bỏ qua mở ca, tạo sự cố». Không có dòng phụ.
3. **Khi đã tick**
   - `.rowTitle` của thẻ Ca hiện `incident.session.skipped` «Không theo ca (kiểm tra đột xuất)», màu muted.
   - Ẩn `.fieldError`.
   - Validate bỏ thông báo `incident.session.empty`.
   - Nếu sau đó ca tải lại được thì ô tick tự ẩn và trạng thái tick bị bỏ qua.
4. **Toast thiếu ca**: không bắn `incident.toast.noSession` khi `profile.isManager`. Lỗi mạng thì vẫn như cũ, tức không bắn toast.
5. **Payload**: không đổi. Payload vốn không gửi ca; server gán ca theo giờ ghi nhận khi in nhật ký tuần. Vì vậy sự cố tạo khi đã tick sẽ không thuộc ca nào.

## Control khác bản đang chạy (`ux_component`)

Không có:
- Dòng tài sản là đúng yêu cầu người dùng «{icon} Text».
- Hàng tick trong thẻ Ca là class mới `.sessionSkipRow` — người dùng chọn rõ (B), không phải control có sẵn bị vẽ khác.

## Để builder quyết

- Tên state, ví dụ `skipSession`.
- Có lưu trạng thái tick vào nháp form hay không. Mình đề xuất không lưu: mỗi lần mở form thì quản lý tick lại.
