# Giờ ca tuần đường / tuần kiểm — design

**Ngày:** 2026-11-27 · **Trạng thái:** đã implement 2026-11-27 (chưa commit) — xem §8  
**Prototype:** https://claude.ai/artifact/8iAwxmUYicXTBMbdDtPDx9 — chốt khung **Mở ca B**, **Tuần đường A**, **Chi tiết ca**, **Nhân sự quản lý**  
**Vai áp dụng (`{Variants}`):** Tuần đường + Tuần kiểm — một view, nhánh theo vai, không copy markup  
**Spec packet:** `specs/web-rmms-ph-patrol-road/` · `specs/web-rmms-ph-patrol-inspect/`

---

## 1. Ý định

Ca tuần đường hiện không có giờ ca. Job cũ (`PatrolSessionDayCloseRunner`) đóng mọi ca «Đang tuần» khi **hết ngày ICT**, nên cắt ngang ca đêm (ca mở 15:01 vẫn có điểm tuần 20:57; ca 22:00–06:00 bị đóng lúc 00:00). Job đã tắt (`Patrol:AutoDayCloseEnabled=false`, 2026-11-27).

Thay bằng: user khai **giờ bắt đầu – kết thúc** khi mở ca; ca chỉ tự đóng theo **giờ của chính ca đó**, và chỉ khi user bật «Tự kết thúc ca khi hết giờ». Quá giờ thì cảnh báo đỏ, hỏi user kết ca hay giữ ca (tăng ca).

## 2. Mục tiêu / không làm / thất bại nếu

| Mục tiêu | Không làm | Thất bại nếu (dù chạy được) |
|---|---|---|
| Khai giờ ca khi mở ca, gợi ý từ 5 ca gần nhất | Danh mục ca dùng chung cho công ty | Ca đêm bị đóng lúc nửa đêm |
| Quá giờ: đỏ + hỏi trên thẻ ca · 30' không trả lời → tự kết ca | Nhắc **trước** khi hết giờ | Ca **không** tick bị tự đóng |
| Giữ ca mở → tăng ca (cam), user tự kết | Thông báo chuông / push | Ca đã «Giữ ca mở» bị tự đóng |
| Quản lý thấy ai quá giờ / tăng ca | Sửa giờ ca sau khi đã mở | Ca cũ (không có giờ ca) bị tự đóng hoặc hiện sai |
| | Báo cáo / tính công tăng ca | Mất điểm tuần gửi lên sau khi ca tự đóng |

## 3. Luật nghiệp vụ (đã chốt với user)

