# UX design — Form Giao việc: tạo việc từ sự cố → công việc

> **Skill:** `/ux-design` Step 4 · **Ngày chốt:** 2026-12-11 (user «approved» khung A)
> **Prototype:** https://claude.ai/artifact/N8vPRimtqrU3kXxvraf13C — khung «A — Tạo việc từ sự cố → công việc» + khung «Spec · căn cứ tài liệu · gap»
> **App:** `MFE-Source/Linm.Web.RMMS.Mobile` · `src/pages/WebRmmsWork/AssignFormPage.tsx` · route `/cong-viec?mode=assign&incidentId=…`
> **BE:** `Linm.RMMS.WebService` · `Domains/Maintenance` (work-orders, damage-names) · `Domains/Incident` (checklist) · `Domains/Integration` (users)
> **Context:** `context/features/web-rmms-giao-viec-ql-hat.md` · `quan-ly-context.md` · `plan/ky-11-19/PLAN-CHANGE.md` W2-04 / W2-05 / W2-06
> **Trạng thái implement (2026-12-11):** đã code đủ 8 task code của `PLAN-assign-form.md` (BE + FE), **chưa commit**, **chưa chạy thử trên trình duyệt**, migration `Schema_AssignFormChecks` chưa áp vào DB. Chưa phát hành. Xem § 8 và «Còn mở sau khi implement».
> **File cùng thư mục:** `ux-design.md` là màn Cập nhật trạng thái (chốt 28/11), không đổi.

## 1. Vấn đề màn hiện tại

| # | Vấn đề | Bằng chứng |
|---|--------|------------|
| 1 | Nguồn chỉ là dòng «Sự cố {mã}», không thấy ảnh, mô tả, vị trí | `AssignFormPage.tsx:309-315` |
| 2 | «Đơn vị bảo dưỡng» gõ tự do, người nhận không gắn đơn vị, Hạt trưởng tự giao cho mình được | `AssignFormPage.tsx:356-366` · Báo cáo Khu II 19/11 mục II.4 |
| 3 | Hạng mục mặc định «Vá ổ gà» dù sự cố là loại gì | `AssignFormPage.tsx:66-67` |
| 4 | Hạn tính từ lúc mở form, 17:00, một số ngày cho mỗi hạng mục | `tt41HangMuc.ts:9-30` |
| 5 | Gợi ý dưới ô hạn là chữ nội bộ «Không dùng SLA 24h» | `AssignFormPage.tsx:422-428` |
| 6 | Tuyến, lý trình đã có trên sự cố vẫn là ô nhập | `AssignFormPage.tsx:436-447` · Khu II mục II.5 |
| 7 | Thiếu ô chỉ báo bằng toast sau khi bấm, nút «Giao» không khóa | `AssignFormPage.tsx:208-214` |

## 2. Căn cứ tài liệu

| Quyết định | Căn cứ |
|------------|--------|
| Người giao: Hạt trưởng, Hạt phó giao cho tổ, đơn vị. Ai được mở form do hệ thống phân quyền | Báo cáo đánh giá RMMS 05/11/2026 mục 4 · user 11/12 «hệ thống sẽ phân quyền» |
| Không để người giao tự nhận; người nhận gắn tổ, đơn vị | Báo cáo Khu II 19/11/2026 mục II.4, kiến nghị 3 |
| Không nhập lại lý trình, hạng mục đã có | Báo cáo Khu II 19/11/2026 mục II.5 |
| Hạn theo bảng thời gian cho phép khắc phục; mốc tính là lúc phát hiện | TT41/2024 Phụ lục IV Mẫu số 01 (TT72/2025 thay bằng Mẫu số 05 Phụ lục III) |
| Nối phát hiện → giao việc → tiếp nhận → xác nhận | Báo cáo Khu I 13/11/2026 mục III.2, kiến nghị 3 |

## 3. Phương án

**Đã chọn: A — một trang, tạo việc từ sự cố.**

