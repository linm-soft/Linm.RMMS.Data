# Feature context — web-rmms-mobile-a

> **Slug:** `web-rmms-mobile-a` · **Wave:** A (Tuần đường / Tuần kiểm mobile web)  
> **Status:** draft → data_analy · **packKind:** `list` · **changeScope:** `edit_page`  
> **Demo:** N/A (master-adjacent field hub · **cấm** demo HTML SSOT)  
> **MFE:** `Linm.Web.RMMS.Mobile` · khung phone `max-width` 430px · **cấm** nhét màn vào MFE desktop Asset/Field  
> **BE:** `Linm.RMMS.WebService` · domain **Patrol** + Integration road-routes + FileService · **cấm ERP.*** / Domains/Master  
> **mfeStdRoute:** `/tuan-duong/mo-ca` · **mfeStdUrl:** `http://localhost:9301/tuan-duong/mo-ca`  
> **Queue:** `/agent-qldb-workflow` · alias `web-rmms-mobile-a` · **cấm** iOS/Android native

## 1. Mục tiêu

Hub Field + mở ca tuần đường + check-in + lịch sử ca + hub / mở đợt tuần kiểm — **chỉ API Live** (sessions · check-ins · auth/profile · road-routes · users · files). Đợt A **không** làm API ghi Mới (journal-lines · findings · …).  
**Edit (`changeScope=edit_page`):** cite `docs/plan/web-rmms-mobile/SUBMIT-VALIDATE.md` — Pattern B submit · no road-route seed · users resolve · `mobileApiBase()` only.

## 2. Màn đợt A (SSOT screens)

| Id | Route | Việc |
|----|-------|------|
| TD-00 | `/field` | Hub Field · cửa Tuần đường / Tuần kiểm |
| TD-01 | `/field/tuan-duong` | Ca tuần đường đang mở / empty |
| TD-02 | `/field/tuan-duong/mo-ca` | Mở ca · `POST patrol/sessions` |
| TD-03 | `/field/tuan-duong/check-in` | Check-in sheet · `POST …/check-ins` |
| TD-07 | `/field/tuan-duong/lich-su` | Lịch sử ca tuần đường |
| TK-00 | `/field/tuan-kiem` | Hub tuần kiểm |
| TK-01 | `/field/tuan-kiem/mo-dot` | Mở đợt · `POST` · `PatrolType=Tuần kiểm` |

**Ngoài scope A:** TD-04/05/06 · TK-02…07 (đợt B–E).

## 3. Nguồn SSOT (cite)

| Source | Path |
|--------|------|
| Screens / API Live | `docs/plan/web-rmms-mobile/IMPLEMENT-SCREENS.md` · WEB-RMMS-A |
| Gap nghiệp vụ | `docs/plan/web-rmms-mobile/GAP-TUAN-DUONG-TUAN-KIEM.md` |
| Peer desktop CTX | `docs/context/features/patrol.md` · `docs/context/24-TUAN-DUONG-DUONG-BO.md` |
| DOMAIN-MAP | `Linm.RMMS.WebService/docs/DOMAIN-MAP.md` · Patrol |
| API | `PatrolSessionsController` · `PatrolSessionsBffController` |
| DTO | `PatrolSessionDtos.cs` · `PatrolCheckInDtos.cs` |
| Entity | `PatrolSessionEntity` · `PatrolCheckInEntity` · `rmms_patrol_sessions` / `rmms_patrol_check_ins` |

## 4. API Live (prefix)

| Surface | Prefix |
|---------|--------|
| API | `api/v1/patrol/sessions` (+ `/{id}/check-ins` · `/{id}/plan-points`) |
| Web BFF (cite) | `web-bff/api/v1/patrol/sessions` |
| Mobile BFF (HARD) | `mobile-bff/api/v1` · `mobileApiBase()` / `VITE_MOBILE_API_URL` · **cấm** FE gọi web-bff |
| Catalog | `integration/road-routes/search` · **no seed** · miss → `--` |
| Người TD-02/TK-01 | `GET patrol/actors` · user/emp theo quyền tuần · default = nhân viên đang đăng nhập |
| Users (kết ca) | `integration/users?search=` · Mobile.Bff forward |
| Profile | `auth/profile` |
| Files | `files/init` · `files/{id}/object` · `files/commit` |

## 5. HARD rules (product)

