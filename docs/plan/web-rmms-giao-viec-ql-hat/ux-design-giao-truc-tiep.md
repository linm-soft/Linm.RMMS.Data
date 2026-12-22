# UX design — Giao việc trực tiếp theo loại việc

> Chốt 18/12/2026 · phone web `Linm.Web.RMMS.Mobile` + `Linm.RMMS.WebService`
> Prototype: https://claude.ai/artifact/UUhCD6scS1oG9hbRsFtMuP (khung TypeA + CV + Spec)
> Liên quan: `ux-design-qty-unit.md` (khối lượng + đơn vị) · `ux-design-assign-form.md` (form giao việc) · `../bdtx-cong-viec/ux-design.md` (BDTX, chưa làm)

## 1. Mục đích

Người quản lý giao một việc không xuất phát từ vấn đề nào, ví dụ kiểm tra định kỳ trên tuyến. Họ ghi việc cần làm, chọn người, đặt hạn; người nhận làm và báo kết quả theo đúng luồng của việc giao từ vấn đề.

## 2. Vấn đề hiện tại

| # | Vấn đề | Bằng chứng |
|---|--------|-----------|
| 1 | Form giao trực tiếp bắt chọn hạng mục hư hỏng, trong khi việc kiểm tra không có hạng mục hư hỏng | `AssignFormPage.tsx` (nhánh `direct`) · `AssignItemCard.tsx` |
| 2 | Mọi việc giao qua form đều lưu là «Sửa chữa» | `WorkOrderService.cs:372` (`"repair"` viết cứng) |
| 3 | Chi tiết công việc không cho biết việc thuộc loại nào | `WorkDetailPage.tsx` |

## 3. Mục tiêu · ngoài phạm vi · điều phải tránh

- **Mục tiêu:** một form giao trực tiếp cho ba loại việc; việc kiểm tra chỉ cần nội dung công việc; loại việc được lưu và hiện trên chi tiết công việc.
- **Ngoài phạm vi:** BDTX theo kế hoạch (`bdtx-cong-viec`, GAP-BDTX-01..07); việc lặp lại theo chu kỳ; lọc danh sách theo loại việc; Android / iOS; web desktop.
- **Phải tránh:** đổi form giao từ vấn đề hoặc từ báo cáo ca; bắt việc kiểm tra chọn hạng mục; thêm loại việc ngoài ba loại máy chủ đang nhận; thêm bảng hay cột.

## 4. Phương án

| Phương án | Nội dung | Kết quả |
|-----------|---------|---------|
| **Một form + ô «Loại việc»** | Form giao trực tiếp thêm ô chọn loại; khối nội dung đổi theo loại | **Chọn** |
| Mỗi loại một form | Ba đường vào, ba màn | Bỏ — lặp phần người nhận, hạn, tuyến |
| Giữ form, cho bỏ trống hạng mục | Không thêm ô loại | Bỏ — không lưu được loại việc |
| **Ô loại kiểu A** | Ba ô chọn một hàng, kiểu ô «Cách giao», một câu giải thích bên dưới đổi theo loại đang chọn | **Chọn** — cùng kiểu control đang có trên form |
| Ô loại kiểu B | Ba chip một hàng | Bỏ |

## 5. Quyết định của người dùng

1. Việc cần giao trực tiếp trước hết là kiểm tra định kỳ trên tuyến.
2. Ghi công việc và giao như việc từ sự cố; luồng sau khi giao giữ nguyên.
3. Một form, thêm ô «Loại việc».
4. Ô «Loại việc» kiểu A (khung TypeA): ba ô chọn, có câu giải thích.
5. Giữ loại «Khẩn cấp».
6. Nhãn loại việc trên chi tiết công việc làm cùng đợt.

## 6. Thiết kế

### 6.1 Ô «Loại việc»

- Chỉ hiện khi giao trực tiếp (không `incidentId`, không `reportId`). Là khối đầu tiên của form, trước «Tuyến, lý trình».
- Ba dòng chọn một: **Kiểm tra** (mặc định) · **Sửa chữa** · **Khẩn cấp**. Dùng lại style ô chọn «Cách giao» (`.assignMode` · `.assignModeRow` · `.assignModeRowOn`), ba cột bằng nhau trên một hàng. Ngay dưới là một câu giải thích (`.hint`) của loại đang chọn.
- `FormState` thêm `workType`.

### 6.2 Khối nội dung theo loại

| Loại | Khối nội dung | Hạn |
|------|--------------|-----|
| Kiểm tra | Ô nhiều dòng «Nội dung công việc», bắt buộc, tối đa 512 ký tự. Không có Hạng mục, Khối lượng, Đơn vị tính, Thời gian cho phép | Người giao tự nhập |
| Sửa chữa · Khẩn cấp | Thẻ hạng mục đang chạy (`AssignItemCard`), không đổi | Như hiện nay: lúc giao + thời gian cho phép nếu hạng mục có, không thì tự nhập |