| Khối | Nội dung |
|------|----------|
| 1 · Sự cố cần xử lý | Thẻ `IncidentListCard` (ảnh, tiêu đề, loại vấn đề · mã, tuyến · Km, lúc phát hiện · người báo). «Sửa tuyến, lý trình» mở `RouteChainageField` |
| 2 · Cách giao | «Giao chung» (mặc định) \| «Giao riêng từng hạng mục». Chỉ hiện khi sự cố có từ 2 dòng kiểm tra |
| 3 · Hạng mục cần làm | Mỗi dòng kiểm tra của sự cố (`IncidentDto.checks[]`) một thẻ: Hạng mục (điền sẵn seed của cặp loại vấn đề + dòng kiểm tra) · Trường hợp (khi seed có nhiều mức) · Thời gian cho phép |
| 4 · Hạn và người nhận | Hạn = lúc phát hiện + thời gian cho phép, sửa được. Người nhận → Tổ/Đơn vị bảo dưỡng tự hiện. Giao chung: một khối. Giao riêng: khối này nằm trong từng thẻ hạng mục |
| Ghi chú · thanh nút | Dòng lý do khóa trên thanh nút. «Hủy» (phụ, trái) · «Giao việc» / «Giao {n} việc» (chính, phải), khóa khi thiếu |

Luật đã chốt với user (11/12):

1. Nhãn ô đơn vị: **«Tổ/Đơn vị bảo dưỡng»**.
2. Chọn **Người nhận** → ô Tổ/Đơn vị tự hiện theo phòng ban của nhân sự. Ô này là SearchInput, danh sách là phòng ban của nhân sự người giao quản lý.
3. **Hạng mục không mặc định «Vá ổ gà»**. Mặc định sinh một seed cho mỗi cặp (loại vấn đề, dòng kiểm tra) user đã chọn ở sự cố. User vẫn thêm bản ghi được.
4. Cho **giao chung hoặc giao riêng** theo từng dòng kiểm tra. Mặc định giao chung.

Quyết định của người thiết kế, user chưa phản đối khi duyệt:

- Giao chung lấy hạn **sớm nhất** trong các hạng mục.
- Tên seed = tên mục TT41 khi có (Ổ gà → «Vá ổ gà»), còn lại = tên dòng kiểm tra.
- Cặp chưa có mục TT41 vẫn seed, không gắn thời gian; người giao nhập hạn.
- Bản ghi user thêm gắn vào cặp đang mở, không có thời gian cho phép.
- Dòng kiểm tra nhóm «BDTX» không seed ở đây (đã có luồng tạo việc BDTX, `plan/bdtx-cong-viec/ux-design.md`).

**Bỏ / chưa chốt:**

| Phương án | Lý do |
|-----------|-------|
| B — sheet giao nhanh trên phiếu sự cố | User không chọn; chưa theo luật 1–4. Không implement |
| Nhánh Tuần kiểm, Văn phòng giao cho đơn vị bảo dưỡng | Có căn cứ (TT41 PL IV II.A.2c) nhưng lệch `quan-ly-context` QL-GV-04. User chưa chốt. Không implement |
| Bốn chip «Nhóm công việc» theo TT41 | Thay bằng thẻ theo dòng kiểm tra của sự cố |
| Lối vào (hàng «Giao việc xử lý» → `/van-de` đã lọc; link Yêu cầu kiểm tra kèm nguồn) | Có vẽ, user chưa duyệt riêng. Để đợt sau |

## 4. `{Variants}`

| Variant | Áp |
|---------|----|
| Giao việc từ sự cố (`?incidentId=`) | Toàn bộ thiết kế §3 |
| Giao việc từ báo cáo ca (`?reportId=`) | Cùng form; không có dòng kiểm tra → một thẻ hạng mục trống, người giao chọn. Không có «Cách giao» |
| Platform | Web mobile `Linm.Web.RMMS.Mobile` (390–430px). Không iOS / Android |

## 5. Control ↔ `layout` / `current` (`ux_component`)