1. **Loại ca** — tự suy, không có ô chọn:
   - `ShiftEnd > ShiftStart` → **Ca ngày**. `ShiftEnd < ShiftStart` → **Ca đêm** (qua hôm sau), hiển thị «(+1)». Bằng nhau → lỗi «Giờ kết thúc phải khác giờ bắt đầu».
   - **Mốc kết thúc tính theo giờ mở ca, không theo ô «Ngày»** (user chốt). Server lấy lần xuất hiện của `ShiftStart` (giờ ICT) **gần thời điểm mở ca nhất** (hôm trước / hôm nay / hôm sau), rồi `ShiftEndsAt = mốc bắt đầu đó + độ dài ca`. Ví dụ: ca 22:00–06:00 mở lúc 00:30 → bắt đầu 22:00 hôm trước, kết thúc 06:00 hôm nay.
   - **Ca đêm đã hết khung gần nhất → lấy ca đêm kế tiếp** (user chốt 2026-12-21). Ca đêm mà khung chọn ở trên đã kết thúc lúc mở ca thì cộng thêm 1 ngày: bắt đầu hôm nay, kết thúc hôm sau. Ví dụ: ca 22:00–06:00 mở lúc 10:00 ngày 21/12 → trước đây lấy khung đêm 20/12 (hoà 12 tiếng → chọn sớm hơn) và báo «đã qua»; nay là 22:00 ngày 21/12 → 06:00 ngày 22/12. Mở lúc 06:00 hay 06:30 cũng vậy. Ca đêm vì thế không bao giờ báo «đã qua». Cùng thuật toán ở BE `PatrolShiftRules.Window` và FE `shiftWindow`. Ca offline đồng bộ dùng chung hàm này, nên ca đêm bắt đầu từ ban ngày không còn bị coi là ca ghi lùi ngày (tự đóng sẵn).
   - **Chặn mở ca đã hết giờ:** nếu `ShiftEndsAt <= now` lúc tạo → 400 «Giờ kết thúc ca đã qua, chọn lại giờ ca». Thực tế chỉ còn xảy ra với **ca ngày** (ví dụ 07:00–17:00 mở lúc 18:00). Form B tính trước cùng công thức và báo lỗi tại chỗ, nút Mở ca bị khoá.
   - **Xác nhận khi mở ca đêm** (user chốt 2026-12-21): mỗi lần mở ca có giờ kết thúc thuộc ngày hôm sau (Tuần đường và Tuần kiểm), form hiện hộp «Mở ca đêm?» — «Ca bắt đầu HH:mm ngày dd/MM, kết thúc HH:mm ngày dd/MM (ngày hôm sau). Mở ca này?», nút **Mở ca** / **Chọn lại**; đóng hộp = huỷ. Chỉ ở UI (`confirmNightShift` trong `pages/shared/shift/shiftLabels.ts`, nhãn `shift.confirmNight*`), API không đổi.
   - Ô «Ngày» giữ nguyên nghĩa hiện tại (`PlannedDate`), không dùng để tính giờ kết thúc.
2. **Gợi ý giờ ca (form B):**
   - Lấy **5 ca gần nhất có giờ ca** của caller (lọc `ShiftStart != null` trước, rồi `StartedAt` giảm dần, cùng `PatrolType`) — *quyết định của người viết:* tránh danh sách rỗng mấy tuần đầu sau release khi ca cũ chưa có giờ. Query riêng, không đi qua nhánh `FromProfile` của `GetStartOptionsAsync` (nhánh đó return sớm). Gom cặp `(start, end)` trùng; thứ tự = cặp dùng gần nhất trước; mỗi dòng ghi «n/5 ca gần nhất»; cặp đầu có nhãn «Lần trước» và được chọn sẵn.
   - Dòng cuối «Giờ khác…» → hiện 2 ô giờ.
   - **Không có ca cũ nào có giờ ca:** không hiện danh sách, không hiện «Giờ khác…» — hiện thẳng 2 ô «Bắt đầu / Kết thúc» để nhập.
3. **Ô «Tự kết thúc ca khi hết giờ»:** mặc định = giá trị của ca gần nhất của user; chưa có thì **bật**.
4. **Quá giờ** (giờ hiện tại > `ShiftEndsAt`, ca còn mở):
   - **Có tick, chưa giữ ca:** thẻ + chi tiết đỏ, nhãn «Quá giờ +Nʼ», hai nút **Kết ca** / **Giữ ca mở** ngay trên thẻ (prototype Tuần đường A) và ở chân màn chi tiết. Không trả lời → job tự kết ca khi đã qua `ShiftEndsAt + 30'`.
   - **Không tick:** chỉ đỏ + «Ca không tự kết thúc». Không hỏi, không tự đóng.
   - **Giữ ca mở:** lưu `OvertimeConfirmedAt`; nhãn cam «Tăng ca +Nʼ» (N tính từ `ShiftEndsAt`); không bao giờ tự đóng nữa; user tự bấm Kết ca.
