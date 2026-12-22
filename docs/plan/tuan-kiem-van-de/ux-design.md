# UX design — Tuần kiểm / Tuần đường ↔ Vấn đề và công việc (một luồng, một dữ liệu)

`/ux-design` · 2026-12-21 · Trạng thái: **đã chốt phương án A (Step 4, 21/12)** — chưa code.
Prototype (Design canvas, riêng tư): https://claude.ai/artifact/8fGGemrtfyFbaKFDFqn76d — khung «A», «Ghi sự cố (dùng chung)», «Chi tiết vấn đề + phiếu», «Hub», «Note + Spec».
Step 0 `ux_brainstorm` = brainstorm.

## 1. Yêu cầu

Ghi nhận sự cố, vi phạm hành lang, TNGT, báo khẩn trong ca tuần kiểm (và ca tuần đường) phải đi chung **một luồng và một nguồn dữ liệu** với màn «Vấn đề và công việc». Người dùng đã chốt: **mọi phát hiện luôn tạo một Vấn đề; phiếu gắn vào Vấn đề**.

Căn cứ nghiệp vụ:

- BC chức năng nhiệm vụ tuần kiểm (Khu I), mục IV.9 và VIII: chu trình khép kín Phát hiện → phiếu/biên bản → trách nhiệm → hạn → theo dõi → kiểm tra lại → xác nhận.
- TT 41/2024 PL (sửa bởi TT 72/2025): TNGT và sự cố phải «báo cáo ngay».
- `tuan-kiem-context`: tuần kiểm lập phiếu và xác nhận nhưng không giao việc. Quản lý giao việc.

## 2. Vấn đề hiện tại

| # | Vấn đề | Bằng chứng |
|---|--------|------------|
| 1 | Bảo vệ kết cấu → «Ghi vi phạm» ghi `patrol/findings`, không tạo Vấn đề | `InspectGroupPage.tsx:44-58` |
| 2 | Hư hỏng có 3 lối dùng 2 nguồn dữ liệu (sự cố · phiếu) | `InspectGroupPage.tsx:61-82` |
| 3 | ATGT (tai nạn, điểm tiềm ẩn) ghi phiếu; cùng việc đó bên Tuần đường lại ghi `road-incidents` | `InspectDutyPage.tsx:185`, `PatrolDetailPage.tsx:838-866` |
| 4 | «Tạm dừng» chỉ tạm dừng ca, không ghi sự cố, không báo khẩn | `inspectGroups.ts:34` |
| 5 | Phiếu không lên số «Vấn đề đang mở», bản đồ sự cố, «Giao việc xử lý» | `PatrolFindingEntity` không gắn `IncidentId` khi tạo |
| 6 | Có hai bộ giao việc: phiếu (`AssigneeOrg*/DueAt/WorkOrderId`) và sự cố (`PlatformTaskId`) | Entities |
| 7 | Nhãn «Ghi sự cố» dẫn tới hai form khác nhau: hub Vấn đề → `IncidentCreatePage`; ca Tuần đường → phiếu TCCS 16 | `IssueHubPage.tsx:135`, `PatrolDetailPage.tsx:847` |

## 3. Phương án

- **Chọn A**: giữ lưới 6 ô của «Ca đang kiểm» và chỉ đổi đích. Ô Bảo vệ kết cấu, Hư hỏng, ATGT mở `IncidentCreatePage` với `?sessionId&kind`. Ô «Tạm dừng» đổi thành «Báo khẩn»; Tạm dừng ca chuyển vào menu •••. Thêm hàng «Vấn đề của ca [n]».
- **Bỏ B** (hai nút như hub Vấn đề + danh sách hàng): B phải đổi bố cục màn mà người tuần kiểm đã quen, nên ít được chọn hơn. Luồng dữ liệu của A và B giống nhau.

## 4. Variants (`ux_variants`)

Ca Tuần kiểm · Ca Tuần đường · Hub Vấn đề · Hub Tuần kiểm deep link (`?group=` dùng chung `inspectGroupTarget`).

## 5. Control có sẵn vẽ khác bản đang chạy (`ux_component`)

