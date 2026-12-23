# Ảnh không chụp từ hệ thống — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Người làm chọn được ảnh có sẵn trong máy cho mốc Bắt đầu / Kết thúc khi không có mặt tại hiện trường (kèm thời điểm thực tế + lý do), ảnh được đánh dấu ở mọi màn, và Tuần kiểm phải chấp nhận trước khi Xác nhận Đạt.

**Architecture:** Backend lưu cờ `OffSite` + lý do + `PerformedAt` trên dòng trạng thái (`WorkOrderStatusEntity`) và nguồn ảnh trên `WorkOrderPhotoEntity`; `WorkOrderFlowSummary` quyết định mốc thời gian dùng để xét hạn. MFE mobile thêm chế độ `source="library"` và `fit="contain"` cho `RouteCaptureControl` dùng chung, một bộ đọc EXIF thuần TS, và các hàm quyết định thuần trong `workFlow.ts` (test bằng `node --test`). Các màn khác chỉ đọc cờ mới để hiện nhãn.

**Tech Stack:** .NET 8 · EF Core · xUnit (in-memory) · React 18 · TypeScript · CSS modules · `node:test` (Node 24, `node --test file.ts`) · `yarn typecheck` · `yarn build`.

**Spec:** [`ux-design.md`](ux-design.md) · prototype + khung **Spec** (map 1-1): https://claude.ai/artifact/UZhKDFqUHX1dvmcSdu9owa

## Global Constraints