5. **Tự kết ca** = cùng thao tác đóng thủ công (`PatrolSessionClose.MarkDone`), note «Tự kết thúc: quá giờ 30' không xác nhận.»
6. **Chỉ cảnh báo khi đã quá giờ** — không nhắc trước.
6a. **Tuần kiểm: chỉ cảnh báo** (user chốt). Có giờ ca, đỏ khi quá giờ, quản lý thấy nhãn — nhưng job **không** tự kết ca Tuần kiểm. Nút Kết ca vẫn mở wizard `/tuan-kiem/:id/ket-ca` (ký sổ) như hiện nay. *Quyết định của người viết:* form Mở ca Tuần kiểm **ẩn** ô «Tự kết thúc ca khi hết giờ» (`AutoEndEnabled = false`) và thẻ quá giờ dùng trạng thái «không tick» (không có nút Giữ ca mở).
6b. **Ca đang tạm dừng** (`IsPaused`): vẫn đỏ «Quá giờ +Nʼ · đang tạm dừng», **không** hỏi, **không** tự kết (user chốt). Job bỏ qua ca tạm dừng; khi user tiếp tục ca mà đã quá `ShiftEndsAt + 30'` thì lượt job kế tiếp mới xét — *quyết định của người viết:* mốc 30' tính lại từ lúc tiếp tục — cột `ResumedAt` set khi `IsPaused` đổi true → false — để user kịp thấy hộp hỏi.
7. **Ca cũ** (không có giờ ca): hiển thị như hiện nay, không cảnh báo, không tự đóng.
8. **Điểm tuần gửi muộn** (offline) vào ca đã tự đóng: BE hiện vẫn nhận check-in vào ca «Hoàn thành» (`CreateCheckInAsync` chỉ lọc `IsActive`) — **giữ nguyên**.

## 4. Cách làm — các phương án đã cân nhắc

**Nhịp job tự kết ca**

| Phương án | Đánh đổi | Chọn |
|---|---|---|
| Job hiện có, nhịp **15'** cấu hình được | Đóng trễ 0–15' sau mốc 30'; không thêm phần mới | ✅ user chọn — «đổi ở config khi cần» |
| Job hiện có, nhịp 1' | Đúng giờ hơn, thêm query mỗi phút | ✗ |
| Một job hẹn giờ cho từng ca | Đúng tới giây; phải huỷ/đổi khi kết ca, giữ ca — nhiều phần dễ sót | ✗ |

Hệ quả: copy UI ghi «tự kết ca **từ** HH:mm», không hứa đúng phút.

**Gợi ý giờ:** thêm vào `GET start-options` đã có (đã prefill tuyến từ lịch sử ca) — không tạo endpoint mới.  
**Giữ ca mở:** dùng lại `PUT` cập nhật ca (`UpdatePatrolSessionRequest`, full-replace) với cờ `keepOpen` — không tạo endpoint mới.  
**Chặn mở lại ca đã tự kết** *(quyết định của người viết):* thêm cột `AutoEndedAt`. `UpdateAsync` từ chối (409, «Ca đã tự kết thúc lúc HH:mm») mọi request đưa ca có `AutoEndedAt != null` về trạng thái mở, kể cả `keepOpen` gửi muộn; UI bắt lỗi này, tải lại ca và hiện thẻ đã kết. Không đổi luật mở lại với ca đóng thủ công.  
**Phút quá giờ / tăng ca:** UI tự tính từ `shiftEndsAt` + giờ máy, cập nhật mỗi phút. Server là nguồn duy nhất quyết định đóng ca.

## 5. Phần đã chốt

### 5.1 Dữ liệu — `PatrolSessionEntity` (cột mới, đều nullable)

| Cột | Kiểu | Ý |
|---|---|---|
| `ShiftStart` | `TimeOnly?` | Giờ bắt đầu ca (ICT) |
| `ShiftEnd` | `TimeOnly?` | Giờ kết thúc ca (ICT) |
| `ShiftEndsAt` | `DateTime?` (UTC) | Tính khi tạo theo §3.1 (mốc bắt đầu gần giờ mở ca nhất + độ dài ca; ca đêm đã hết khung → ca đêm kế tiếp). Job + UI dùng cột này |
| `AutoEndEnabled` | `bool` (mặc định `false`) | Ô tick |
| `OvertimeConfirmedAt` | `DateTime?` (UTC) | Lúc user bấm «Giữ ca mở» |
| `AutoEndedAt` | `DateTime?` (UTC) | Job set khi tự kết ca — dùng để chặn mở lại (§4) |
| `ResumedAt` | `DateTime?` (UTC) | Lần bỏ tạm dừng gần nhất — mốc 30' tính lại (§3.6b) |

