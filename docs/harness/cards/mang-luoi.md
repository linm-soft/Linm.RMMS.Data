# Harness — Mạng lưới đường bộ (`mang-luoi`)

> schemaVersion 2 · updatedAt 2026-12-04T17:08:17Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-ph-net` (context `docs/context/features/web-rmms-ph-net.md` · specs `specs/web-rmms-ph-net`) · hạng mục Hợp đồng: chưa xác định (bỏ `hangMucCode`).
> Card `cuc` có 2 dòng tóm tắt về màn này; card này đi sâu hơn (cả nhánh bản đồ `GisMapPage variant="net"`). Bản đồ số `/cuc/ban-do-so` (cùng `GisMapPage`, variant `asset`) **ngoài card**.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
Tra cứu mạng lưới tuyến đường bộ, **chỉ đọc**, cho cán bộ đã đăng nhập — mở từ Cục › Thông tin › «Mạng lưới». Mặc định là bản đồ tuyến (tìm tuyến / lý trình / đoạn tuyến, chạm tuyến để xem điểm, thẻ tuyến kèm danh sách đoạn); nút «Danh sách» chuyển sang danh mục tuyến `road-routes` có tìm + phân trang; bấm một dòng mở chi tiết tuyến.

## 2. Màn & route
Route khai báo — `src/index.tsx:974`–`:976` (lazy `src/index.tsx:344`–`:349`, chunk `cuc`). Hằng path — `src/pages/WebRmmsCucPublic/paths.ts:8`–`:9`, `:15`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/cuc/mang-luoi` | `NetListPage` — `src/pages/WebRmmsCucPublic/NetListPage.tsx:32` | toggle Bản đồ│Danh sách — `:89` · `GisMapPage embedded phonePublic variant="net"` — `:111` (`src/pages/WebRmmsGis/GisMapPage.tsx:573`, cờ `net` — `:583`) · `NetRouteList` — `NetListPage.tsx:123` |
| `/cuc/mang-luoi/:id` | `NetDetailPage` — `src/pages/WebRmmsCucPublic/NetDetailPage.tsx:32` | `Field` ×≤6 — `:110`–`:129` |
| `/web-rmms-ph-net` | — | `Navigate` → `/cuc/mang-luoi` (route std cũ) — `src/index.tsx:976` |

Back (`appBack`): `/cuc/mang-luoi` → `entry('/cuc/thong-tin')` · `/cuc/mang-luoi/:id` → `/cuc/mang-luoi` — `src/router/appBack.ts:40`–`:41`; màn không tự ghi đích (`NetListPage.tsx:37`, `NetDetailPage.tsx:39`).
URL v2: `mang-luoi` thuộc `CUC_STRIP` → `/v2/mang-luoi` ↔ `/cuc/mang-luoi` — `src/router/viewV2Paths.ts:15`–`:28`.

## 3. Luồng dữ liệu
Base FE: mobile BFF (`…/mobile-bff/api/v1`) — `src/services/phNet/endpoint.ts:10`, `src/services/gis/endpoint.ts:39`–`:40`; BE route SSOT dưới `api/v1/`.

**Danh sách** (`?view=list`):
1. Mở / bấm «Tìm» / đổi trang → `GET api/v1/integration/road-routes?search&page&pageSize=20` — `NetListPage.tsx:140`–`:144`, FE `src/services/phNet/endpoint.ts:87`–`:107` · BE `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs:24`–`:35`. Hiện mã · tên · chip loại tuyến / cấp đường — `NetListPage.tsx:242`–`:250`; pager khi `totalCount > 0` — `:257`.
2. Bấm dòng → `/cuc/mang-luoi/{id}` — `NetListPage.tsx:240`.

**Chi tiết**:
3. `GET api/v1/integration/road-routes/{id}` — `NetDetailPage.tsx:55`, FE `endpoint.ts:135`–`:147` · BE `RoadRoutesController.cs:67`–`:76` (404 «Tuyến … không tồn tại»). Hiện Mã · Tên · Loại tuyến · Cấp đường; Tuyến cha / Ghi chú chỉ khi có giá trị — `NetDetailPage.tsx:110`–`:129`.