- Nhãn chuẩn: «Ảnh không chụp từ hệ thống» · ô check «Không có mặt tại hiện trường» · «Chọn ảnh» · «Thời điểm bắt đầu thực tế» / «Thời điểm kết thúc thực tế» · «Lý do dùng ảnh không chụp từ hệ thống» · «Chấp nhận ảnh không chụp từ hệ thống» · «Lưu ý khi chấp nhận» · «So sánh trước / sau». Key lookup đúng như khung Spec.
- Cấm hardcode nhãn tiếng Việt: mọi nhãn mới vào `lookupStatic.ts` của màn + `labelOf(L, key, fallback)` (Top 17 #9).
- DateTime lưu UTC; ô ngày giờ: `utcToLocalInputValue()` khi hiện, `localInputToISOWithOffset()` khi gửi (Top 17 #3, #7). Ô dùng `shared/datetime/DateInput` `type="datetime-local"`.
- Entity đổi → `dotnet ef migrations add Schema_WorkOrderOffSitePhoto` (cặp `.cs` + `.Designer.cs`) trong `api/shared/RMMS.Service.Migrations` (Top 17 #6).
- `RouteCaptureControl` dùng chung 28 màn: mọi thay đổi qua prop mới có mặc định giữ hành vi cũ (`source="camera"`, `fit="cover"`).
- Giữ `data-field` cũ khi phần tử còn trên màn; `data-field` mới đúng tên khung Spec.
- Màu / class dùng lại có sẵn: viền `#f0d4a8` (màu `.gpsChipPending`), `.badge .badgeWarn`, `.resolvedBox` (ô check), `.failBox`/`.failTitle` (cảnh báo), `.btnSecondary`, nền ảnh `#1c2834` (`.frame`).
- Không commit, không bump version, không tạo nhánh khi user chưa yêu cầu (Top 17 #15, #17). Mỗi task kết thúc bằng kiểm tra, không có bước commit.
- Thumbnail (`GET files/{id}/thumb?edge=`) **ngoài phạm vi** — skill `/implement-file-thumbnail`.

## Review Focus

1. Ảnh thư viện **không có EXIF** (ảnh chụp màn hình, ảnh gửi qua Zalo) → không lỗi; ô thời điểm để trống, bắt nhập tay; vị trí «Ảnh không có vị trí». → test ở Task 6 (`readExifBasics` trả null) và Task 8.
2. **Check rồi bỏ check** sau khi đã chọn ảnh → ảnh thư viện bị xoá, không thể gửi ảnh thư viện với `offSite=false`. → test `offSiteSubmitBody` ở Task 8.
3. **Múi giờ** (máy giờ VN, ca qua 0 giờ): thời điểm nhập `22/12 23:30` gửi lên và hiện lại đúng `22/12 23:30`, hạn so đúng. → test round-trip ở Task 8.
4. **Chưa đạt rồi làm lại**: Bắt đầu không tại hiện trường, Kết thúc lần 2 chụp tại chỗ → lần đánh giá sau vẫn phải chấp nhận (mốc Bắt đầu vẫn là ảnh thư viện). → test ở Task 3.
5. **Mất mạng**: ảnh thư viện vào hàng chờ tải (`queueFirst`) → sau khi khôi phục hàng chờ, thông tin EXIF (giờ, vị trí) của ảnh vẫn còn. → test `queuedRestore` ở Task 7.

---

### Task 1: Backend — cột mới + migration

**Files:**
- Modify: `Linm.RMMS.WebService/api/shared/RMMS.Service.Persistence/Entities/WorkOrderStatusEntity.cs`
- Modify: `Linm.RMMS.WebService/api/shared/RMMS.Service.Persistence/Entities/WorkOrderPhotoEntity.cs`
- Create: `api/shared/RMMS.Service.Migrations/Migrations/<ts>_Schema_WorkOrderOffSitePhoto.cs` + `.Designer.cs` (sinh bằng EF)

**Interfaces:**
- Produces: `WorkOrderStatusEntity.OffSite: bool` (mặc định false) · `OffSiteReason: string?` (max 500) · `PerformedAt: DateTime?` (UTC) · `OffSiteAccepted: bool?` (chỉ dòng `review`). `WorkOrderPhotoEntity.OffSite: bool` · `UploadedAt: DateTime?` (UTC; `CapturedAt` = giờ trong ảnh khi OffSite).

- [ ] **Step 1:** Thêm các property trên, có `/// <summary>` tiếng Việt như các field cũ.
- [ ] **Step 2:** `dotnet ef migrations add Schema_WorkOrderOffSitePhoto --project api/shared/RMMS.Service.Migrations --startup-project api/src/RMMS.Service.Api` → kiểm tra có đủ cặp `.cs` + `.Designer.cs`, Up chỉ `AddColumn` 6 cột, `OffSite` `defaultValue: false`.
- [ ] **Step 3:** `dotnet build api/src/RMMS.Service.Api` → 0 lỗi.

### Task 2: Backend — DTO + luật kiểm tra thuần

**Files:**
- Modify: `api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/WorkOrderDtos.cs`
- Create: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderOffSiteRules.cs`
- Test: `api/tests/RMMS.Service.Api.Tests/WorkOrderOffSiteRulesTests.cs`

**Interfaces:**
- Produces (DTO):
  - `OffSitePhotoMeta { string MediaId; DateTime? CapturedAt; double? Lat; double? Lng }`
  - `StartWorkOrderRequest` / `FinishWorkOrderRequest` + `bool OffSite` · `string? OffSiteReason` · `DateTime? PerformedAt` · `List<OffSitePhotoMeta>? PhotoMeta`
  - `ReviewWorkOrderRequest` + `bool AcceptOffSite`
  - `WorkOrderStatusDto` + `OffSite`, `OffSiteReason`, `PerformedAt`, `OffSiteAccepted`
  - `WorkOrderPhotoDto` + `OffSite`, `UploadedAt`
  - `WorkOrderDto` + `bool HasOffSitePhoto` (cả list) · `DateTime? StartPerformedAt` · `DateTime? FinishPerformedAt` · `DateTime? FinishedSentAt`
- Produces (luật): `static string? WorkOrderOffSiteRules.Check(bool offSite, string? reason, DateTime? performedAtUtc, DateTime notBeforeUtc, DateTime nowUtc)` → `null` khi hợp lệ, ngược lại câu lỗi.

- [ ] **Step 1: Viết test thất bại** — `[Theory]` các ca:
  - `offSite=false` → `null` (không xét gì).
  - reason rỗng / toàn khoảng trắng → `"Nhập lý do dùng ảnh không chụp từ hệ thống"`.
  - `performedAt=null` → `"Chọn thời điểm thực hiện"`.
  - `performedAt > now` → `"Thời điểm thực hiện không được ở tương lai"`.
  - `performedAt < notBefore` → `"Thời điểm thực hiện không được trước mốc trước đó"`.
  - reason dài > 500 → `"Lý do tối đa 500 ký tự"`.
- [ ] **Step 2:** `dotnet test api/tests/RMMS.Service.Api.Tests --filter WorkOrderOffSiteRulesTests` → FAIL (không biên dịch).
- [ ] **Step 3:** Thêm DTO + `WorkOrderOffSiteRules.Check`.
- [ ] **Step 4:** Chạy lại → PASS.

### Task 3: Backend — Start / Finish / Review

**Files:**
- Modify: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs` (`StartAsync` :963, `FinishAsync` :990, `ReviewAsync` :1029, `AddStatusAsync`, `AddPhotosAsync` :1102)
- Test: `api/tests/RMMS.Service.Api.Tests/WorkOrderOffSiteFlowTests.cs` (dựng như `WorkOrderFinishFollowTests`)

**Interfaces:**
- Consumes: Task 1 cột · Task 2 DTO + `WorkOrderOffSiteRules.Check`.
- Produces: `AddStatusAsync(..., bool offSite = false, string? offSiteReason = null, DateTime? performedAt = null, bool? offSiteAccepted = null)`; `AddPhotosAsync(..., bool offSite = false, IReadOnlyList<OffSitePhotoMeta>? meta = null)`.

- [ ] **Step 1: Viết test thất bại:**
  - `Start_offSite_saves_reason_performedAt_and_photo_meta` — Start với `OffSite=true`, lý do, `PerformedAt` = now−2h, meta có `CapturedAt` → dòng status `OffSite=true`, `PerformedAt` đúng; ảnh `OffSite=true`, `CapturedAt` = meta, `UploadedAt` ≈ now.
  - `Start_offSite_without_reason_throws` → `ArgumentException` câu ở Task 2.
  - `Start_offSite_needs_no_gps` → Lat/Lng null vẫn thành công.
  - `Start_offSite_before_assignment_throws` — `notBefore` = `entity.AssignedAt ?? entity.CreatedAt`. Phía MFE (Task 8) dùng cùng mốc: `wo.assignedAt ?? wo.createdAt`.
  - `Finish_offSite_before_start_performed_throws` — `notBefore` = `PerformedAt ?? CreatedAt` của dòng `start`.
  - `Review_pass_with_offSite_not_accepted_throws` → `"Chấp nhận ảnh không chụp từ hệ thống trước khi Xác nhận Đạt"`.
  - `Review_fail_with_offSite_not_accepted_ok`.
  - `Review_pass_accepted_stores_flag` → dòng `review` `OffSiteAccepted=true`.
  - `Review_after_fail_still_needs_accept_when_start_was_offSite` (Review Focus 4): Start offSite → Finish → fail → Finish tại chỗ → pass không accept → throw.
- [ ] **Step 2:** `dotnet test … --filter WorkOrderOffSiteFlowTests` → FAIL.
- [ ] **Step 3:** Cài đặt. Câu lỗi ảnh cũ («Cần chụp ảnh tại hiện trường…») giữ nguyên khi `OffSite=false`; khi `OffSite=true` đổi thành «Cần chọn ít nhất một ảnh». Điều kiện «cần chấp nhận»: dòng `start` đầu tiên **hoặc** dòng `finish` mới nhất có `OffSite=true`.
- [ ] **Step 4:** Chạy lại → PASS; chạy cả `WorkOrderFinishFollowTests`, `WorkOrderFlowSummaryTests` → PASS (không vỡ luồng cũ).

### Task 4: Backend — FlowSummary, map DTO, cờ danh sách

**Files:**
- Modify: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderFlowSummary.cs`
- Modify: `WorkOrderService.cs` (`ApplyFlow` :1172, `LoadPhotosAsync` :1258, map status, `GetListAsync`)
- Test: `api/tests/RMMS.Service.Api.Tests/WorkOrderFlowSummaryTests.cs` (thêm ca)

**Interfaces:**
- Produces: `WorkOrderFlowSummary` thêm `StartPerformedAt`, `FinishPerformedAt`, `FinishedSentAt`, `HasOffSite`. Luật: `FinishedAt` = `FinishPerformedAt` **chỉ khi** review đáp lại finish đó có `OffSiteAccepted=true`; ngược lại `CreatedAt` (cũ). `StartedAt` tương tự. `FinishedSentAt` = `CreatedAt` của finish.

- [ ] **Step 1: Viết test thất bại** (`From(statuses)`):
  - finish offSite, chưa review → `FinishedAt` = CreatedAt, `FinishPerformedAt` = PerformedAt.
  - finish offSite, review pass accepted → `FinishedAt` = PerformedAt, `FinishedSentAt` = CreatedAt.
  - không offSite → kết quả giống hệt trước (so với bộ test cũ).
- [ ] **Step 2:** `dotnet test … --filter WorkOrderFlowSummaryTests` → FAIL.
- [ ] **Step 3:** Cài đặt + map các field DTO mới; `HasOffSitePhoto` ở `GetListAsync` bằng một `Any` trên `WorkOrderStatuses` (không N+1).
- [ ] **Step 4:** PASS; `dotnet build` toàn solution → 0 lỗi.

### Task 5: MFE mobile — kiểu + endpoint

**Files:**
- Modify: `Linm.Web.RMMS.Mobile/src/services/patrol/types.ts` (`StartWorkOrderRequest` :1138, `FinishWorkOrderRequest` :1147, `ReviewWorkOrderRequest` :1158, `WorkOrderPhotoDto` :1007, `WorkOrderStatusDto`, `WorkOrderDto` quanh :1224)

**Interfaces:**
- Produces (camelCase, khớp Task 2): `OffSitePhotoMeta = { mediaId: string; capturedAt?: string | null; lat?: number | null; lng?: number | null }`; request + `offSite?: boolean; offSiteReason?: string; performedAt?: string; photoMeta?: OffSitePhotoMeta[]`; review + `acceptOffSite?: boolean`; DTO + `offSite`, `offSiteReason`, `performedAt`, `offSiteAccepted`, `uploadedAt`, `hasOffSitePhoto`, `startPerformedAt`, `finishPerformedAt`, `finishedSentAt`.

- [ ] **Step 1:** Thêm kiểu (endpoint gửi nguyên body, không cần đổi hàm).
- [ ] **Step 2:** `yarn typecheck` (Mobile) → 0 lỗi.

### Task 6: MFE — đọc EXIF thuần TS

**Files:**
- Create: `Linm.Web.RMMS.Mobile/src/shared/image/exifRead.ts`
- Test: `Linm.Web.RMMS.Mobile/src/shared/image/exifRead.test.ts`

**Interfaces:**
- Produces: `readExifBasics(buf: ArrayBuffer): { takenAtLocal: string | null; lat: number | null; lng: number | null }` — `takenAtLocal` dạng `yyyy-MM-ddTHH:mm` (giá trị ô `datetime-local`, EXIF không có múi giờ → coi là giờ máy chụp). Chỉ JPEG APP1 (`DateTimeOriginal` 0x9003, GPS IFD 0x8825: lat/lng + ref N/S/E/W). Không thêm thư viện.

- [ ] **Step 1: Viết test thất bại** — dựng buffer JPEG tối thiểu trong test (SOI + APP1 TIFF little-endian + big-endian):
  - có `DateTimeOriginal="2026:12:21 16:40:05"` + GPS 21°25'50.4"N 103°42'11.3"E → `{ takenAtLocal: '2026-12-21T16:40', lat≈21.4307, lng≈103.7031 }` (sai số 1e-4).
  - ref `S`/`W` → số âm.
  - không APP1 (PNG / JPEG trơn) → `{ null, null, null }`.
  - buffer cắt cụt → không ném lỗi, trả null.
- [ ] **Step 2:** `node --test src/shared/image/exifRead.test.ts` → FAIL.
- [ ] **Step 3:** Cài đặt.
- [ ] **Step 4:** PASS.

### Task 7: `RouteCaptureControl` — `source="library"` + `fit` / `aspect`

**Files:**
- Modify: `src/shared/capture/RouteCaptureControl.tsx` (props :200, `openShutter` :1224, `onNativePicked`, tile :1669, pin :1506, `<input>` :1722)
- Modify: `src/shared/capture/nativeCapture.ts` (+ test), `src/shared/capture/queuedRestore.ts` (+ test), `src/shared/capture/styles.module.css`, `src/shared/capture/lookupStatic.ts`

**Interfaces:**
- Consumes: `readExifBasics` (Task 6).
- Produces:
  - Props: `source?: 'camera' | 'library'` (mặc định `camera`) · `fit?: 'cover' | 'contain'` (mặc định `cover`) · `aspect?: string` (vd `'4/3'`, chỉ `mode="view"`).
  - `RouteCaptureShot` + `takenAtLocal?: string | null`, `exifLat?: number | null`, `exifLng?: number | null`; `RouteCaptureValue` + `shotMeta?: { attachmentId: string; takenAtLocal: string | null; lat: number | null; lng: number | null }[]`.
  - `nativeCapture.ts`: `acceptPicked(files: File[], source: 'camera' | 'library', openedAt: number): File[]` — library bỏ qua `freshShots`.
  - Nhãn mới: `cap.pickLibrary` «Chọn ảnh» · `cap.pinInPhoto` «Vị trí trong ảnh» · `cap.noPinInPhoto` «Ảnh không có vị trí».

- [ ] **Step 1: Viết test thất bại:**
  - `nativeCapture.test.ts`: `acceptPicked([oldFile], 'library', now)` giữ file; `'camera'` loại file cũ (như `freshShots`).
  - `queuedRestore.test.ts`: shot có `takenAtLocal`/`exifLat` qua `queuedRestoreStep` + patch → meta còn nguyên (Review Focus 5).
- [ ] **Step 2:** `node --test src/shared/capture/nativeCapture.test.ts src/shared/capture/queuedRestore.test.ts` → FAIL.
- [ ] **Step 3:** Cài đặt: library → `<input type="file" accept="image/*">` **không** `capture`; đọc EXIF **trước** `shrinkPhoto` (shrink xoá EXIF); tile hiện icon ảnh + «Chọn ảnh»; dòng vị trí dùng EXIF, không gọi GPS, không nút bản đồ khi không có toạ độ. `mode="view"` + `fit="contain"`: `.frame` theo `aspect-ratio`, `img { object-fit: contain }`, nền giữ `#1c2834`.
- [ ] **Step 4:** PASS; `yarn typecheck` → 0 lỗi; mở một màn khác dùng control (vd Ghi điểm tuần) → chụp như cũ.

### Task 8: Màn Cập nhật trạng thái — người làm (Bước 1/4, 3/4) + header

**Files:**
- Modify: `src/pages/WebRmmsMntProgress/workFlow.ts` (+ `workFlow.test.ts`)
- Modify: `src/pages/WebRmmsMntProgress/MntProgressPage.tsx` (`renderCapture` :457, `header` :634, body start :730 / finish :778, `dock`, submit)
- Modify: `src/pages/WebRmmsMntProgress/styles.module.css` (`.cardOffSite`, `.offSiteBox` = style `.resolvedBox`, `.offSiteTag`)
- Modify: `src/pages/WebRmmsMntProgress/lookupStatic.ts`

**Interfaces:**
- Consumes: Task 5 kiểu · Task 7 props/value.
- Produces (`workFlow.ts`):
  - `offSiteBlock(input: { offSite: boolean; hasPhoto: boolean; reason: string; performedAtLocal: string }): 'noPhoto' | 'needInfo' | null`
  - `offSiteDateError(local: string, notBeforeUtc: string, now?: Date): 'future' | 'beforePrev' | null`
  - `offSiteSubmitBody(input: { offSite: boolean; reason: string; performedAtLocal: string; value: RouteCaptureValue }): Pick<StartWorkOrderRequest, 'offSite' | 'offSiteReason' | 'performedAt' | 'photoMeta'>`

- [ ] **Step 1: Viết test thất bại:**
  - `offSiteBlock`: không ảnh → `'noPhoto'`; offSite + ảnh + thiếu lý do hoặc thời điểm → `'needInfo'`; đủ → `null`; `offSite=false` + ảnh → `null`.
  - `offSiteDateError`: tương lai → `'future'`; trước `notBefore` → `'beforePrev'`.
  - `offSiteSubmitBody` với `offSite=false` → `{}` (không có field offSite — Review Focus 2); với `offSite=true` → `performedAt === localInputToISOWithOffset(local)` và `utcToLocalInputValue(performedAt) === local` cho `'2026-12-22T23:30'` (Review Focus 3); `photoMeta` lấy từ `value.shotMeta`, `capturedAt` = `localInputToISOWithOffset(takenAtLocal)`.
- [ ] **Step 2:** `node --test src/pages/WebRmmsMntProgress/workFlow.test.ts` → FAIL.
- [ ] **Step 3:** Cài đặt helper, rồi nối màn theo khung Spec dòng «Ô check», «Nhãn trên tiêu đề», «Viền thẻ», «Ô ảnh», «Thời điểm thực hiện», «Lý do», «Dòng khóa», «Nút Bắt đầu / Kết thúc», «Ảnh đã lưu», «Header — nhãn loại việc» (`{workTypeLabel}`, `data-field="woWorkType"`), «Header — dòng mô tả» (bỏ loại việc). Bỏ check → `capKey` đổi (xoá ảnh), `reason`/`performedAt` về rỗng. Thời điểm mặc định = `takenAtLocal` của ảnh đầu khi ô còn trống.
- [ ] **Step 4:** PASS; `yarn typecheck` → 0 lỗi.

### Task 9: Màn Cập nhật trạng thái — Tuần kiểm (Bước 4/4) + So sánh

**Files:**
- Modify: `workFlow.ts` (+ test), `MntProgressPage.tsx` (review body :795, `dockPair` review, `renderSavedPhoto` :488, `STEP_INDEX`/`sub`), `styles.module.css`, `lookupStatic.ts`
- Create: `src/pages/WebRmmsMntProgress/ComparePhotos.tsx` (màn con `sub=compare`)

**Interfaces:**
- Consumes: Task 5 DTO (`hasOffSitePhoto`, `startPerformedAt`, `finishPerformedAt`, `finishedSentAt`, status `offSite*`) · Task 7 `fit`/`aspect`.
- Produces (`workFlow.ts`):
  - `needsOffSiteAccept(wo: Pick<WorkOrderDto, 'statuses'>): boolean` — dòng `start` đầu hoặc `finish` mới nhất có `offSite`.
  - `passReady(needAccept: boolean, accepted: boolean): boolean`
  - `offSiteTimingCompare(wo, now?): { bySent: ReviewTiming; byPerformed: ReviewTiming }` — dùng `reviewTiming('pass', …)` với `finishedSentAt` và `finishPerformedAt ?? finishedSentAt`.

- [ ] **Step 1: Viết test thất bại:**
  - `needsOffSiteAccept`: start offSite → true; chỉ finish cũ offSite nhưng finish mới tại chỗ và start tại chỗ → false; không có → false.
  - `passReady(true,false)` → false; `(true,true)` → true; `(false,false)` → true.
  - `offSiteTimingCompare`: hạn 20/12, gửi 22/12, chọn 19/12 → `{ bySent: 'pass_late', byPerformed: 'pass_in_time' }`.
- [ ] **Step 2:** `node --test …/workFlow.test.ts` → FAIL.
- [ ] **Step 3:** Cài đặt + nối màn theo Spec: «Header Bước 4/4», «Ảnh mốc Bước 4/4» (`fit="contain" aspect="4/3"`), «Nút So sánh» (chỉ khi có cả ảnh start và finish), «Khung chấp nhận», «Cảnh báo khi chấp nhận» (`role="alert"`, chỉ khi tích), timingPreview (chưa tích → `mnt.review.timing.pending`), «Xác nhận Đạt» khóa theo `passReady`, gửi `acceptOffSite`. «Màn So sánh»: `?sub=compare`, Trước = ảnh start, Sau = ảnh finish, «1 / n» + dải chọn 44px, chạm ảnh → viewer có sẵn của control, back về `sub=main`, không dock.
- [ ] **Step 4:** PASS; `yarn typecheck` → 0 lỗi.

### Task 10: Các màn khác — nhãn «Ảnh không chụp từ hệ thống»

**Files:**
- Modify: `src/pages/WebRmmsWork/WorkDetailPage.tsx` (+ `workDetailView.ts`/test, `lookupStatic.ts`, CSS) — nhãn header + viền cam ảnh mốc offSite
- Modify: `src/pages/WebRmmsWork/WorkOrderMiniCard.tsx` / `WorkListPage.tsx` — nhãn nhỏ khi `hasOffSitePhoto`
- Modify: `src/pages/WebRmmsMntLog/deriveTimeline.ts` (+ test), `WorkTimeline.tsx` — dòng mốc offSite ghi nhãn + lý do + thời điểm chọn
- Modify: `Linm.Web.RMMS.Field/src/services/maintenance/responseModel.ts` (+ `hasOffSitePhoto`), `Linm.Web.RMMS.Field/src/pages/MaintenanceListPage/MaintenanceListPage.tsx` cột `status` :488 — tag thêm khi `hasOffSitePhoto`

**Interfaces:**
- Consumes: Task 4/5 field `hasOffSitePhoto`, status `offSite`, `offSiteReason`, `performedAt`.

- [ ] **Step 1: Viết test thất bại:** `deriveTimeline.test` — status `start` offSite → dòng có `offSite: true`, `note` chứa lý do, thời điểm hiện = `performedAt`; `workDetailView.test` — ảnh phase start có `offSite` → `offSitePhases` chứa `'start'`.
- [ ] **Step 2:** `node --test src/pages/WebRmmsMntLog/*.test.ts src/pages/WebRmmsWork/workDetailView.test.ts` → FAIL.
- [ ] **Step 3:** Cài đặt; nhãn qua lookup từng màn (`work.offSite.badge`, `mntLog.offSite`), desktop dùng lookup của Field.
- [ ] **Step 4:** PASS; `yarn typecheck` Mobile + Field → 0 lỗi.

### Task 11: Kiểm chứng + tài liệu

- [ ] **Step 1:** `dotnet test api/tests/RMMS.Service.Api.Tests` → PASS toàn bộ. `dotnet build` → 0 lỗi (không rebuild docker trừ khi chạy migration local).
- [ ] **Step 2:** Mobile + Field: `yarn typecheck` · `yarn lint` · `yarn build` → 0 lỗi.
- [ ] **Step 3:** Chạy local, bấm đủ luồng đối chiếu từng khung prototype (A Bắt đầu → Kết thúc · Đánh giá chưa / đã tích · So sánh). Đường vượt gate = 0: không Bắt đầu / Kết thúc khi thiếu ảnh / thời điểm / lý do; không Đạt khi chưa chấp nhận. Lệch prototype → sửa hoặc ghi lý do.
- [ ] **Step 4:** Ghi một dòng vào `specs/web-rmms-mnt-progress/ui/design.md` + `implement/` (ngày, phương án A, lệch n). Báo: `UX design Cập nhật trạng thái · phương án A · 5 màn + desktop · lệch {n}`.
- [ ] **Step 5 (Step 6 `/ux-design`):** cập nhật luật skill theo `ux-design.md` §8 qua `/update-rules` (repo rules, việc riêng).