Index cho job: `(IsActive, Status, PatrolType, AutoEndEnabled, ShiftEndsAt)`. Migration **`Schema_*` pair** (`.cs` + `.Designer.cs`), không seed.

### 5.2 API (`api/v1/`, DTO trong `LINM.RMMS.Patrol.Models`)

| Chỗ | Đổi |
|---|---|
| `CreatePatrolSessionRequest` | + `shiftStart`, `shiftEnd` (`"HH:mm"`), `autoEndEnabled`. Validate: có cả hai hoặc không có cả hai; khác nhau |
| `UpdatePatrolSessionRequest` | + `keepOpen` (bool). Chỉ nhận khi ca còn mở, đã quá `ShiftEndsAt`, `AutoEndEnabled`, chưa giữ → set `OvertimeConfirmedAt = now` |
| `PatrolSessionDto` (+ item list / staff) | + `shiftStart`, `shiftEnd`, `shiftEndsAt`, `autoEndEnabled`, `overtimeConfirmedAt`, `autoEndAfter` (= `shiftEndsAt + 30'`, null nếu không tick hoặc đã giữ) |
| `PatrolStartOptionsDto` | + `recentShiftTimes: [{ start, end, count, isLast }]` (gom từ 5 ca gần nhất) + `lastAutoEndEnabled: bool?` |

### 5.3 Job

- Đổi `PatrolSessionDayCloseRunner` → luật mới: `IsActive && Status == "Đang tuần" && PatrolType == "Tuần đường" && AutoEndEnabled && !IsPaused && OvertimeConfirmedAt == null && max(ShiftEndsAt, ResumedAt) + 30' <= now` → `MarkDone(..., "Tự kết thúc: quá giờ 30' không xác nhận.")` + set `AutoEndedAt = now`.
- **Chỉ Tuần đường** — giữ lọc `PatrolType == "Tuần đường"` như job cũ (Tuần kiểm chỉ cảnh báo, §3.6a). Ca tạm dừng bị bỏ qua (§3.6b).
- **Bỏ** luật «hết ngày ICT» (`ShouldAutoClose`) và cờ `AutoDayCloseEnabled`.
- `PatrolOptions`: `ShiftAutoEndEnabled` (bool, mặc định `true` — công tắc tổng) · `ShiftAutoEndIntervalMinutes` (int, mặc định `15`) · `ShiftAutoEndGraceMinutes` (int, mặc định `30`). Đọc qua `IOptionsMonitor` mỗi lượt. Ghi rõ trong `appsettings.json` · `.Docker` · `.Production`.

### 5.4 UI (`Linm.Web.RMMS.Mobile`)

| Màn | File | Đổi (theo prototype) |
|---|---|---|
| Mở ca | `WebRmmsMobileA/OpenPatrolPage.tsx` · `OpenInspectPage.tsx` | Khối «Chọn ca» dạng danh sách radio (form B) hoặc 2 ô giờ khi chưa có lịch sử · nhãn Ca ngày/đêm + thời lượng · ô tick tự kết thúc · hộp xác nhận ca đêm trước khi lưu (§3.1). Dùng chung một component trong `pages/shared/` cho hai form |
| Thẻ ca | `PatrolHubPage.tsx` · `InspectHubPage.tsx` | Eyebrow «Ca HH:mm – HH:mm(+1) · mở HH:mm» · 4 trạng thái (bình thường / quá giờ có tick + 2 nút / quá giờ không tick / tăng ca) · sau Kết ca: thẻ rỗng + «Mở ca» |
| Chi tiết ca | `PatrolDetailPage.tsx` (nhánh `inspectRoute`) | Ô thống kê thứ 3 = «Giờ ca · mở HH:mm» · lưới thông tin thêm «Kết thúc ca», «Tự kết thúc», «Tăng ca» · dải cảnh báo trên chân + nút «Giữ ca mở» cạnh «Kết ca» khi đang hỏi |
| Nhân sự quản lý | `StaffSessionsPanel` | Nhãn đỏ «Quá giờ +Nʼ» / cam «Tăng ca +Nʼ», viền thẻ cùng màu, dòng giờ ca, dòng trạng thái hỏi. Hàng tổng Đang tuần / Quá giờ / Tăng ca chỉ đếm từ dữ liệu đã tải |

