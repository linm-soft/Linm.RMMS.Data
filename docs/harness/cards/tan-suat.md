# Harness — Tần suất (`tan-suat`)

> schemaVersion 2 · updatedAt 2026-12-05T03:43:29Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-mobile-e` (context `docs/context/features/web-rmms-mobile-e.md` · specs `specs/web-rmms-mobile-e`, màn TK-07) · chưa có `hangMucCode` trong `features.json`.
> Phạm vi card: route `/tan-suat` dưới layout `WebRmmsMobileELayout` (thư mục `src/pages/WebRmmsMobileE`). Hub Tuần kiểm (lối vào) → card [`tuan-kiem`](tuan-kiem.md).

## 1. Tóm tắt
Màn **chỉ đọc** «Kế hoạch tần suất» (TK-07) cho cán bộ tuần kiểm / quản lý: mỗi tuyến đang hoạt động là một thẻ — tên tuyến · chip **Đủ / Thiếu** · km đầu–cuối · cấp đường + quy tắc chữ · số **ca tuần đường hôm nay** / yêu cầu · số **đợt tuần kiểm tuần này** / yêu cầu. Mọi con số do BE đếm từ phiên tuần; FE không lọc, không phân trang, chỉ có nút «Làm mới».

## 2. Màn & route
Route trong `src/index.tsx:1473`–`:1475` → layout `WebRmmsMobileELayout` (khung phone 430, `data-feature="web-rmms-mobile-e"`, tiêu đề «Kế hoạch tần suất») — `src/pages/WebRmmsMobileE/WebRmmsMobileELayout.tsx:6`–`:13`; lazy chunk `tan-suat` — `src/index.tsx:159`–`:170`. Hằng path `BASE = '/tan-suat'` — `src/pages/WebRmmsMobileE/paths.ts:1`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/tan-suat` | `FrequencyPlanListPage` — `src/pages/WebRmmsMobileE/FrequencyPlanListPage.tsx:24` | nút header «Làm mới» — `:89`–`:96` · «Đang tải…» / lỗi — `:101`–`:102` · rỗng «Chưa có kế hoạch» — `:103`–`:107` · thẻ tuyến (tên · chip trạng thái · km · cấp đường + quy tắc · «Ca tuần đường/ngày: x / y · Đợt tuần kiểm/tuần: x / y») — `:56`–`:84` |

Lối vào:
- hub Tuần kiểm, nhóm Báo cáo, hàng «Tần suất» («Số lượt theo hợp đồng») — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:481`–`:488`
- deep link `/tuan-kiem?group=tan-suat` → `navigate('/tan-suat', replace)` — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:204`–`:206`
- ô «Tần suất» trong lưới «Việc tuần kiểm» của chi tiết đợt (luôn hiện, kể cả khi không được ghi điểm) — `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx:755`; đích ô — `src/pages/WebRmmsMobileA/inspectGroups.ts:23`, `:27`, `:31`
- menu module Cục, inspect › Báo cáo › «Tần suất» — `src/pages/WebRmmsCuc/moduleMenu.ts:98` (code cũ còn sót — vai Cục đã bỏ, xem mục 6)

Back: chưa thấy `/tan-suat` trong `src/router/appBack.ts`.

## 3. Luồng dữ liệu
1. Mở `/tan-suat` hoặc bấm «Làm mới» → `GET api/v1/patrol/frequency-plans?page=1&pageSize=50` — `src/pages/WebRmmsMobileE/FrequencyPlanListPage.tsx:37` (`src/services/patrol/endpoint.ts:727`–`:740`; bóc `items` hoặc mảng trần — `:713`–`:725`)
2. Mỗi dòng `PatrolFrequencyPlanDto` (`routeCode` · `routeName` · `kmFrom/kmTo` · `roadClass` · `ruleText` · `patrolDayCount` · `inspectWeekCount` · `requiredPatrolDay` · `requiredInspectWeek` · `coverageStatus` · `asOfDate` · `weekStart`) — `src/services/patrol/types.ts:654`–`:669` → thẻ ở `FrequencyPlanListPage.tsx:56`–`:84`; km qua `chainageKmOnly(chainageSpanText(...))` — `:57`–`:60`; nhãn chip từ `COVERAGE_STATUS_LOOKUP_STATIC`, nhãn cấp từ `ROAD_CLASS_LOOKUP_STATIC` — `src/services/patrol/lookupStatic.ts:184`–`:197`
3. BE (`PatrolFrequencyPlanService.GetListAsync`) — `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolFrequencyPlanService.cs:35`: lấy tuyến `RoadRoutes.IsActive` theo `SortOrder, Code` (`:52`–`:82`) → quy tắc `PatrolFrequencyRules` theo `RoadClass` (`:96`–`:109`) → đếm phiên (`:112`–`:121`, `:132`–`:141`) → km từ pin GIS `KM_POST` (`:198`–`:221`) → `coverageStatus` (`:184`–`:196`)