**Bản đồ** (mặc định):
4. Vẽ tuyến: `GET api/v1/gis/route-segments` (đoạn thiết kế, tô màu theo tuyến) — `GisMapPage.tsx:1099`–`:1101`, FE `src/services/gis/endpoint.ts:84`–`:93` · BE `api/src/RMMS.Service.Api/Domains/Gis/Controllers/GisRouteSegmentController.cs:20`; nền mọi tuyến một lần `GET api/v1/gis/geojson/tuyen-duong?lod=corridor&take=500` — `GisMapPage.tsx:1130`–`:1137`, FE `endpoint.ts:177`–`:198` · BE `GisMapController.cs:298`.
5. Gõ ≥ 2 ký tự → `GET api/v1/gis/search-suggest?q&scope=net`; nếu không có tuyến / lý trình / đoạn → gọi lại không `scope` — `GisMapPage.tsx:898`–`:913`, `src/pages/WebRmmsGis/netSearchModel.ts:182`–`:185`, FE `endpoint.ts:150`–`:157` · BE `GisRouteSegmentController.cs:64`–`:78` (`scope=net`: tuyến tối đa 8, lý trình, đoạn thiết kế).
6. Chọn gợi ý — `GisMapPage.tsx:2299`–`:2335`, `netSearchModel.ts:45`–`:60`: **Tuyến** → fit cả tuyến + thẻ tuyến · **Đoạn tuyến** → tô tuyến, zoom đoạn, mở sheet đoạn · **Lý trình** → bay tới điểm + ghim + thẻ điểm tuyến.
7. Chạm đường tuyến / chọn Lý trình → `GET api/v1/gis/route-point?lat&lng&route&segment` — `GisMapPage.tsx:1881`–`:1890`, FE `endpoint.ts:120`–`:139` (404 → `null` → thẻ dựng từ feature đã chạm, không có tuyến → toast) · BE `GisRouteSegmentController.cs:48`–`:62`. Thẻ điểm: các dòng + «Mở Google Maps» + «Xem đoạn tuyến» — `GisMapPage.tsx:3292`–`:3341`.
8. Mở đoạn (gợi ý Đoạn tuyến · dòng đoạn trong thẻ tuyến · «Xem đoạn tuyến») → `GET api/v1/gis/route-segments/{code}` — `GisMapPage.tsx:1922`–`:1933`, FE `endpoint.ts:95`–`:100` · BE `GisRouteSegmentController.cs:81`–`:92`.
9. Thẻ tuyến «Xem chi tiết tuyến» → `GET road-routes?search={code}` rồi lấy dòng trùng mã (`exactRouteRow`) → `/cuc/mang-luoi/{id}`; không có → toast «Không tìm thấy tuyến trong danh mục.» — `NetListPage.tsx:51`–`:72`, `netSearchModel.ts:164`–`:171`, nút — `GisMapPage.tsx:3402`–`:3409`.

State giữa màn: không có store. Chế độ xem ở `?view=list` (replace, back giữ chế độ) — `NetListPage.tsx:40`–`:48`; tuyến đang chọn / đoạn / điểm chỉ là state trong `GisMapPage` (mất khi rời màn) — `GisMapPage.tsx:2306`, `:1861`.