| Rule | |
|------|--|
| Nhãn | `useFormOptions()` / copy key · **cấm** hardcode tiếng Việt trên form |
| GPS | `navigator.geolocation` · Pattern B: deny → báo **khi bấm** submit · **cấm** khóa nút trước · **cấm** tọa độ mẫu |
| Ca đang mở | `GET patrol/sessions?status=Đang tuần` · lọc `PatrolType` client |
| Không mở ca trùng | cùng user + tuyến + loại đang `Đang tuần` → về hub ca |
| BE | ONLY `Linm.RMMS.WebService` + DOMAIN-MAP |

## 6. Persona

| Màn | Ai |
|-----|-----|
| TD-* | Nhân viên tuần đường (BDTX) |
| TK-* | Cán bộ QLĐB (VP / Khu) — không lẫn ca tuần đường |

## 7. Shell phone — URL, vai, back, tab, cuộn, nút form (2026-12-03)

Áp cho mọi màn của app `Linm.Web.RMMS.Mobile` (v1, `VITE_ENABLE_VIEW_V2=false`). SSOT là code + test, không chép luật sang màn.

> **2026-12-05:** view v2, vai Cục (`cuc`) và mọi route alias **đã xóa khỏi code** — app một bản, vai: tuần đường · tuần kiểm · quản lý; route = URL (`/cuc/x` → `/x`, `/cuc/{khu}` → `/khu/{khu}`). Chi tiết: `docs/plan/drop-cuc-v2/plan.md` (repo MFE).

| Chủ đề | Luật | SSOT (repo app) |
|--------|------|-----------------|
| URL không tiền tố `/cuc` | Chỉ đổi thanh địa chỉ, route trong app giữ `/cuc/*`. Trùng: kho `/m/tai-san/kho`, phiếu `/m/nghiem-thu/phieu/…`, khu `/m/khu/{khuKey}`, trang chủ Cục giữ `/m/cuc`. `/m/cuc/*` cũ vẫn mở + tự thay địa chỉ. Đường khách thêm `/m/duong-day-nong` (GHA `VITE_RMMS_MOBILE_GUEST_PATHS`) | `src/router/cucPublicPaths.ts` |
| Ô Views | Chỉ admin (gói `ADMIN` / `ADMIN-RMMS`), 3 vai thử TĐ / TK / QL, không có Cục. `MANAGER-RMMS` và chức danh nhiều view không còn ô chọn | `src/services/auth/viewRoleRules.ts` (`ADMIN_TEST_VIEWS`) |
| Back | Header, phím back máy, Hủy / lưu form đều qua bảng `RULES`. Màn nhiều hub về trang đã mở nó. Không bao giờ back vào form. Màn không tự ghi đích back | `src/router/appBack.ts` · `appHistory.ts` |
| Ẩn tab dưới | Form + màn có thanh nút hành động (`ACTION_SCREENS`). List / hub chỉ có nút từng dòng giữ tab | `src/pages/WebRmmsShell/tabBarRules.ts` |
| Giữ vị trí cuộn | Back mở lại đúng chỗ (cả vùng cuộn con), chờ list tải tối đa 2,5 s; trang mới mở từ đầu | `src/router/scrollMemory.ts` · `useScrollMemory.ts` |
| Thanh nút form | Sau vùng cuộn, `flex-shrink: 0`, nền card, viền trên, safe-area. Phụ trái, chính phải. Phá huỷ viền đỏ `#c2271d` nền trắng. Sheet: thanh là con cuối | `/review-actions-button` · `docs/url-tieng-viet.md` |

Thêm route mới → dòng `RULES` (+ `FORM_PATTERNS` nếu form) + `ACTION_SCREENS` nếu có thanh nút + test.

## 8. Chụp ảnh hiện trường — flash, camera sau (2026-12-04)

Lý do: ảnh chụp đêm ngoài hiện trường bị tối. Bắt buộc chụp bằng camera — **cấm** chọn ảnh thư viện.
**Cấm** mở app camera của máy (`<input capture>`) trên Android: One UI / Android tắt tab Chrome vì thiếu bộ nhớ («Unable to complete previous operation due to low memory», S22 Ultra) → trang tải lại, mất ảnh + form.