| Control | Prototype | Đang chạy | Chốt | Cách code |
|---------|-----------|-----------|------|-----------|
| Ô Hạng mục | Tìm · thêm bản ghi · xóa, giá trị đầu = seed | `DamageNameField` (tìm · thêm · xóa), mặc định `TT41_DEFAULT` | **current** + giá trị đầu mới | Giữ component; thêm lọc theo (loại tài sản, dòng kiểm tra) qua prop, màn khác không đổi |
| Ô Tổ/Đơn vị bảo dưỡng | SearchInput tự điền | `<input>` gõ tự do | **layout** (user chốt) | SearchInput phòng ban |
| Ô Người nhận | SearchInput, dòng có chức danh · phòng ban | `SearchInput` `USER_LOOKUP_CONFIG` (mã · tên) | **layout** | Config mới cho form này; `USER_LOOKUP_CONFIG` giữ nguyên cho màn khác |
| Ô chọn Cách giao | Hai ô radio | Kiểu «Đã xác định / Chưa xác định» màn Vấn đề | dùng lại | Dùng class / component có sẵn của màn Vấn đề |
| Tuyến, lý trình | Gấp trong thẻ sự cố, mở khi «Sửa» | `RouteChainageField mode="span"` luôn mở | **layout** | Bọc component hiện có, không sửa bên trong |
| Thẻ sự cố | `IncidentListCard` | Dòng chữ `scopeNote` | **layout** | Dùng lại thẻ chung |
| Thanh nút | Hai nút một hàng, khóa khi thiếu | `.formActions` hai nút, không khóa | **layout** | Thêm `disabled` + dòng lý do |

## 6. Spec

Bảng Spec đầy đủ (section · markup / class · lookup key · testid · loại đổi) ở khung «Spec» trên canvas. Implement map 1-1 theo bảng đó.

## 7. Seed đề xuất — (loại vấn đề, dòng kiểm tra) → hạng mục + thời gian (TT41 bảng A)

Nguồn dòng kiểm tra: `IncidentChecklistRules.Catalog`. Thời gian chép nguyên văn TT41 Phụ lục IV.

| Loại tài sản | Dòng kiểm tra (mã) | Hạng mục TT41 | Thời gian cho phép | Ghi chú |
|--------------|--------------------|---------------|--------------------|---------|
| Mặt đường | Ổ gà (pav-1) | 2.1.1 Vá ổ gà | 03 ngày cấp I, II · 05 ngày cấp III–VI | |
| Mặt đường | Nứt dọc / ngang (pav-2) | 2.1.2 Vết nứt đơn lẻ | 07 ngày mùa mưa · 14 ngày mùa khô | |
| Mặt đường | Lún · sóng (pav-5) · Bong tróc mặt (pav-3) | 2.1.4 Lún lõm, đẩy trồi, bong tróc | không quá 10 ngày | |
| Mặt đường · Vạch sơn | pav-4 · rm-1 · rm-2 | 3.2 Vạch sơn, gờ giảm tốc | sơn dặm trong 28 ngày | |
| Cầu | Khe co giãn (br-1) | 5.3 a | 01 ngày | |
| Cầu | Gối / dầm (br-3) | 5.3 b | 05 ngày | |
| Cầu | Thoát nước mặt cầu (br-4) | 5.4 Mặt cầu, đường đầu cầu | 02 ngày | **Cần xác nhận** |
| Cầu | Lan can (br-2) | 5.1 / 5.2 | khắc phục hoặc báo cáo trong 07 ngày | **Cần xác nhận** |
| Hầm | tun-* (10 dòng) | 5.8 Hầm đường bộ | 05 ngày | |
| Cống ngang | cx-1 · cx-4 | 4.6 tắc nghẽn | 01 ngày mùa mưa · 07 ngày mùa khô | |
| Cống ngang | cx-2 · cx-3 | 4.6 hư hỏng | 14 ngày | |
| Rãnh dọc | di-2 | 4.4 / 4.5 tắc nghẽn | 01 ngày mùa mưa · 07 ngày mùa khô | |
| Rãnh dọc | di-1 · di-3 | 4.5 hư hỏng, sạt lở | 07 ngày | **Cần xác nhận** (rãnh gia cố hư hỏng lớn: 14 ngày) |
| Biển báo · Giá long môn | ts-1…3 · gs-1, gs-2 | 3.1 Biển báo | 01 ngày biển cấm, hiệu lệnh · 03 ngày biển khác | |
| Cọc tiêu · Cột Km · Mốc | de-* · km-* · bd-1 · lr-2 | 3.3 | sửa chữa, thay thế trong 07 ngày | |
| Hộ lan | gr-1…3 | 3.4 | khắc phục hoặc báo cáo trong 05 ngày | |
| Đinh phản quang · Chống chói · Gương cầu lồi | rs-* · ag-* · cm-* | 3.6 | khắc phục hoặc báo cáo trong 05 ngày | |
| Dải phân cách · Đảo giao thông | md-* · ti-* | 3.7 | khắc phục hoặc báo cáo trong 03 ngày | |
| Chiếu sáng · Đèn tín hiệu | lt-1 · tl-1 | 3.9 a Bóng đèn hỏng | 02 ngày | |
| Chiếu sáng · Đèn tín hiệu | lt-3 · tl-2 · lt-2 | 3.9 b Cột đèn, cần đèn | khắc phục hoặc báo cáo trong 07 ngày | lt-2 Tủ hỏng: **cần xác nhận** |
| Lề đường | sh-1 | 4.3 | 14 ngày | |
| Gia cố mái taluy | sp-1 | 4.1 | 01 ngày mùa mưa · 03 ngày mùa khô · ách tắc 06 giờ | |
| Kè, tường chắn | rt-1…3 · sp-2 | 5.6 | khắc phục hoặc báo cáo trong 07 ngày | |
| Nhà Hạt | nh-1 | 5.9 | hư hỏng nhỏ trong 7 ngày | |
| Hành lang, mốc lộ giới | bd-2 · lr-1 · gn-2 · ru-1 | 1.4 Bảo vệ kết cấu hạ tầng | 15 ngày kể từ ngày có thông báo | Việc quản lý |
| Chưa có mục TT41 | up-* · cc-* · gn-1 · sh-2 · ic-* · bs-* · bp-* · rx-* · to-* · fe-* · ra-* · em-* · nh-2 · unk-* | tên = tên dòng kiểm tra | không gắn | Người giao nhập hạn |