## 4. Quyền & luật nghiệp vụ
- Chưa có token → `/dang-nhap?next=/cuc/mang-luoi` (cả list và detail) — `NetListPage.tsx:77`–`:78`, `NetDetailPage.tsx:80`–`:81`, `paths.ts:15`.
- BE road-routes list + detail cần một trong `master.road-routes.read` │ `rmms-master:road-routes:read` │ `rmms-mobile:account:read` — `RoadRoutesController.cs:23`, `:66`. Lỗi → toast thông điệp BE (hoặc «Không tải được mạng lưới.») + EmptyState «Thử lại» — `NetListPage.tsx:149`–`:160`, `:205`–`:217`.
- `api/v1/gis/*` dùng ở màn này: `GisRouteSegmentController` **không có** attribute quyền (TODO) — `GisRouteSegmentController.cs:8`; JWT theo FallbackPolicy toàn cục (ghi chú `GisMapController.cs:10`).
- Bản đồ net ẩn: tab Bản đồ số│Cao tốc — `GisMapPage.tsx:2586`; chip Lớp/Danh sách — `:2697`; legend Tài sản — `:3440`; lớp «Cầu yếu» không tải — `:1018`. Chỉ còn ô tìm (placeholder «Tìm tuyến, lý trình (VD: QL1 Km650)» — `:2666`–`:2667`), basemap Tiêu chuẩn│Vệ tinh, «Vị trí của tôi» — `:3413`–`:3438`.
- Gợi ý chỉ khi ≥ 2 ký tự — `src/pages/WebRmmsGis/searchSuggestModel.ts:8`, `:35`; chỉ hiện nhóm Tuyến · Lý trình · Đoạn tuyến (BE cũ bỏ qua `scope` vẫn bị lọc) — `GisMapPage.tsx:2437`–`:2438`, `netSearchModel.ts:63`–`:65`.
- Enter trên bản đồ net = chọn gợi ý đầu tiên của đúng chuỗi đang gõ; **không** tìm pin `geojson/all` như bản đồ tài sản — `GisMapPage.tsx:2282`–`:2288`.
- Thẻ tuyến: chỉ dòng Mã + Loại + Cấp có giá trị (không bịa) — `netSearchModel.ts:144`–`:157`; danh sách đoạn theo km, mỗi mã 1 dòng — `netSearchModel.ts:120`–`:136`; thẻ ẩn khi đang mở điểm / đoạn — `GisMapPage.tsx:3352`.
- FE `pageSize` chỉ 10/20/50/100 (khác → 20), màn dùng 20 — `endpoint.ts:16`–`:20`, `NetListPage.tsx:22`; BE mặc định 50 — `RoadRoutesController.cs:30`. Dòng thiếu `id` hoặc `code` bị bỏ — `endpoint.ts:47`–`:51`.
- Chi tiết: BE route `{id:guid}` — `RoadRoutesController.cs:67`; id rỗng → «Không tìm thấy tuyến.» không gọi API — `NetDetailPage.tsx:46`–`:50`, `:97`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block:
- `/cuc/mang-luoi` (bản đồ): Segment Bản đồ│Danh sách → SearchBar + SuggestList 3 nhóm (Tuyến · Lý trình · Đoạn tuyến) → MapView (nét tuyến) → [RoutePointCard: tiêu đề + dòng label/value + link Google Maps + «Xem đoạn tuyến»] │ [NetRouteCard: tiêu đề + dòng + list đoạn (tên · km từ–đến) + «Xem chi tiết tuyến»] │ [SegmentSheet] → hàng chip Tiêu chuẩn · Vệ tinh · Vị trí của tôi.
- `/cuc/mang-luoi?view=list`: Segment → SearchBar + nút «Tìm» → list card (mã · tên · chip loại/cấp) → Pager ‹ n/N › → EmptyState / Error + «Thử lại».
- `/cuc/mang-luoi/:id`: Card label/value (Mã · Tên · Loại tuyến · Cấp đường · [Tuyến cha] · [Ghi chú]) → EmptyState + «Thử lại».

Native-only: SDK bản đồ (vẽ tuyến, fitBounds / flyTo) · GPS «Vị trí của tôi» (quyền vị trí OS; từ chối → toast, bản đồ vẫn mở — `GisMapPage.tsx:2219`–`:2233`) · mở app Google Maps ngoài · lưu token an toàn + điều hướng đăng nhập có `next`.