| Thiết bị | Nút «Chụp» | SSOT (repo app) |
|----------|-----------|-----------------|
| iPhone / iPad | App camera của máy: `<input type="file" accept="image/*" capture="environment">` — **không** `multiple`. Ảnh `lastModified` trước lúc bấm (trừ 5 s) bị loại + toast `cap.cameraOnly` / `pgc.toast.cameraOnly` | `src/shared/capture/nativeCapture.ts` (`nativeCameraPreferred`, `freshShots`) |
| Android | Camera trong trang, **luôn camera sau** (`facingMode: exact environment`, OverconstrainedError → `ideal`). **Icon flash** góc phải trên: `torch` của track; không torch nhưng `ImageCapture` có `fillLightMode: flash` → nháy khi chụp; không hỗ trợ → ẩn icon. Ảnh `ImageCapture.takePhoto()` (độ phân giải cảm biến), lỗi → cắt khung video | `liveFlash.ts` · `useLiveFlash.ts` · `FlashButton.tsx` · `openEnvironmentCamera({ rearOnly })` |
| Máy tính | Webcam trong trang (`ideal environment`), không hộp thoại chọn file | như Android |

Nhận diện: `nativeCameraPreferred` = UA iPhone/iPad/iPod hoặc Macintosh + cảm ứng (iPadOS). `isMobileDevice` (ép camera sau) = Android/iOS/`userAgentData.mobile`/UA `X11; Linux` + `pointer: coarse` (Chrome Android «Trang web cho máy tính»); Windows luôn không.
Phạm vi: `RouteCaptureControl` (prop `nativeCapture`, mặc định `true` — check-in, sự cố, tuần kiểm, nhật ký, phát hiện, tiến độ, nghiệm thu) + `PhotoGeoPage`. `trainGuide` (chụp huấn luyện AI) luôn camera trong trang. Ngoài phạm vi: CamPatrol quét AI, `AssetAiDetectPage`; `AssetCollectPage` vốn dùng `capture`.
Ảnh đi đúng luồng cũ (`onPick` → GPS, ghim, upload). **Thu nhỏ trước khi tải** (`src/shared/image/shrinkPhoto.ts`, `FIELD_PHOTO`: cạnh dài 2560 px, JPEG 0,85, JPEG/PNG ≤ 2 MB giữ nguyên) — takePhoto 12 MP chụp đêm > 5 MB bị FileService 422. Khung ảnh hiện dung lượng file gửi lên (`cap.size`). FileService từ chối (400/413/415/422) → hiện đúng `toastMessage`, ẩn Thử lại (`uploadError.ts`). Hướng máy đọc song song lúc bấm (iOS chặn mở camera nếu chờ async trước `click()`). Tỉ lệ ảnh đo trên chính ảnh (`readImageAspect`, takePhoto 4:3 ≠ khung xem 16:9). Design: `Linm.Web.RMMS.Mobile/docs/plan/camera-native-flash/`.

## 9. Ngày trên màn — `dd/mm/yyyy` (2026-12-20)

Mọi ngày trên phone web đọc `dd/mm/yyyy` (có giờ: `dd/mm/yyyy HH:mm`), không theo ngôn ngữ máy.

| Việc | Dùng | Cấm |
|------|------|-----|
| Chữ hiển thị | `formatIctDisplay` (`src/shared/datetime/formatIctDisplay.ts`) — mặc định `dmy` | `order: 'ymd'` trên màn · in thẳng `yyyy-MM-dd` từ filter / DTO · `toLocaleString` |
| Ô nhập ngày / ngày giờ | `DateInput` (`src/shared/datetime/DateInput.tsx`) — `value` / `onChange` vẫn `yyyy-MM-dd` / `yyyy-MM-ddTHH:mm`, bấm mở picker của máy | `<input type="date">` / `type="datetime-local"` trần (máy tiếng Anh hiện `mm/dd/yyyy`) |

Ô dùng `Input` của common: `<DateInput as={Input} asProps={{ fullWidth: true }} />`. CSS nhắm ô ngày: `input[data-date-input]`.
Giữ nguyên: nhãn ca `dd/MM` (`ictDayMonth`), ô giờ ca `type="time"`, bản in chính thức (`src/print/`), giá trị gửi API.

## Version meta

| Field | Value |
|-------|-------|
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| contentHashSource | `IMPLEMENT-SCREENS.md` + `SUBMIT-VALIDATE.md` + this file |
| writtenAt | `2026-09-27T06:39:33.767Z` |
| taskId | `task_0a76198d` |
| changeScope | `edit_page` |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | `done` | `done` | `2026-09-27T14:54:24.188Z` |
| mobile | — | — | — |