State giữa màn: không có — state cục bộ trong page, không store / không query param.

## 4. Quyền & luật nghiệp vụ
- Thấy màn (FE): màn **không** kiểm token hay permission; route nằm thẳng dưới shell `"/"` không có cổng đăng nhập — `src/index.tsx:960`, `:1473`. Khách / thiếu quyền → API lỗi → hiện message lỗi — `FrequencyPlanListPage.tsx:40`–`:44`.
- BE: `GET` cần `rmms-field:patrol-sessions:read` | `rmms-mobile:patrol:read` | `rmms-mobile:inspect:read` (Any) — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolFrequencyPlansController.cs:24`.
- BE phạm vi: `IPatrolDataScope.RestrictsRoutes` → chỉ trả tuyến có `Code` hoặc `Name` được phép (lọc trong bộ nhớ rồi mới phân trang) — `PatrolFrequencyPlanService.cs:51`, `:58`–`:72`.
- Ngày tính: `asOfDate` mặc định = **ngày UTC** hiện tại; tuần = thứ Hai của `asOfDate` → +6 ngày — `PatrolFrequencyPlanService.cs:46`–`:48`, `:223`–`:227`. FE không gửi `asOfDate` / `weekStart` / `routeCode` dù endpoint có nhận — `src/services/patrol/endpoint.ts:705`–`:711`, `FrequencyPlanListPage.tsx:37`.
- Đếm phiên `IsActive`, **không** `IsPaused`, `RouteCode` khớp: «Ca tuần đường/ngày» = `PatrolType == "Tuần đường"` có `PlannedDate == asOf`; «Đợt tuần kiểm/tuần» = `PatrolType == "Tuần kiểm"` trong tuần — `PatrolFrequencyPlanService.cs:23`–`:24`, `:112`–`:141`.
- Yêu cầu (`requiredPatrolDay` / `requiredInspectWeek` / `ruleText`) lấy từ quy tắc đang hoạt động khớp `RoadClass` của tuyến — `PatrolFrequencyPlanService.cs:103`–`:108`, `:127`. Tuyến chưa có cấp đường → không quy tắc, FE hiện «— cấp đường» — `FrequencyPlanListPage.tsx:72`–`:74`.
- `coverageStatus`: không có yêu cầu nào → `thieu`; có → `du` khi mọi yêu cầu có giá trị đều đạt, ngược lại `thieu` — `PatrolFrequencyPlanService.cs:184`–`:196`. Nhãn FE `thieu`=«Thiếu», `du`=«Đủ» — `src/services/patrol/lookupStatic.ts:184`–`:187`.
- Km đầu–cuối = min/max `KmFrom` của pin GIS `KM_POST` theo tên tuyến chuẩn hoá (`GisRouteCanon`), thử `Code` rồi `Name`; không có → ẩn dòng km — `PatrolFrequencyPlanService.cs:128`–`:130`, `:198`–`:221`; `FrequencyPlanListPage.tsx:70`.
- Phân trang BE: `pageSize ∈ {20, 50, 100, 200}`, khác → 50; `page < 1` → 1 — `PatrolFrequencyPlanService.cs:22`, `:43`–`:44`. FE luôn trang 1 / 50 dòng, không có nút trang sau — `FrequencyPlanListPage.tsx:37`.
- Sửa quy tắc tần suất: chưa thấy trong code Mobile (màn chỉ đọc; controller chỉ có `GET`) — `PatrolFrequencyPlansController.cs:25`.
- Lưu ý từ code (chưa có trong LEARNINGS):
  - `asOf` theo ngày **UTC** — trước 07:00 giờ VN «hôm nay» trên server là ngày hôm trước, cột «Ca tuần đường/ngày» đếm ca của hôm qua — `PatrolFrequencyPlanService.cs:46`.
  - Khi lỗi tải, màn hiện **cả** message lỗi lẫn «Chưa có kế hoạch» (`emptyHint=true` trong `catch`) — `FrequencyPlanListPage.tsx:41`–`:44`, `:102`–`:107`.
  - Hơn 50 tuyến trong phạm vi → các tuyến sau bị cắt, không báo — `FrequencyPlanListPage.tsx:37`, `PatrolFrequencyPlanService.cs:68`–`:71`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `FrequencyPlanListPage`:
- Header (tiêu đề «Kế hoạch tần suất» · action «Làm mới») → Loading / ErrorText / EmptyState(«Chưa có kế hoạch») → List(Card: tên tuyến · chip Đủ/Thiếu · km · cấp đường + quy tắc · «Ca tuần đường/ngày» · «Đợt tuần kiểm/tuần»)

Native-only: không — màn chỉ đọc, không GPS / camera / offline. (Có thể thêm kéo-để-làm-mới thay action header.)

## 6. Bẫy đã biết
- [*] 2026-12-05 · Vai Cục (`cuc`) và view v2 (`VITE_ENABLE_VIEW_V2`) **đã bỏ** (quyết định user). Code MFE/BE còn nhánh `cuc` / `v2` chờ dọn (`docs/plan/drop-cuc-v2/plan.md` repo MFE) — card không mô tả chúng như luồng đang dùng; ghi «code cũ còn sót». Trang chủ `/trang-chu` (= `CucPublicHomePage`) và trang công khai `/cuc/*` vẫn dùng.

(Chưa có dòng `[tan-suat]`.)

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileE/FrequencyPlanListPage.tsx` | `18f3dd21cf1ac61548a614021600105edd45adef` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileE/WebRmmsMobileELayout.tsx` | `2447c5b1a2a90c402582c0e78329b9f00919ddfa` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileE/paths.ts` | `c570489caa5d0cc7c18347b2d9c1ce5ea999073b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×1, 3 dòng) | `4db85b6ce48f9c311011957a1d6d199aba485bb9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×1, 15 dòng) | `0964228d0d69ea618bbbc7cd4b28e371b61ca356` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/lookupStatic.ts` (neo ×2, 8 dòng) | `fab7ff8611e68adfd66938b970514a85a9cf8969` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/types.ts` (neo ×1, 16 dòng) | `4588b494155df6bcffb242fed1c71eb00f47bedc` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectHubPage.tsx` (neo ×2, 5 dòng) | `e53df4573084089d41bb2df8c62a9eaf34ef9856` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/inspectGroups.ts` (neo ×2, 1 dòng) | `3bea04ac0b050227c2c93603bbcfc92a5d36825f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx` (neo ×1, 1 dòng) | `ddb5cbee5a8af894c9c6b24df9c9e5914870ddf4` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/moduleMenu.ts` (neo ×1, 1 dòng) | `0838f7de80f48640a16353a1e1ab75d95faa797d` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolFrequencyPlansController.cs` | `3cd5a8024dd66e01e63a33c6c0523e06b130bea3` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolFrequencyPlanService.cs` | `b4dc9a2739664bdfa02892a1de1ba3879fba528f` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMobileE` (4 file).

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-mobile-e.md` |
| L2 Demo | không | — (STATUS ghi «demo: N/A») |
| L3 Specs | có | `specs/web-rmms-mobile-e` (STATUS `done`) · prototype `specs/web-rmms-mobile-e/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMobileE/*` + `src/services/patrol/endpoint.ts` (`patrolFrequencyPlansEndpoint`) |
| L5 State | có | `specs/web-rmms-mobile-e/STATUS.md` · không có store (state cục bộ) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Patrol/Controllers/PatrolFrequencyPlansController.cs` (+ `Services/PatrolFrequencyPlanService.cs`) |

**Tài liệu:** `docs/context/features/web-rmms-mobile-e.md` · `specs/web-rmms-mobile-e/`