## 6. Bẫy đã biết
- Chưa có dòng `[mang-luoi]` / `[*]` trong `docs/harness/LEARNINGS.md`.
- Thấy khi dựng card: `GisMapPage` dùng chung với bản đồ tài sản `/cuc/ban-do-so` — sửa nhánh `phonePublic` (không chặn `net`) ảnh hưởng cả hai màn; nhánh riêng mạng lưới luôn có điều kiện `net` (`GisMapPage.tsx:583`).
- Thấy khi dựng card: «Xem chi tiết tuyến» không dùng id của gợi ý mà tra lại danh mục theo **mã** (trang đầu, 20 dòng) — tuyến có trên bản đồ nhưng mã khác danh mục, hoặc không nằm trong 20 dòng đầu của kết quả tìm, sẽ ra toast «Không tìm thấy tuyến trong danh mục.» (`NetListPage.tsx:54`–`:65`).
- Thấy khi dựng card: user đăng nhập nhưng thiếu quyền road-routes vẫn xem được bản đồ tuyến (gis chỉ cần JWT) nhưng Danh sách / Chi tiết lỗi (`RoadRoutesController.cs:23`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/NetListPage.tsx` | `1f4390379a271c471854c4c317e5f4605e745ad1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/NetDetailPage.tsx` | `30ea91af4a114d2aee1d63b410341e6760bd55aa` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/phNet/endpoint.ts` | `f7342c2e7cd9e3522bf84fa2bfa67895793eac03` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsGis/netSearchModel.ts` | `9c6ee0f9feb96b6ee01f7e1dcdf3ccfc3b91dfec` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×5, 1 dòng) | `de0e69ac59ef3c482eeea31f07deabd6335a29f2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/paths.ts` (neo ×3, 1 dòng) | `a4b62852c92887393192c36add8277b930ae5a5f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×2, 1 dòng) | `3454c66823571de5d286546b0cc5bc8217728533` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/viewV2Paths.ts` (neo ×1, 14 dòng) | `9115f458a89a22061f12865fb78c0bd8676e6a39` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/gis/endpoint.ts` (neo ×6, 22 dòng) | `42697d00e66d1def7d9e50f08142b0f7924375c1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsGis/searchSuggestModel.ts` (neo ×2, 1 dòng) | `9a01d7fb29f2f0fc1e88d6c93806539c0f8cbf6e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsGis/GisMapPage.tsx` (neo ×11, 60 dòng) | `704d33a3d3338bafbb16321f2fb4d009986fc945` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs` (neo ×2, 2 dòng) | `4e72f25bde3676849b481c0e2c32dbc32c77e086` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Gis/Controllers/GisRouteSegmentController.cs` (neo ×5, 10 dòng) | `d1e990137b7f686744babaa5df437a46cd8890ba` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Gis/Controllers/GisMapController.cs` (neo ×2, 1 dòng) | `5760a6982b437b6139e3d0ed27c2c2110164633d` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `3bf605cb8341fb6b71b5d8d8b0d631d0fd23e2bc` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/services/phNet` (3 file). Thư mục màn `src/pages/WebRmmsCucPublic` dùng chung với card `cuc` → không khai watchDir.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-ph-net.md` |
| L2 Demo | không | — (context ghi «Demo: N/A») |
| L3 Specs | có | `specs/web-rmms-ph-net` (STATUS `done`) · prototype `specs/web-rmms-ph-net/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsCucPublic/Net*Page.tsx` + `src/pages/WebRmmsGis/GisMapPage.tsx` (variant `net`) |
| L5 State | có | `specs/web-rmms-ph-net/STATUS.md` · không có store (`?view=list` + state trong màn) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Integration/Controllers/RoadRoutesController.cs` · `Domains/Gis/Controllers/GisRouteSegmentController.cs` · `Domains/Gis/Controllers/GisMapController.cs` |

**Tài liệu:** `docs/context/features/web-rmms-ph-net.md` · `specs/web-rmms-ph-net/`