| Control | Prototype | Bản đang chạy | Chốt |
|---------|-----------|---------------|------|
| Báo khẩn | **Gộp vào form** (chốt 21/12, thay cho phương án sheet riêng). Ô tích «Gửi báo khẩn ngay», tự bật khi chọn TNGT / Nghiêm trọng. Khi tích thì hiện thêm: dòng `urgent.note` · Người nhận thu gọn «4 cấp · tự chọn · Sửa» (mở ra thấy Cấp 1–4 + «Thêm người») · «Nội dung báo khẩn», mặc định lấy mô tả của vấn đề. Loại, vị trí, ảnh dùng của vấn đề. Nút chính đổi thành «Tạo và báo khẩn». Xong hiện ConfirmModal «Đã gửi báo khẩn. Tạm dừng ca?» | Banner gợi ý + nút mở `UrgentReportPage` (phiếu TCCS 16) | `layout`. Form phiếu TCCS 16 giữ banner cũ |
| Biển báo tạm | Ô tích «Đã đặt biển báo tạm». Khi tích thì hiện ô «Nội dung cảnh báo» (bắt buộc, `inspect.duty.warning`) | Màn riêng `InspectDutyPage` `viec/bien-bao-tam` | `layout + nội dung`. Ảnh, lý trình, GPS dùng của form chung |
| TNGT | Khối TNGT đủ field: Thời điểm · Đã báo (CSGT, Công an, Chính quyền) · Số phương tiện · Phương tiện gây nạn và bị nạn · Số người chết · Số người bị thương · Hậu quả với người và xe · Gây ùn tắc · Hiện trường · Thiệt hại kết cấu. Nhãn giữ `inspect.duty.*` | `InspectDutyPage` `viec/bao-tai-nan` | `layout + đủ field` |
| Kiểm tra lại / xác nhận | Thẻ «Phiếu tuần kiểm» trong Chi tiết vấn đề. Thanh đáy: Chưa đạt (trái) · Xác nhận đạt (phải). Cả hai khóa khi chưa có ảnh kiểm tra lại chụp tại chỗ. Gọi cùng API recheck | `FindingDetailPage` `/phat-hien/:sessionId/:findingId` | `layout`. `FindingDetailPage` giữ nguyên và vẫn chạy |
| Ô «Ghi sự cố» TCCS 16 (ca Tuần đường) | Giữ form phiếu TCCS 16. Lưu xong tự tạo Vấn đề và ghi `SourceIncidentId`. Ô «Báo khẩn» cũng tạo Vấn đề | Chỉ ghi `road-incidents` | Tạo Vấn đề + phiếu gắn |

## 6. Mô hình dữ liệu

| Bản ghi | Là gì | Bảng |
|---------|-------|------|
| Vấn đề | Mọi phát hiện trên đường: hư hỏng · vi phạm · TNGT · điểm tiềm ẩn · nghiêm trọng · ngập lụt | `incident/incidents` (SSOT) |
| Báo khẩn | Cờ trên Vấn đề + bản gửi 4 cấp, hạn ≤ 24 giờ | `incident/urgent-reports` + `IncidentId` (mới) |
| Phiếu tuần kiểm | Việc kiểm soát trên một Vấn đề: hạn, kiến nghị, kiểm tra lại, xác nhận | `patrol/findings`, `IncidentId` bắt buộc với phiếu mới |
| Phiếu sự cố TCCS 16 | Hồ sơ chi tiết của TNGT, cháy, sạt lở, ùn tắc | `incident/road-incidents`, `SourceIncidentId` |
| Công việc | Việc Quản lý giao từ Vấn đề | `PlatformTaskId` trên Vấn đề |

Map `findingKind` → loại vấn đề: `vi-pham` → Vi phạm · `hu-hong`/`xuong-cap` → Hư hỏng · `ngap-lut` → Khác: Ngập lụt · `bao-tai-nan` → TNGT · `diem-tiem-an`/`mat-an-toan` → Khác: Điểm tiềm ẩn · `bien-bao-tam` → giữ loại của Vấn đề + cờ biển báo. Segment «Loại vấn đề»: Hư hỏng · Vi phạm · TNGT · Khác → Điểm tiềm ẩn · Nghiêm trọng · Ngập lụt (`choice-segment.md`, `.issueSwitch`).