- Đổi loại giữa chừng: nội dung đã gõ và hạng mục đã chọn được giữ riêng theo loại, đổi qua lại không mất. Khi gửi chỉ gửi phần của loại đang chọn.
- «Kiểm tra» luôn là một việc cho một người nhận; ô «Cách giao» (giao chung / giao riêng) không hiện.
- Lý do khóa nút khi «Kiểm tra», theo thứ tự: chưa nhập nội dung → chưa chọn người nhận → chưa có Tổ/Đơn vị → chưa có hạn → chưa chọn tuyến, lý trình. Loại khác: như hiện nay.

### 6.3 Chi tiết công việc

Thẻ tóm tắt thêm nhãn loại việc (`.statusChip`) cạnh trạng thái, lấy từ `workType` của công việc. Hiện cho mọi công việc, kể cả việc giao từ vấn đề («Sửa chữa»). Việc không có hạng mục và không gắn vấn đề thì hai mục đó không hiện (đã đúng hiện nay).

### 6.4 Sau khi giao

Không đổi: người nhận Bắt đầu (ảnh) → Kết thúc (ảnh) → người giao đánh giá.

### 6.5 Nhãn mới (lookup + `labelOf`)

| Key | Nhãn |
|-----|------|
| `assign.sec.type` | Loại việc |
| `assign.type.inspect` · `work.type.inspect` | Kiểm tra |
| `assign.type.repair` · `work.type.repair` | Sửa chữa |
| `assign.type.emergency` · `work.type.emergency` | Khẩn cấp |
| `assign.type.hint.inspect` | Việc kiểm tra: ghi nội dung, không cần hạng mục hư hỏng và khối lượng. |
| `assign.type.hint.repair` | Việc sửa chữa: chọn hạng mục hư hỏng, có thể nhập khối lượng. |
| `assign.type.hint.emergency` | Việc khẩn cấp: chọn hạng mục hư hỏng, có thể nhập khối lượng. |
| `assign.sec.content` | Nội dung công việc |
| `assign.contentPh` | Ghi việc cần làm, ví dụ: kiểm tra định kỳ hệ thống thoát nước |
| `assign.lock.content` | Nhập nội dung công việc. |

`data-field` mới: `assign.type` · `assign.type.hint` · `assign.content` · `detail.workType`.

### 6.6 Backend

| Việc | Nội dung |
|------|---------|
| Nhận loại việc | `AssignWorkOrdersRequest.WorkType` (tùy chọn). Trống → `repair`. Chỉ nhận `repair` · `inspect` · `emergency`; giá trị khác → từ chối |
| Lưu | `AssignAsync` dùng giá trị trên thay cho `"repair"` viết cứng (`WorkOrderService.cs:372`) |
| Việc kiểm tra | Một việc, `Title` = nội dung công việc, `Checks` rỗng. `ValidateAssign` bỏ luật «mỗi việc ít nhất một hạng mục» chỉ cho loại `inspect`; `Title` giới hạn 512 ký tự |
| Kiểm tra chéo | Có `IncidentId` mà `WorkType` khác `repair` và khác trống → từ chối |
| Dữ liệu | Không thêm bảng, không thêm cột, không migration |

## 7. Variants · control

- **Variants:** một view duy nhất (RMMS web mobile không tách vai / v2).
- **Control vẽ khác bản đang chạy (`ux_component`):** không có. Ô chọn loại dùng lại style «Cách giao», ô nội dung là `textarea.textarea`, nhãn loại là `.statusChip` — đều đang dùng.

## 8. Điểm người viết tự chốt (chưa hỏi người dùng)

| # | Điểm | Chốt |
|---|------|------|
| 1 | Câu giải thích của từng loại | Ba câu ở mục 6.5, như trên prototype |
| 2 | Việc kiểm tra có giao riêng cho nhiều người không | Không; một việc, một người nhận. Cần nhiều người thì giao nhiều lần |
| 3 | Giao từ vấn đề gửi loại khác «Sửa chữa» | Máy chủ từ chối; form từ vấn đề không có ô loại nên không gặp |
| 4 | Nhãn loại trên chi tiết công việc cho việc cũ | Hiện theo `workType` đã lưu; giá trị lạ thì hiện nguyên chữ |
| 5 | Màu nhãn loại | Một màu trung tính cho cả ba loại; «Khẩn cấp» không tô đỏ để không lẫn với trạng thái quá hạn |
| 6 | Tiêu đề việc «Sửa chữa» / «Khẩn cấp» giao trực tiếp | Như hiện nay (ghép từ hạng mục) |

## 9. Để người làm quyết

- Tên class cho lưới ba cột của ô loại trong `WebRmmsWork/styles.module.css`.
- Tách khối «Nội dung công việc» thành component riêng hay để trong `AssignFormPage`.
- Tên hàm thuần trong `assignForm.ts` cho việc dựng body gửi đi theo loại và thứ tự lý do khóa.
