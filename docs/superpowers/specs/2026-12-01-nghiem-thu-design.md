# Thiết kế — Nghiệm thu trên phone (phiếu hiện trường + kỳ tháng)

| | |
|---|---|
| Ngày | 2026-12-01 |
| Trạng thái | Chờ duyệt (đã qua builder check) |
| Prototype đã duyệt | https://claude.ai/artifact/1XAwCRPZuYpkU5XTHGE5s3 (v15; ký số v17) |
| Bản chốt UX | `docs/plan/nghiem-thu/ux-design.md` |
| Căn cứ | TT 41/2024 PL IV Mẫu 01 (sửa TT 72/2025) · BC 257 Khu I · `docs/plan/nghiem-thu-mau/` (MAU-10, CHI-SO, SCHEMA) |

## 1. Vì sao

Khu I dùng RMMS để nghiệm thu: VP I.4 từ 15/11/2026, I.1–I.3 từ 01/12/2026. BC 257 yêu cầu nghiệm thu dựa trên dữ liệu hệ thống và truy xuất được. Màn `/m/nghiem-thu` hiện chỉ có phiếu hiện trường đơn giản, không có kỳ tháng, và hiển thị sai (icon ✓ cứng, chip xám, không thấy phiếu chưa ký). TT41 PL IV yêu cầu hai tầng: phiếu ghi nhận theo §1.1 và nghiệm thu kỳ tháng/quý chấm 100 điểm, tính tỉ lệ thanh toán.

**Thành công:** cán bộ nghiệm thu lập, chấm tiêu chí và ký phiếu tại hiện trường trên phone; hội đồng chấm kỳ tháng, ra điểm trung bình, TTL và biên bản ký trong app; mọi số liệu truy ra phiếu gốc.

## 2. Mục tiêu / không làm / cấm

**Mục tiêu**

1. List theo tháng, nhóm «Cần ký», thẻ không icon, chip kết quả có màu.
2. Tạo phiếu hai loại qua split button: **BDTX** (10 mẫu TT41) và **Công việc** (từ phiếu giao việc đã Kết thúc).
3. Tồn tại: ảnh, hạn 5 ngày (II.B.5), ảnh sau khắc phục, xác nhận theo permission.
4. Kỳ nghiệm thu tháng: hồ sơ kỳ, thành viên (luật 2/3 và 20%), mỗi thành viên chấm 100 điểm, điểm TB, TTL, giảm trừ, ký biên bản.

**Không làm đợt này:** quý (TTL quý = TB 3 tháng — chỉ hiển thị khi đủ 3 kỳ, để đợt sau) · xuất Excel/Word biên bản · offline · iOS/Android native · tính tiền thanh toán (chỉ ra tỉ lệ %).

**Cấm (anti-goal):**