Đường cao tốc dùng bảng B của Phụ lục IV (hạn khác), cần seed riêng — chưa làm trong đợt này.

## 8. Gap dữ liệu / API

| ID | Gap | Cần | Đã làm |
|----|-----|-----|--------|
| GAP-GV-F-01 | `maintenance/damage-names` là danh sách phẳng | Thêm khóa (loại tài sản, mã dòng kiểm tra), thời gian cho phép (các mức), cờ seed. Seed theo §7 | Task 1 (`AssignSeedRules`, seed + tên + mức thời gian trong code) · Task 2 (cột `LineCode` trên `rmms_damage_names`, `damage-names` nhận `lineCode`) · Task 6 (`DamageNameField` prop `lineCode`) · **D1** (seed nằm trong code, không ghi bảng), **D7** (dòng «Cần xác nhận» dùng giá trị đề xuất). Phần «cờ seed» không làm cột riêng: seed có từ code nên không cần cờ |
| GAP-GV-F-02 | Việc không lưu dòng kiểm tra nào thuộc nó; `POST work-orders` tạo một việc mỗi lần | Lưu mã dòng kiểm tra trên việc. Giao riêng: tạo n việc | Task 2 (bảng `rmms_work_order_checks`) · Task 3 (`assign-seed`) · Task 4 (`POST work-orders/assign`, `GET {id}` trả `checks[]`) · Task 7 (sự cố mới gửi `checks[].typeCode`) · **D4** (dòng «bình thường» không sinh thẻ), **D5** (sự cố cũ dò mã theo tên dòng) |
| GAP-GV-F-03 | `GET integration/users` có `DepartmentId`, `DepartmentCode`, `JobTitle` nhưng FE chỉ đọc mã, tên; chưa có tên phòng ban trên dòng | Trả tên phòng ban; FE đọc thêm | Task 3 (`assign-recipients` trả phòng ban, chức danh) · Task 6 (`assignRecipientLookupConfig`, `USER_LOOKUP_CONFIG` giữ nguyên) · Task 8 (người nhận → Tổ/Đơn vị tự hiện) |
| GAP-GV-F-04 | Danh sách người nhận hiện mọi người, có cả người giao | Lọc theo phòng ban người giao quản lý, bỏ người giao | Task 3 (`assign-recipients`, `assign-departments`: lọc theo phạm vi dữ liệu, bỏ người giao) · **D6** (phòng ban = của những người `IPatrolDataScope` cho người giao thấy, vì chưa có khái niệm trưởng phòng ban). Lọc theo phạm vi dữ liệu là xấp xỉ, chưa phải «phòng ban người giao quản lý» đúng nghĩa |
| GAP-GV-F-05 | Sự cố không có cấp đường, không có lịch mùa | Chưa có thì người giao chọn «Trường hợp» | Task 1 (seed giữ nhiều mức) · Task 5 (`assignForm.ts`: nhiều mức thì khóa nút tới khi chọn) · Task 8 (ô «Trường hợp»). Cấp đường, lịch mùa vẫn **Chưa** có dữ liệu để tự chọn |
| GAP-GV-F-06 | Mốc «lúc phát hiện» | Chốt `IncidentDto.createdAt` hay `requestedAt` | Task 3 (`DetectedAt`) · **D2** (`requestedAt`, thiếu thì `createdAt`). Do người lập kế hoạch chọn, user chưa xác nhận riêng |
| GAP-GV-F-07 | Hạn đã qua lúc mở form (việc tính bằng giờ) | Đề xuất: vẫn giao được, hiện «Quá hạn». Chưa chốt | Task 4 (BE nhận `DueAt` đã qua) · Task 5 (`isOverdue`) · Task 8 (`AssignDueBox` hiện «Quá hạn») · **D3**. User chưa xác nhận riêng |