## 7. Gap BE / API

| Mã | Việc |
|----|------|
| GAP-1 | `IncidentEntity.SessionId` + migration `Schema_*`. Dùng cho «Vấn đề của ca» (hiện đang lọc theo tuyến + km) |
| GAP-2 | Danh mục `IncidentType` thêm mã vi phạm hành lang · TNGT · điểm tiềm ẩn · nghiêm trọng · ngập lụt |
| GAP-3 | `UrgentReport` gắn `IncidentId`. Tạo báo khẩn mà chưa có Vấn đề thì tạo Vấn đề |
| GAP-4 | `GET incident/incidents?sessionId=&pageSize=1` trả total. Chưa có thì hiện «—» |
| GAP-5 | Phiếu cũ không có `IncidentId`: backfill là việc riêng, phải hỏi `convert_cleanup` trước |
| GAP-6 | Tạo `road-incidents` (TCCS 16) thì tạo Vấn đề và ghi `SourceIncidentId` |
| GAP-7 | Hub: count «Báo khẩn đang mở». Chưa có thì hiện «—» |

## 8. Giữ bản cũ (Top 17 #16)

`InspectGroupPage`, `InspectDutyPage` (`bien-bao-tam`, `bao-tai-nan`, `diem-tiem-an`), `FindingDetailPage`, `UrgentReportPage` và mọi endpoint cũ **ở nguyên và vẫn chạy**. Chỉ đổi đích của ô và thêm khối mới. Dọn bản cũ là commit riêng, sau khi hỏi `convert_cleanup`.

## 9. Spec map 1-1

Theo khung «Note + Spec» trên canvas. Mỗi dòng Spec tương ứng một thay đổi code, không sửa ngoài các dòng đó. Các dòng «B · …» trên Spec đã gạch (bỏ).

## 10. Quyết định sau buổi review design (21/12)

**Người dùng chốt:**

| Câu hỏi | Chốt |
|---------|------|
| «Xác nhận đạt» / «Chưa đạt» tác động lên Vấn đề | Đạt → Vấn đề chuyển «Hoàn thành». Chưa đạt → Vấn đề về «Đang xử lý» và công việc mở lại cho đơn vị. Phiếu mới **không** điền bộ giao việc riêng (`AssigneeOrg*`, `DueRuleId`, `RoutedManagerIdsCsv`, `WorkOrderId`): giao việc chỉ qua Vấn đề → `PlatformTaskId`. Việc báo quản lý khi tạo vấn đề giữ như hiện tại |
| Field TNGT lưu ở đâu | Chọn TNGT → tự tạo thêm phiếu `road-incidents` (TCCS 16), ghi `SourceIncidentId` và lưu đủ field ở đó. Không thêm cột TNGT vào bảng incident |
| Thông tin báo khẩn | Gộp vào form (xem §5). Server đặt hạn 24 giờ |

**Quyết định của mình (người làm có thể đổi nếu thấy sai):**

| Câu hỏi | Quyết định |
|---------|------------|
| Một lần lưu có phải một giao dịch không | Có. Thêm một endpoint BE tạo Vấn đề kèm các phần gắn theo (phiếu tuần kiểm, báo khẩn, phiếu TCCS 16) trong một transaction, idempotent theo `ClientRequestId`. Hàng đợi offline giữ một item cho cả cụm |
| Cờ biển báo tạm lưu ở đâu | Thêm 2 cột trên incident: `TempSignPlaced` (bool) và `TempSignWarning` (text), cùng migration với GAP-1 |
| Spec của A | Chỉ làm các dòng của A. Tạm dừng vào menu ••• có sẵn (`useShellHeaderActions`). Không làm hàng «Phiếu · biên bản» (danh sách phiếu vẫn ở `InspectGroupPage`) |
| Ca Tuần đường | Chỉ tạo Vấn đề, **không** có khối phiếu tuần kiểm (tuần đường không lập phiếu, theo `tuan-kiem-context` §6). `SessionId` trỏ cùng bảng `PatrolSession` cho cả hai vai |
