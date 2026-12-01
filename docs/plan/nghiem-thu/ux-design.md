# UX design — Nghiệm thu (phone web `/m/nghiem-thu`)

| | |
|---|---|
| Ngày chốt | 2026-12-01 |
| Prototype | https://claude.ai/artifact/1XAwCRPZuYpkU5XTHGE5s3 (v17) |
| App | `MFE-Source/Linm.Web.RMMS.Mobile` · `src/pages/WebRmmsNghiemThu/` |
| BE | `Linm.RMMS.WebService` · Patrol `api/v1/patrol/nghiem-thu` · Mobile.Bff `:5202` |
| Căn cứ | TT 41/2024 PL IV Mẫu 01 (sửa bởi TT 72/2025) · BC 257 Khu I (13/11/2026) · `docs/plan/nghiem-thu-mau/` |
| Thiết kế | `docs/superpowers/specs/2026-12-01-nghiem-thu-design.md` |

## 1. Vấn đề màn hiện tại (khung «Main»)

1. Icon ✓ xanh cứng trên mọi thẻ, kể cả phiếu Không đạt.
2. Chip kết quả xám (`chipMuted`), Không đạt không nổi.
3. Thẻ không hiện ngày nghiệm thu (`inspectedAt`).
4. Vị trí hiện toạ độ thô thay vì tuyến · Km.
5. Phiếu «Chưa ký» lẫn trong danh sách, không có nhóm cần làm.
6. Ô tìm kiếm + nhãn + nút chiếm ba dòng, không có bộ lọc.
7. Hai lối Tạo (nút đáy + chỗ khác) trùng nhau.
8. Km dài tràn dòng.
9. Tab đáy sáng sai mục.

## 2. Phương án

| Khung | Nội dung | Kết quả |
|-------|----------|---------|
| ListA | Hoàn tất phiếu dở: nhóm «Cần ký» lên đầu | **Chọn**, ghép bộ chọn tháng của B |
| ListB | Rà theo kỳ: điều hướng tháng, ô đếm, chip lọc, nhóm theo ngày | Bỏ phần còn lại — nặng cho người đi hiện trường; chỉ lấy bộ chọn tháng |
| ListC | Lập nhanh: hero + lưới 10 công việc | Bỏ — lối tạo đã gom vào split button |

**Đã chốt:**

- List = A + chọn tháng (dòng đếm «n phiếu · n Không đạt · n chưa ký»). Tab «Phiếu hiện trường | Kỳ nghiệm thu». Thẻ **không** icon ✓/✗, chỉ chip kết quả (màu theo kết quả) + trạng thái + «Chưa ký».
- Tạo = **split button** thanh đáy (**GAP-ACT-SPLIT-01**): phần chính tạo loại dùng lần trước, ▾ mở bottom sheet **Công việc | BDTX**. Bỏ nút + header.
- BDTX: F1 (thông tin §1.1 a–d, ảnh) → F2 → F3 (tiêu chí theo mẫu, tồn tại) → F4 (ký) → F5 (đã ký, tồn tại hạn 5 ngày).
- Công việc: FCV (chọn phiếu giao việc đã Kết thúc, map loại việc → mẫu TT41, ảnh nghiệm thu tại chỗ khác ảnh Kết thúc) → F3 → F4 → F5.
- Kỳ: K1 (hồ sơ kỳ + thành viên, luật 2/3 & 20%) → K2 (thành viên chấm 100 điểm theo mức lỗi) → K3 (điểm TB, TTL, giảm trừ, <50 không thanh toán) → K4 (ký số biên bản).
- **Ký = ký số** (F4 phiếu, K4 biên bản kỳ), dùng chữ ký đăng ký ở `/toi/chu-ky` + mã ký, như `giam-sat/tk-gs-td`.
- **Xác nhận đã khắc phục** (F5): theo permission mới `rmms-mobile:acceptance:confirm-fix`, không gắn cứng vai. Không có quyền → nút ẩn, chỉ xem.

## 3. Variants

Một view `WebRmmsNghiemThu` cho phone web. Quyền: `acceptance:write` lập/sửa/ký · `acceptance:read` chỉ xem · `acceptance:confirm-fix` xác nhận khắc phục. Không iOS/Android ở đợt này.

## 4. Control khác bản đang chạy (`ux_component`)

User approve prototype 2026-12-01 → tất cả **`layout`**.

| Control | Bản đang chạy | Prototype | Chọn |
|---------|---------------|-----------|------|
| Tìm kiếm | Nhãn + input + nút, 3 dòng | Một ô tìm + nút lọc | layout |
| Nút Tạo | Nút đáy đơn + header | Split button + bottom sheet | layout |
| Ảnh | Ảnh trong form | `image_layout` = `tile`, chỉ camera | layout |
| Vị trí | Toạ độ thô | `location_layout` = `icon` | layout |
| Ký | `SignaturePad` ký tay | **Ký số** như `giam-sat/tk-gs-td`: rà soát \* + mã ký \* + chữ ký đã đăng ký · Hủy \| Lưu ký (F4, K4) | layout |
| Thẻ list | Icon ✓ + chip xám | Không icon, chip màu kết quả | layout |

## 5. Gap dữ liệu

| Gap | Cần |
|-----|-----|
| Loại phiếu | `kind` = `bdtx` \| `cong_viec` trên `NghiemThu` |
| Liên kết phiếu giao việc | `workOrderId` (nullable) |
| Map loại việc → mẫu | Bảng cấu hình `loại việc → mau-01..10` |
| Tồn tại | Ảnh tồn tại, hạn khắc phục, ảnh sau, người/giờ xác nhận |
| Kỳ | Entity kỳ + thành viên + điểm thành viên + biên bản |
| Thời gian §1.1 c | FE chưa dùng `workStartedAt/EndedAt` (DTO đã có) |

## 6. Ghi chú

- Màu chữ phụ dùng `#636366` (token `--rmms-m-muted` #8e8e93 không đạt 4.5:1) — đề xuất thêm token.
- Số điểm kỳ trên prototype là minh hoạ (ví dụ 1 của TT41), không phải dữ liệu thật.

## Triển khai phần 1

Lệch so với prototype / mục mở (chủ sở hữu quyết, chưa tự quyết):

1. Tab đáy chưa sáng đúng cho `/nghiem-thu` (lỗi #9): `tabOn` của shell sáng «Tuần đường» ở chế độ mặc định.
2. Quyền `rmms-mobile:acceptance:confirm-fix` chưa cấp cho gói Auth nào.
3. Seed bảng map loại việc → mẫu chưa có (đang chọn mẫu thủ công).
4. Đã bỏ khỏi form: người thực hiện, khu vực, ghi chú, ô nhập inspectedAt, liên kết RO.
5. Chọn mẫu dùng native select (chưa hỏi `choice_control`).
6. Dòng vị trí ghim nằm trong thẻ ảnh (khác prototype).
7. Chưa chạy duyệt trình duyệt (browser walk not run) — so khung ListA/F1–F5/FCV chưa thực hiện.
