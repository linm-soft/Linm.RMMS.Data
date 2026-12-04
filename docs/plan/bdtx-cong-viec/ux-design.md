# UX design — BDTX định kỳ trong Công việc (web mobile)

> **Skill:** `/ux-design` Step 4 · **Ngày chốt:** 2026-12-03
> **Prototype:** https://claude.ai/artifact/DAahdBpdv1iyDuwgRqTqcC (khung «Đã chốt — …»)
> **App:** `MFE-Source/Linm.Web.RMMS.Mobile` · `pages/WebRmmsWork` · `pages/WebRmmsMntProgress`
> **Context liên quan:** `context/features/maintenance.md` · `csdl-so-08.md` · `web-rmms-giao-viec-ql-hat.md` · `web-rmms-ph-plan-z*-routine.md`

## 1. Vấn đề hiện tại

| # | Vấn đề | Bằng chứng |
|---|--------|------------|
| 1 | Không tạo được việc BDTX định kỳ (cắt cỏ, vệ sinh…). Giao việc bắt buộc có sự cố hoặc báo cáo ca | `AssignFormPage.tsx` `sourceOk = Boolean(incidentId \|\| reportId)` |
| 2 | Mọi việc là `workType: 'repair'` | `AssignFormPage.tsx` |
| 3 | Danh mục hạng mục là loại hư hỏng, không phải hạng mục BDTX | `tt41HangMuc.ts` |
| 4 | Thẻ chi tiết có khối «Thông tin vấn đề», trống với việc không có sự cố | `WorkDetailPage.tsx` |

## 2. Căn cứ nghiệp vụ (TT41/2024)

| Quyết định | Căn cứ |
|------------|--------|
| BDTX là việc định kỳ theo hợp đồng, không cần sự cố | PL IV mẫu 01 mục 1.2.1 (10 hạng mục ghi chép) · Báo cáo nhiệm vụ tuần đường Khu I mục II.3 |
| Mỗi lần làm = một việc = một dòng Sổ 08 | PL IV mẫu 01 mục 1.1: ghi ngay sau khi xong từng công việc |
| Chỉ đơn vị BDTX tạo việc BDTX | Báo cáo Khu I mục II.3, V · PL IV mục II.A.2c (giám sát chỉ lập tồn tại, yêu cầu khắc phục) |
| Kết thúc → ghi Sổ 08 ngay, không duyệt từng việc | Điều 11 khoản 1 · PL IV mục II.A.2d–e (giám sát ≥ 1 lần/tuần, nghiệm thu tháng/quý) |
| Khối lượng chỉ cho Hót sụt hoặc hợp đồng theo khối lượng | PL IV mục 1.2.1 (7) · PL IV mục I.C |
| Dòng kế hoạch = dòng «I.1 Bảo dưỡng» theo tuyến / gói, không chia đợt | Điều 9 · PL III mẫu 01. TT41 không quy định tần suất |
| Quyền cập nhật = người thực hiện; người giao / Tuần kiểm chỉ xem | Báo cáo Khu I mục V · Báo cáo chức năng tuần kiểm |

## 3. Phương án

| Màn | Đã chọn | Bỏ + lý do |
|-----|---------|------------|
| Danh sách `/cong-viec` | **Mix A + B**: trên cùng tìm kiếm · chip trạng thái (Tất cả TT · Chờ xử lý · Đang xử lý · Đã hoàn thành · Quá hạn) · dòng «Tạo việc BDTX»; dưới là hai mục «Việc được giao» \| «BDTX theo kế hoạch». Mục kế hoạch nhóm theo dòng kế hoạch (tuyến / gói), hiện «n việc · m đã xong», nút «+ Tạo việc cho dòng này» | A riêng (chip Loại việc): không thấy việc theo kế hoạch. B riêng: mất tìm kiếm và chip ở trên. Thanh «x/… đợt»: TT41 không có số đợt để so |
| Tạo việc BDTX | Form full-page. Checkbox «Bảo dưỡng theo kế hoạch» (mặc định tích) → SearchInput dòng kế hoạch → tự điền tuyến, đoạn Km (Km sửa được trong đoạn). Hạng mục SearchInput. Khối lượng chỉ hiện khi Hót sụt. Người thực hiện mặc định «Tôi». Nút «Tạo việc» khóa khi tích mà chưa chọn dòng | — |
| Chi tiết làm việc | **Một màn** gộp chi tiết + tiến độ, thanh nút đáy. Luồng: Bắt đầu (bắt buộc ảnh trước + GPS) → Đang làm («Cập nhật tiến độ» phụ trái + «Kết thúc» chính phải) → Kết thúc (bắt buộc ảnh sau + «Kết quả chủ yếu») → Ghi Sổ 08. Xong: ảnh trước / sau cạnh nhau | Chờ Tuần kiểm xác nhận từng việc: trái TT41 (nghiệm thu gộp tháng/quý) |