- Phiếu Công việc đổi trạng thái hay ghi đè đánh giá Đạt/Chưa đạt của tuần kiểm trên phiếu giao việc.
- Dùng lại ảnh Kết thúc của đơn vị làm làm ảnh nghiệm thu (UX-DESIGN-10).
- Bịa số liệu (UX-DESIGN-03); hardcode nhãn tiếng Việt (Top 16 #9).
- Xoá / đổi nghĩa endpoint `nghiem-thu` hiện có (CONVERT-KEEP) — chỉ thêm field và endpoint.

## 3. Ràng buộc

- BE: `Linm.RMMS.WebService`, Patrol, route `api/v1/patrol/...`, qua Mobile.Bff `mobile-bff/api/v1`. Không ERP.*.
- Entity mới kế thừa `TenantEntity`, DateTime UTC, mã tự sinh bằng `IIdCodeService.GenerateAsync()`.
- Đổi entity → `dotnet ef migrations add Schema_*` (cặp `.cs` + `.Designer.cs`); seed map loại việc là migration Seed riêng.
- FE: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsNghiemThu/`, token `--rmms-m-*`, nhãn qua lookup + `labelOf`, thanh nút theo `/review-actions-button` (DOCK · TOKEN · PAIR · HOST · DANGER · SPLIT).
- Datetime input: `utcToLocalInputValue()` / `localInputToISOWithOffset()`.

## 4. Phương án đã cân nhắc

| # | Cách | Đánh đổi | Kết quả |
|---|------|----------|---------|
| 1 | Hai tầng Kỳ → Phiếu, cả hai trên phone | Cần entity kỳ + endpoint mới; đúng TT41 và BC 257 | **Chọn** (user, 2026-12-01) |
| 2 | Chỉ phiếu trên phone, kỳ làm trên web ERP | Ít việc phone; nhưng hội đồng chấm tại hiện trường không được, kỳ tách khỏi phiếu | Bỏ |
| 3 | Nhét điểm kỳ vào phiếu hiện có | Không entity mới; nhưng sai mô hình (mỗi thành viên chấm, TB tháng) | Bỏ |

List: chọn A (hoàn tất phiếu dở) + bộ chọn tháng của B; bỏ C (lưới 10 công việc) vì lối tạo đã gom vào split button.

## 5. Thiết kế

### 5.1 Phiếu hiện trường (mở rộng `NghiemThuEntity`)

Thêm field (nullable để phiếu cũ vẫn chạy). Tháng (filter `month=`, kỳ) tính theo `InspectedAt` giờ Việt Nam (UTC+7).

| Field | Ý nghĩa |
|-------|---------|
| `Kind` | `bdtx` (mặc định cho phiếu cũ) \| `cong_viec` |
| `WorkOrderId` | Phiếu giao việc gốc khi `Kind = cong_viec` |
| `PeriodId` | Kỳ chứa phiếu — đóng dấu khi kỳ chuyển `signed` (xem 5.3) |

FE bắt đầu dùng `WorkStartedAt` / `WorkEndedAt` đã có (§1.1 c).

**BDTX (F1 → F5):** chọn mẫu `mau-01..10` → tiêu chí lấy từ `init-data.TemplateTypes[].criteria`. F1 thông tin + ≥ 1 ảnh tại chỗ (camera, `tile`) mới mở «Tiếp». F3 mỗi tiêu chí Đạt / Không đạt / Không áp dụng; Không đạt mở ảnh tồn tại + ghi chú. «Ký nghiệm thu» khoá đến khi chấm hết tiêu chí. F4 **ký số** (5.8) → `status = done`, `signed = true`.

**Công việc (FCV → F3 → F5):**

- Danh sách chọn: phiếu giao việc trạng thái `done` (tuần kiểm đã đánh Đạt), cùng phạm vi đơn vị, chưa có phiếu nghiệm thu `cong_viec` nào. Hiện mã, `WorkType`, tuyến, hạn `DueAt`, ảnh Bắt đầu / Kết thúc.
- Mẫu TT41 lấy từ bảng map `WorkType → mau-xx` (5.4). Không có map → người dùng chọn mẫu tay (bắt buộc).
- Bắt buộc ≥ 1 ảnh nghiệm thu chụp tại chỗ; BE từ chối khi media trùng media Kết thúc của phiếu giao việc.
- Không đổi trạng thái phiếu giao việc. Là một lớp thêm sau đánh giá tuần kiểm.

### 5.2 Tồn tại và xác nhận khắc phục

Entity `NghiemThuDefect` (mỗi tiêu chí Không đạt một dòng): `NghiemThuId`, `CriterionCode`, `Note`, `BeforeMediaIds`, `DueAt`, `AfterMediaIds`, `ConfirmedBy`, `ConfirmedAt`, `Status` (`open` \| `fixed` \| `overdue` tính theo DueAt).

- BE tự sinh defect khi ký: mỗi `NghiemThuScore` có `Verdict = fail` → một defect (ghi chú + ảnh tồn tại lấy từ dòng tiêu chí ở F3). FE không gửi defect riêng.
- `ResultCode` vẫn do người lập chọn ở F3; FE gợi ý `fail` khi có tiêu chí Không đạt. Phiếu cũ không backfill defect.
- `DueAt` = giờ ký + 5 ngày lịch (II.B.5), tính theo giờ Việt Nam. `slaHint` của tiêu chí hiện cạnh hạn để tham khảo, không đổi hạn.

- Ai cũng có quyền xem phiếu thì thấy tồn tại và hạn.
- Ảnh sau: người có `acceptance:write` chụp và thêm qua `POST nghiem-thu/{id}/defects/{defectId}/after-media` (camera, phiếu đã ký vẫn thêm được).
- «Xác nhận đã khắc phục»: chỉ người có permission **`rmms-mobile:acceptance:confirm-fix`**, chỉ mở khi có ≥ 1 ảnh sau. Không có quyền → ẩn nút.
- Thêm permission vào `RmmsMobileRoleCatalog.cs`, `Linm.RMMS.Permission.Job/RmmsPermissionCatalog.cs`, `MobilePerm` FE; không gắn cứng vai.

### 5.3 Kỳ nghiệm thu tháng

Entity mới:

| Entity | Field chính |
|--------|-------------|
| `NghiemThuPeriod` | `Code`, `Year`, `Month`, `ZoneOrgCode`, `VpOrgCode`, `Status` (`draft` → `scoring` → `signed`), `AverageScore`, `PaymentRatio`, `SignedAt` |
| `NghiemThuPeriodMember` | `PeriodId`, `UserCode`, `UserName`, `Side` (`ben_a` \| `tvgs` \| `ben_b`), `SubmittedAt`, `TotalScore`, `Signature`, `SignedAt` |
| `NghiemThuPeriodScore` | `MemberId`, `JobCode`, `Weight`, `ErrorLevel` (0 \| 1 \| 2 \| 3 = ≥3), `Points` |
| `NghiemThuPeriodJob` | `PeriodId`, `TemplateType` (`mau-xx`), `Weight` |

Phạm vi kỳ: một kỳ cho một VP (`VpOrgCode` bắt buộc), unique (`Year`, `Month`, `VpOrgCode`). Phiếu thuộc kỳ = phiếu đã ký, cả hai loại, cùng VP, `InspectedAt` trong tháng — truy vấn lúc đọc; khi kỳ `signed` thì đóng dấu `PeriodId` và khoá danh sách. Phiếu ký sau đó không vào kỳ đã ký. Tạo / sửa / bắt đầu kỳ: `acceptance:write`.

Khung việc (`NghiemThuPeriodJob`): chọn từ 10 mẫu TT41 (`init-data`), nhập trọng số tay ở K1, tổng = 100. Không có giá trị mặc định — 40/20/20/20 trên prototype chỉ là minh hoạ ví dụ 1.

Luật (BE tính, FE hiển thị):

- **K1 mở «Bắt đầu chấm điểm»** khi: số thành viên Bên A + TVGS ≥ 2/3 tổng thành viên; nếu có TVGS thì Bên A ≥ 20% và ≥ 1 người. Tổng trọng số = 100.
- **K2**: điểm mỗi việc = trọng số × hệ số lỗi (0 lỗi 100% · 1 lỗi 75% · 2 lỗi 50% · ≥3 lỗi 25%). Tổng thành viên = Σ.
- **K3**: điểm kỳ = TB điểm các thành viên đã nộp. TTL = điểm/100. Giảm trừ = (1 − TTL) × 100%. Điểm < 50 → «Không thanh toán». «Ký biên bản» khoá đến khi mọi thành viên đã nộp; mỗi thành viên **ký số** (5.8, khung K4); ký hết → `signed`, khoá sửa.
- Hồ sơ kỳ (II.B.4): checklist hiện số phiếu hiện trường trong tháng, số tồn tại mở/đã khắc phục, sổ 08 (`maintenance-work-logs`) của tháng — chỉ đếm và link, không chấm tự động.
- Mọi thành viên (Bên A, TVGS, Bên B) đều có tài khoản RMMS; chọn từ user trong tenant. Mỗi người tự chấm và tự ký trên máy mình — người thao tác phải khớp `UserCode` của thành viên, không chấm/ký hộ.

### 5.4 Bảng map loại việc → mẫu TT41

`NghiemThuWorkTypeMap`: `WorkType` → `TemplateType` (`mau-01..10`). Seed migration riêng từ các `WorkType` đang dùng; phần không chắc để trống (rơi vào chọn tay). Trả kèm trong `init-data`.

### 5.5 API (thêm, không đổi cái cũ)

| Method | Route `api/v1/patrol/...` | Việc |
|--------|---------------------------|------|
| GET | `nghiem-thu?month=YYYY-MM&kind=` | Thêm filter tháng/loại; trả thêm đếm cho dòng tóm tắt |
| GET | `nghiem-thu/work-orders/eligible` | Phiếu giao việc chọn được cho FCV |
| POST/PUT | `nghiem-thu` | Nhận `kind`, `workOrderId`, `defects` |
| POST | `nghiem-thu/{id}/defects/{defectId}/after-media` | Thêm ảnh sau, cần `acceptance:write` |
| POST | `nghiem-thu/{id}/defects/{defectId}/confirm-fix` | Cần `acceptance:confirm-fix` |
| GET/POST | `nghiem-thu/ky` | List / tạo kỳ |
| GET/PUT | `nghiem-thu/ky/{id}` | Chi tiết, sửa hồ sơ + thành viên + khung việc (khi `draft`) |
| POST | `nghiem-thu/ky/{id}/start` | Kiểm luật 2/3 & 20% → `scoring` |
| PUT | `nghiem-thu/ky/{id}/members/{memberId}/scores` | Thành viên chấm / nộp |
| GET | `nghiem-thu/{id}/sign/preview` | Bản chụp nội dung phiếu + `payloadHash` + `hasSignature` + `pinLength` |
| POST | `nghiem-thu/{id}/sign` | Ký số phiếu: `{ pin, reviewed, payloadHash }` |
| GET | `nghiem-thu/ky/{id}/sign/preview` | Bản chụp biên bản kỳ + `payloadHash` |
| POST | `nghiem-thu/ky/{id}/members/{memberId}/sign` | Ký số thành viên: `{ pin, reviewed, payloadHash }`; ký đủ → `signed` |

Mobile.Bff proxy cùng đường.

### 5.6 FE

| Màn | Route | Khung prototype |
|-----|-------|-----------------|
| List (tab Phiếu \| Kỳ, chọn tháng, split Tạo) | `/nghiem-thu` | ListA |
| Phiếu BDTX | `/nghiem-thu/moi?kind=bdtx` · `/nghiem-thu/:id` | F1–F5 |
| Phiếu Công việc | `/nghiem-thu/moi?kind=cong_viec` | FCV → F3–F5 |
| Kỳ | `/nghiem-thu/ky/:id` | K1–K4 |

- Split button nhớ loại lần trước (localStorage theo user).
- Bóc `NghiemThuFormPage.tsx` (1005 dòng) thành các bước theo khung; không copy markup giữa BDTX và Công việc — chung F3–F5, khác bước đầu.
- Control theo prototype (`ux_component` = layout hết): ô tìm + nút lọc, split button, ảnh `tile` camera, vị trí `icon`, ký số (F4 / K4) thay `SignaturePad`, thẻ không icon.
- Màu chữ phụ `#636366` (thêm token mới, không sửa `--rmms-m-muted`).

### 5.8 Ký số (thay ký tay)

Dùng đúng cơ chế ký của `giam-sat/tk-gs-td` (`PatrolSignBookService`, `SuperviseSignSheet.tsx`):

- Chữ ký đăng ký một lần ở `/toi/chu-ky` (`PatrolUserSignatureEntity`: ảnh chữ ký + PIN băm). Chưa đăng ký → hiện link «Đăng ký chữ ký», nút chính thành «Đăng ký chữ ký».
- Màn ký: tóm tắt nội dung → tick **«Đã rà soát toàn bộ dữ liệu» \*** → **Mã ký \*** (`SignPinPad`, độ dài `pinLength`) → đúng mã thì hiện chữ ký đã đăng ký → thanh đáy **Hủy | Lưu ký**. Khoá «Lưu ký» khi chưa tick hoặc mã sai, kèm một dòng lý do.
- BE: `preview` trả `payloadHash` (SHA-256 bản chụp nội dung); `sign` kiểm PIN bằng `PatrolSignPin.Verify`, so `payloadHash` (nội dung đổi sau khi xem → từ chối, phải xem lại), lưu bản chụp JSON + hash + ảnh chữ ký + người/giờ ký. Không nhận ảnh ký tay từ client.
- Phiếu: lưu vào `NghiemThu` (`Signature` = ảnh chữ ký đã đăng ký, `SignedByName`, `SignedAt`) + cột mới `SignPayloadJson`, `SignPayloadHash`. Kỳ: cùng các cột trên `NghiemThuPeriodMember`.
- Không có «Ký mọi ca chưa ký…» (ký gộp) ở đợt này — mỗi phiếu ký riêng.
- Tách phần dùng chung khỏi `WebRmmsSupervise` (khối rà soát + mã ký + hiện chữ ký) thành component chung trong MFE, `SuperviseSignSheet` dùng lại; không copy markup. Phía BE tách phần kiểm PIN / lấy chữ ký thành service dùng chung, giữ nguyên endpoint `sign-book` (CONVERT-KEEP).
- `SignaturePad.tsx` của nghiệm thu không dùng nữa trên luồng mới; giữ file, dọn ở commit riêng khi user xác nhận.

### 5.7 Context phải sửa cùng lúc

- `docs/context/features/web-rmms-cam-nghiem-thu.md`: bỏ «cấm route mới» (cho `/nghiem-thu/ky/:id`), bỏ «chấm kỳ 100 điểm trên form này» khỏi danh sách cấm, ghi permission `confirm-fix`.
- `docs/context/features/nghiem-thu.md`: bỏ dòng «cấm gộp maintenance WO», thêm `Kind` và entity kỳ.

## 6. Quyết định của người dùng

- Cách 1 (hai tầng, cả trên phone), chấp nhận entity/endpoint mới.
- List = A + chọn tháng; không icon ✓/✗.
- Split button Công việc | BDTX; tiêu chí Công việc theo map loại việc → 10 mẫu TT41.
- Xác nhận khắc phục theo permission; ảnh sau do người có `acceptance:write` thêm.
- Phiếu Công việc chỉ lập sau khi tuần kiểm đánh Đạt (`done`).
- Thành viên kỳ đều có tài khoản, tự chấm, tự ký.
- Duyệt prototype v15.
- Ký phiếu và ký biên bản kỳ = **ký số** như `giam-sat/tk-gs-td` (prototype v17: F4, K4).

## 7. Để builder quyết (gọi của mình, có thể sửa)

- **Tab đáy sáng**: theo mục menu shell chứa `/m/nghiem-thu` (sửa lỗi #9 bằng cách lấy đúng mục đó, không đặt cứng).
- Bên B chấm điểm trong app như thành viên khác (TT41 II.B: mọi thành viên chấm).
- `overdue` tính lúc đọc, không cần job.
- Defect sinh tự động khi ký; hạn 5 ngày lịch giờ VN; tháng theo `InspectedAt` giờ VN.
- Kỳ theo VP, unique tháng + VP; phiếu vào kỳ theo truy vấn, đóng dấu khi ký kỳ; khung việc chọn từ 10 mẫu, không trọng số mặc định.
- Phạm vi phiếu giao việc chọn được: dùng data scope tuần kiểm hiện có của người gọi (như list phiếu giao việc), không thêm cột org vào `WorkOrderEntity`.
- Mã kỳ: `IIdCodeService` prefix `NTK`.
- Thứ tự giao: phiếu (5.1, 5.2, 5.4) trước, kỳ (5.3) sau — 15/11 và 01/12 đã go-live phiếu.