- Màu: đỏ `#d23a2f` nền nhãn / `#8f1d14` chữ trên `#fdecea`; cam `#7a4100` trên `#ffe7bf`; viền cam `#f0a020`. Nút Kết ca giữ kiểu **GAP-ACT-DANGER-01** (viền đỏ nền trắng); Giữ ca mở = primary.
- Nhãn mới qua `lookupStatic` + `labelOf` (Top 15 #9). Giờ hiển thị qua `formatIctDisplay`. Timer cập nhật mỗi phút: `useEffect` + `clearInterval` (Top 15 #8).
- Ca cũ: `shiftStart == null` → giữ eyebrow «Ca đang tuần · mở HH:mm» như hiện nay.

## 6. Để lại cho người build

- Tên component dùng chung, cấu trúc hook timer.
- Vị trí khối «Chọn ca» trong form (prototype đặt sau Người/Ngày, trước Loại/trạng thái).
- Cách tính `recentShiftTimes` (LINQ hay SQL), miễn đúng luật §3.2.
- Có thêm test cho runner hay không (hiện chưa có test cho `PatrolSessionClose`) — khuyến nghị có.

## 7. Verify

`dotnet build` RMMS.Service.Api · `yarn typecheck` + `yarn build` Mobile MFE · migration pair có trong list. Đối chiếu từng khung prototype: lệch = 0 hoặc liệt kê lý do. Note một dòng vào `specs/web-rmms-ph-patrol-road/ui/design.md` + `implement/*.md` và packet inspect tương ứng.

## 8. Đối chiếu prototype ↔ code (2026-11-27)

| Khung | Code | Lệch |
|---|---|---|
| Mở ca B — danh sách cặp giờ, «Lần trước», «n/5 ca gần nhất», «Giờ khác…», 2 ô giờ khi chưa có lịch sử, nhãn Ca ngày/đêm, ô tick | `shared/shift/ShiftPicker.tsx` · `OpenPatrolPage` · `OpenInspectPage` | Không. Lỗi «thiếu giờ» chỉ hiện sau khi bấm Mở ca; lỗi trùng giờ / đã qua hiện ngay và khoá nút. |
| Tuần đường A — 4 trạng thái thẻ, 2 nút trên thẻ, sau Kết ca thẻ rỗng + Mở ca | `PatrolHubPage` + `ShiftCardStatus` | Thẻ rỗng sau Kết ca dùng khối «chưa mở ca» có sẵn của hub (không vẽ lại dòng «Ca … đã kết thúc lúc …»). Thêm trạng thái «quá giờ · đang tạm dừng» (§3.6b, không có khung riêng). |
| Chi tiết ca — ô thống kê Giờ ca, 3 ô lưới, dải cảnh báo + Giữ ca mở | `PatrolDetailPage` | Tuần kiểm giữ ô thống kê «Phát hiện»; giờ ca hiện ở lưới («Giờ ca», «Kết thúc ca»). |
| Nhân sự quản lý — hàng tổng, nhãn đỏ/cam, dòng giờ ca, dòng trạng thái | `StaffSessionsPanel` | Giữ danh sách có bộ lọc + phân trang hiện có (không đổi sang thẻ rời); hàng tổng đếm theo trang đang tải. |
| Copy «tự kết ca lúc» | lookup `shift.info.ask` / `staff.pending` | Đổi «lúc» → «từ» (job 15'). |
| Lỗi validate | BE | 422 (quy ước controller hiện có), không phải 400. |