### Còn mở sau khi implement

Trạng thái: code xong, **chưa commit**. Các mục dưới là việc chưa làm hoặc chưa kiểm chứng, lấy từ sổ theo dõi `PLAN-assign-form` (SDD ledger).

- **Chưa chạy thử trên trình duyệt.** 11 kịch bản thủ công của Task 8 Bước 4 chưa chạy. Có test đơn vị `assignForm.test.ts`, typecheck và build FE đạt; lint không chạy được (repo không có eslint). Không được ghi «đã kiểm thử» cho màn này.
- **Migration `Schema_AssignFormChecks` chưa áp vào DB nào.** Chưa thử tạo việc thật với bảng `rmms_work_order_checks`.
- Lỗi sau khi lưu (hook sau lưu) khi đã lưu n việc → trả 500; người dùng bấm lại sẽ tạo trùng việc.
- Giao riêng: các việc tách ra dùng chung một `sourceEntityId` (= id sự cố) khi gửi sang platform task. Chưa xác minh `TaskService` có gộp trùng theo khóa này hay không.
- Tìm người nhận nạp nhân sự vào bộ nhớ rồi lọc; với người dùng không bị giới hạn phạm vi danh sách có thể lớn.
- `assign-seed` chưa kiểm tra người gọi có được xem sự cố đó không.
- Năm dòng «Cần xác nhận» ở §7 (br-4, br-2, di-1, di-3, lt-2) đang dùng giá trị đề xuất, chưa có xác nhận của user.
- Sự cố có phần tử rỗng trong `orders` / `checks`, hoặc chuỗi quá dài, trả 500 thay vì 422; mã người nhận lạ vẫn được nhận (không gắn `UserId`).
- Ngoài phạm vi, giữ nguyên: phương án B, nhánh Tuần kiểm / Văn phòng, lối vào, bảng B (cao tốc), dòng BDTX.

## 9. Lệch với context hiện có

- `context/features/web-rmms-giao-viec-ql-hat.md` § 5 đã được viết lại ngày 2026-12-11 theo luật §3 và seed §7 như đã code. Không còn lệch ở mục này.
- `PLAN-CHANGE.md` W2-05 «Hết việc gõ tự do cho hạng mục»: user chốt 11/12 vẫn cho thêm bản ghi. File này **cố ý không sửa**, vẫn lệch.