Vai: người giao chỉ xem + «Trao đổi». Tuần kiểm chỉ xem; việc đã xong có nút «Ghi tồn tại (Sổ phát hiện)».

## 4. `{Variants}`

| Variant | Áp |
|---------|----|
| Việc BDTX (`workType` BDTX) | Toàn bộ thiết kế mới ở §3 |
| Việc sửa chữa từ sự cố | Giữ luồng hiện tại (hai màn, có bước Tuần kiểm đánh giá) |
| Platform | Web mobile `Linm.Web.RMMS.Mobile` (phone 390–430px) |

## 5. Control ↔ `layout` / `current` (`ux_component`)

| Control | Prototype | Đang chạy | Chốt | Cách code |
|---------|-----------|-----------|------|-----------|
| Stepper | 4 chấm tròn + nhãn (Bắt đầu · Đang làm · Kết thúc · Ghi Sổ 08) | 4 thanh ngang + «Bước x/4 · …» (`MntProgressPage` `styles.stepper`) | **layout** | Thêm variant cho stepper; việc sửa chữa giữ kiểu cũ |
| Bố cục chi tiết + tiến độ | Một màn, thanh nút đáy | Hai màn `/cong-viec/:id` + `/cong-viec/tien-do` | **layout** | Chỉ việc BDTX gộp một màn; việc sửa chữa giữ hai màn. Route cũ giữ nguyên (CONVERT-KEEP) |
| Định vị khi chụp | Một dòng icon «Đã có vị trí» dưới ô ảnh | Thẻ «Định vị» riêng (`GpsState` · Ghim vị trí · lỗi quyền) | **layout** | Thu gọn thành một dòng; chạm mở chi tiết vị trí. Vẫn giữ báo lỗi quyền (`GeoPermissionError`) |
| Ô ảnh | `tile`, chụp tại chỗ | `RouteCaptureControl` `shutterLayout="tile"` `photoOnly` | không khác | Dùng lại control |
| Hạng mục BDTX | SearchInput | SearchInput (form giao việc, có «thêm mới») | **SearchInput** | Tắt «thêm mới»; nguồn = catalog BDTX (`bdtxItemsForAsset` trong `incidentChecklist.ts`) |
| Dòng kế hoạch | SearchInput | — (mới) | **SearchInput** | Chờ API kế hoạch năm |
| Checkbox «Bảo dưỡng theo kế hoạch» | Checkbox + mô tả | — (mới) | mới | — |

## 6. Gap

| ID | Gap | Ghi chú |
|----|-----|---------|
| GAP-BDTX-01 | Chưa có entity / API kế hoạch năm (dòng I.1 Bảo dưỡng). Hub `/cuc/ke-hoach` nút BDTX đang «Chưa có màn hình» | Màn tạo kế hoạch năm = việc riêng. Ô tìm kế hoạch chưa có nguồn |
| GAP-BDTX-02 | `workType` chưa có giá trị BDTX (đang repair / inspect / emergency) | BE + enum |
| GAP-BDTX-03 | `WorkOrderDto` thiếu `planLineId`, hạng mục BDTX, khối lượng, đơn vị, kết quả chủ yếu | BE |
| GAP-BDTX-04 | Việc xong chưa tự ghi Sổ 08 (`maintenance-work-logs`) | BE |
| GAP-BDTX-05 | Chưa có trường loại hợp đồng (chất lượng / khối lượng thực tế) | Quyết định hiện ô khối lượng |
| GAP-BDTX-06 | Quyền tạo việc BDTX chỉ cho đơn vị BDTX: chưa có mã quyền riêng | `rmmsMobilePerm` |
| GAP-BDTX-07 | Tab BDTX trên form tạo sự cố vẫn là đường ghi BDTX thứ hai | Giữ nguyên (CONVERT-KEEP); gộp hay bỏ cần AskQuestion `convert_cleanup` |
