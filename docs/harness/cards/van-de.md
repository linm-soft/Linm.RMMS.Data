# Harness — Vấn đề (`van-de`)

> schemaVersion 2 · updatedAt 2026-12-05T02:35:51Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-incident` (context `docs/context/features/web-rmms-incident.md` · specs `specs/web-rmms-incident`) · `hangMucCode` `06`.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
Tính năng «Vấn đề» gồm 4 màn trong `/van-de`. **Danh sách** sự cố: mặc định lọc hôm nay (giờ ICT); có chip trạng thái / mức độ, sheet lọc (tuyến · loại · trạng thái · khoảng ngày), nhóm theo đơn vị và tab «Bản đồ sự cố». **Chi tiết** `/van-de/:id`: thông tin, ảnh có ghim; nút Trao đổi · Ước lượng · Giao việc xử lý · Đóng sự cố. **Tạo** `/van-de/moi`: form `IncidentCreatePage`, chi tiết ở card [`phan-anh`](phan-anh.md). **Mẫu kiểm tra** `/van-de/checklist`: cấu hình hạng mục theo loại tài sản. Lối vào chính là hub «Vấn đề và công việc» (tab shell «Vấn đề»). Người đăng nhập đọc theo phạm vi dữ liệu. Tạo cần `rmms-mobile:incident:create`, giao việc cần `incident:assign`; v1 đang bật `UI_PERMISSION_OFF` nên FE mở hết.

## 2. Màn & route
Route `van-de` → `WebRmmsIncidentLayout` (tiêu đề shell «Vấn đề», khung 430) — `src/index.tsx:1288`–`:1293`, layout `src/pages/WebRmmsIncident/WebRmmsIncidentLayout.tsx:7`–`:20`. Lazy chunk `van-de` — `src/index.tsx:516`–`:559`. Hằng route: `src/pages/WebRmmsIncident/paths.ts:2`–`:50`. Bí danh native `/incident` · `/incident/new` · `/incident/:id` → redirect sang `/van-de…` — `src/index.tsx:1400`–`:1411`, `src/pages/WebRmmsIncident/aliasRedirects.tsx:6`–`:18`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/van-de` (`?view=map` · `?status` · `?from&to` · `?group` · `?sessionId` · `?focus&lat&lng`) | `IncidentListPage` — `src/pages/WebRmmsIncident/IncidentListPage.tsx:167` | Segment Danh sách / Bản đồ — `:563`–`:582` · `GisMapPage embedded incidentOnly` — `:583`–`:598` (`src/pages/WebRmmsGis/GisMapPage.tsx:555`) · `ManagerFilterBand` — `:605`–`:634` · chips — `:635`–`:680` · banner «Nhận diện sự cố» — `:681`–`:707` · `IncidentListCard` — `:442`–`:559` · FAB — `:728`–`:739` · sheet lọc — `:740`–`:869` |
| `/van-de/moi` | `IncidentCreatePage` — `src/pages/WebRmmsIncident/IncidentCreatePage.tsx:313` | xem card [`phan-anh`](phan-anh.md) mục 2–5 (cùng component) |
| `/van-de/checklist` | `IncidentChecklistConfigPage` — `src/pages/WebRmmsIncident/IncidentChecklistConfigPage.tsx:35` | tìm loại tài sản — `:190`–`:223` · tabs + dòng hạng mục — `:226`–`:293` · khối xác nhận — `:295`–`:313` · ActionBar — `:315`–`:340` |
| `/van-de/:id` | `IncidentDetailPage` — `src/pages/WebRmmsIncident/IncidentDetailPage.tsx:83` | `DetailView` — `:207`–`:289` · ảnh `RouteCaptureControl mode="view"` / `IncidentPhotoGallery` — `:291`–`:300` · thao tác — `:302`–`:334` · ghi chú đóng + ActionBar — `:336`–`:367` |

Lối vào:
- Tab shell «Vấn đề» trỏ về hub «Vấn đề và công việc» (không trỏ thẳng `/van-de`) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:122`–`:126`. Hằng `incident: '/van-de'` — `src/pages/WebRmmsShell/paths.ts:13`.
- Hub `IssueHubPage`: ô «Vấn đề đang mở» → `/van-de?status=open&from=…&to=…` (hôm nay); «Ghi sự cố» → `/van-de/moi`; «Giao việc xử lý» → `/van-de`; «Quản lý vấn đề»; «Bản đồ sự cố» → `?view=map`; «Mẫu kiểm tra» → `/van-de/checklist` — `src/pages/WebRmmsIssueHub/paths.ts:12`–`:24`, `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:41`–`:43`, `:128`–`:153`, `:155`–`:188`, `:210`–`:229`.
- Thanh tab ẩn ở `/van-de/checklist` và `/van-de/:id` (có ActionBar) — `src/pages/WebRmmsShell/tabBarRules.ts:13`–`:14`, `:39`.

Ngoài phạm vi card: `/van-de/trao-doi` (`WebRmmsIncidentChat`) · `/uoc-luong` · `/cong-viec?mode=assign`. Card này chỉ ghi lối sang các màn đó.

## 3. Luồng dữ liệu
1. Mở `/van-de`: đọc bộ lọc từ sessionStorage `rmms.incident.listFilter`; chưa có thì mặc định hôm nay ICT. Query `?group` `?from` `?to` `?status` (từ hub) ghi đè và lưu lại — `IncidentListPage.tsx:86`–`:121`, `:192`–`:203`.
2. Có `?sessionId` (danh sách theo đợt tuần kiểm): `GET api/v1/patrol/sessions/{id}` + `GET api/v1/patrol/findings?sessionId&page=1&pageSize=50`. Từ đó khoanh `routeName` + `kmFrom/kmTo` và nối `incidentId` → phát hiện — `IncidentListPage.tsx:254`–`:267`, `src/services/patrol/endpoint.ts:67`–`:69`, `:274`–`:277`, `:479`–`:491`.
3. `GET api/v1/incident/incidents?page=1&pageSize=50&search&status&severity&incidentType&routeName&kmFrom&kmTo&fromDate&toDate&group`. Chỉ lấy trang 1, tối đa 50 dòng, kèm `summary` nhóm đơn vị — `IncidentListPage.tsx:269`–`:284`, `src/services/incident/endpoint.ts:203`–`:241`. Mất mạng → banner «Mất sóng — không giả dữ liệu.», danh sách rỗng — `IncidentListPage.tsx:240`–`:246`. Lỗi → banner + toast — `:285`–`:297`.
4. Danh mục tuyến cho sheet lọc: `GET api/v1/integration/road-routes/search` (pageSize 200) — `IncidentListPage.tsx:345`–`:357`, `src/services/patrol/lookups.ts:82`–`:101`.
5. Chip / sheet / nhóm đổi `applied` → ghi sessionStorage → tải lại (bước 3) — `IncidentListPage.tsx:359`–`:415`. Chip mức độ **không** lưu vào bộ lọc — `:208`, `:673`–`:675`.
6. Tab «Bản đồ sự cố»: `GisMapPage` nhận cùng bộ lọc (trừ search / group); bấm pin → `/van-de/:id` — `IncidentListPage.tsx:583`–`:598`. Card này chưa đọc API bản đồ.
7. Thẻ: bấm → `/van-de/:id`. Nút: Trao đổi → `/van-de/trao-doi?id=`; Gọi → `tel:`; Giao việc → `/cong-viec?incidentId=&mode=assign`; Bản đồ → đổi segment — `IncidentListPage.tsx:421`–`:440`, `:491`–`:553`, `paths.ts:34`–`:44`.
8. Mở `/van-de/:id`: `GET api/v1/incident/incidents/{id}` — `IncidentDetailPage.tsx:103`–`:128`, `endpoint.ts:243`–`:248`. Có `?peer=chat|estimate` → `replace` sang trao đổi / ước lượng — `IncidentDetailPage.tsx:130`–`:138`. Nhãn mức độ lấy từ `GET api/v1/incident/incidents/init-data` (`severities`), lỗi thì dùng danh mục tĩnh — `src/pages/WebRmmsIncident/useIncidentSeverities.ts:6`–`:23`, `endpoint.ts:296`–`:312`.
9. Bấm «Định vị» → `/van-de?view=map&focus=&lat=&lng=` — `IncidentDetailPage.tsx:235`, `paths.ts:17`–`:18`. Bấm «Đóng sự cố» → `POST api/v1/incident/incidents/{id}/close` `{ note }` → cập nhật row + toast — `IncidentDetailPage.tsx:140`–`:160`, `endpoint.ts:250`–`:256`.
10. `/van-de/checklist`: lấy loại tài sản (`incidentEndpoint.fetchAssetTypes('')` → `api/v1/integration/asset-types`) → `GET api/v1/incident/checklist?assetTypeCode` → các thao tác `POST tabs` · `POST lines` · `PATCH tabs/{id}` · `PATCH lines/{id}` (tên · `showOnTemplate` · `sortOrder`) · `DELETE tabs/{id}` · `DELETE lines/{id}`. Thao tác xong tải lại mẫu — `IncidentChecklistConfigPage.tsx:53`–`:95`, `:116`–`:183`, `endpoint.ts:348`–`:350`, `:378`–`:426`. Lên / xuống = 2 lần PATCH `sortOrder` — `IncidentChecklistConfigPage.tsx:167`–`:183`.
11. FAB «+» / banner → `/van-de/moi` → `POST api/v1/incident/incidents` (luồng đầy đủ: card [`phan-anh`](phan-anh.md) mục 3) — `IncidentListPage.tsx:686`, `:735`, `IncidentCreatePage.tsx:1241`.

State giữa màn: sessionStorage `rmms.incident.listFilter` (truyền `filterKey` để màn khác dùng chung view mà không đè bộ lọc) — `IncidentListPage.tsx:72`–`:73`, `:86`. Query URL như bảng mục 2.

## 4. Quyền & luật nghiệp vụ
- Thấy danh sách / chi tiết: FE không có cổng khách hay kiểm mã đọc (chưa thấy trong code). BE `GET incidents` và `GET incidents/{id}` cần `rmms-field:incidents:read` \| `rmms-mobile:incident:read` — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs:25`–`:47`, `:59`–`:77`.
- Phạm vi dữ liệu BE: list lọc `access.WhereVisibleIncidents` (`IPatrolDataScope`) — `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentRecordService.cs:89`–`:91`. Chi tiết: khác công ty (claim allowed companies) → 403; ngoài phạm vi (`CanSeeAsync` → `SeesIncident`) → 404 — `IncidentRecordService.cs:321`–`:350`, `:921`–`:925`.
- Tạo (FAB, banner «Nhận diện sự cố», nút header «Mẫu kiểm tra»): v2 theo mã `rmms-mobile:incident:create` trên hồ sơ (`issueAccessV2`, không đọc `UI_PERMISSION_OFF`); v1 dùng `camIncidentAccess` — `IncidentListPage.tsx:177`–`:179`, `:325`–`:343`, `src/services/auth/v2Access.ts:58`–`:68`, `src/pages/WebRmmsIncident/camIncidentAccess.ts:10`–`:13`. Hiện `UI_PERMISSION_OFF = true` → v1 mở cho mọi người — `src/services/auth/uiPermission.ts:6`. Mã quyền — `src/services/auth/rmmsMobilePerm.ts:12`, `:18`.
- Nút Giao việc trên thẻ: v2 `incident:assign`, v1 `camIncidentCanAssign`. Ẩn khi danh sách theo đợt (`?sessionId`) — `IncidentListPage.tsx:190`, `camIncidentAccess.ts:15`–`:18`.
- Chi tiết: «Đóng sự cố» khi có `incident:create` **và không** có `incident:assign`; «Giao việc xử lý» khi có `incident:assign` — `camIncidentAccess.ts:20`–`:24`, `IncidentDetailPage.tsx:91`–`:92`. Chi tiết **không** đọc `issueAccessV2` (khác danh sách). Khối đóng ẩn khi `status` là `closed` hoặc `completed` — `IncidentDetailPage.tsx:77`–`:80`, `:336`, `:353`.
- BE close cần `rmms-field:incidents:write` \| `incident:create` \| `incident:assign` — `IncidentsController.cs:156`–`:168`. `CloseAsync` đặt `status = "closed"` và **không lưu** `note` (request không được dùng) — `IncidentRecordService.cs:587`–`:596`.
- Lọc trạng thái: `open` là bộ lọc (BE = `new` + `in_progress`), không phải trạng thái lưu. Chip «Mới» gửi `open` — `IncidentRecordService.cs:96`–`:103`, `src/pages/WebRmmsIncident/lookupStatic.ts:380`–`:383`. FE chỉ nhận `'' | open | new | in_progress | completed | closed` — `IncidentListPage.tsx:146`–`:152`. Kind `Broken` cũ → `Damage` — `:130`–`:136`. Từ ngày > đến ngày → đổi chỗ — `:123`–`:128`. BE lọc ngày theo `RequestedAt` trong khoảng ICT — `IncidentRecordService.cs:143`–`:147`.
- Danh sách theo đợt (`?sessionId`): bấm thẻ → phiếu phát hiện `/phat-hien/:sessionId/:findingId`, chưa có phiếu thì lập mới kèm `state`. Badge thẻ = Lập phiếu / Chờ xác nhận / Đạt / Chưa đạt — `IncidentListPage.tsx:421`–`:456`.
- Mẫu kiểm tra: FE hiện nút «Xóa» khi `packageCode` = `ADMIN` / `ADMIN-RMMS` hoặc user `linm-soft` / `linm-admin` — `IncidentChecklistConfigPage.tsx:39`–`:41`, `src/services/auth/mimicUser.ts:116`–`:119`. BE xoá tab / hạng mục chỉ cho quản trị (`RmmsCatalogAdmin.IsAdminAsync`, chưa đọc chi tiết) → 403 «Chỉ quản trị được xóa hạng mục.» — `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentChecklistService.cs:126`, `:206`, `:320`–`:321`. Controller checklist không có attribute quyền — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentChecklistController.cs:8`–`:20`.
- Mẫu kiểm tra, bắt buộc: thêm / đổi tên tab hoặc hạng mục phải nhập tên («Nhập tên.») — `IncidentChecklistConfigPage.tsx:119`–`:124`.
- `road-routes/search` chỉ cần đăng nhập — `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs:37`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block **Danh sách** (`IncidentListPage`):
- Header actions (Mẫu kiểm tra · Lọc) → SegmentedControl Danh sách / Bản đồ sự cố → `ManagerFilterBand` (badge lọc + nhóm Khu / Văn phòng / Phòng) → Chips khoảng ngày → Chips trạng thái + mức độ → Banner «Nhận diện sự cố» → List `IncidentListCard` (ảnh · badge · 5 dòng: Km·tuyến·giờ / loại·mã / ghi chú / đơn vị·người phát hiện / số ảnh·định vị; actions Trao đổi · Gọi · Giao việc · Chi tiết · Bản đồ) → Empty / Loading / Banner lỗi → FAB «+» — `IncidentListPage.tsx:561`–`:739`.
- BottomSheet bộ lọc: Tìm kiếm · Tuyến (select) · Loại · Trạng thái · Từ / Đến ngày · «Hôm nay» · «Áp dụng» — `:740`–`:869`.
- Bản đồ sự cố: map nhúng chỉ lớp sự cố → pin mở chi tiết — `:583`–`:598`.

Cây block **Chi tiết** (`IncidentDetailPage`):
- DetailView (mã · trạng thái · Loại · Tuyến · Km · Mức · Định vị → bản đồ · Người phát hiện · SĐT gọi · Thời gian · Hạng mục · Mô tả · Kết quả xử lý tại chỗ) → Ảnh (xem có ghim / gallery) → Hàng thao tác Trao đổi · Ước lượng · Giao việc xử lý → Textarea ghi chú đóng → ActionBar «Đóng sự cố» — `IncidentDetailPage.tsx:192`–`:368`.

Cây block **Mẫu kiểm tra** (`IncidentChecklistConfigPage`):
- SearchField loại tài sản + gợi ý (≤ 8) → Tabs → Rows (checkbox Hiện · tên · Lên · Xuống · Sửa · Xóa) → Khối xác nhận (ô tên / tên cần xoá) → ActionBar Thêm tab · Thêm hạng mục ↔ Hủy · Lưu — `IncidentChecklistConfigPage.tsx:187`–`:342`.

**Tạo** `/van-de/moi`: cây block ở card [`phan-anh`](phan-anh.md) mục 5.

Native-only: gọi điện `tel:` người phát hiện · map SDK cho bản đồ sự cố (pin, bay tới `focus`) · xem ảnh có ghim vị trí · danh sách hiện **không** cache offline (chỉ banner) · tạo sự cố cần GPS · camera · offline (card `phan-anh`).

## 6. Bẫy đã biết
Chưa có

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/WebRmmsIncidentLayout.tsx` | `d5aa276b4e7960c6f678896bbbd4902a87578841` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/IncidentListPage.tsx` | `8b4b269f9637782e44092d96d41961ad80d373ca` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/IncidentDetailPage.tsx` | `1bf9e6020338ccdab838d789f0634acf5fc79979` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/IncidentChecklistConfigPage.tsx` | `5d2ae2f55a45d04124d5da30ea2777e1bbc4ae88` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/IncidentCreatePage.tsx` | `e250a2901806ea16c3654f1fc9662e222ab7310e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/aliasRedirects.tsx` | `15653ff1bc3a22d3836a4e01c25889d6aa9877e3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/paths.ts` | `14705b0a7a0ebd437fbebd399e4e379df7b9b708` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/camIncidentAccess.ts` | `1d92165e7ad6b73486c426b118e535182730a93d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/useIncidentSeverities.ts` | `c5bc10658c337715101b4cb80d81c2dab5459e37` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/lookupStatic.ts` | `334761f180ec1f2f8835041566c30156f7423913` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo route `van-de` · chunk `van-de` · alias `incident*`, span 5) | `8f80bde47890b0298957ff2fae5be8e1a2e2be83` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/incident/endpoint.ts` (neo `getList` · `getById` · `close` · `getInitData` · `getAssetChecklist` · `createChecklistTab`, span 40) | `125cd2a5455038a317b842b4bbb9d9aef4b8b36e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo `BASE` sessions · `FINDING_BASE` · `patrolFindingsEndpoint`, span 13) | `96fa3dee417ee8180dafc840c21e635cf3cfbb4c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/lookups.ts` (neo `searchRoadRoutes`, span 20) | `e3288b1ed1c9fc434a8d07b9a56f21c7c17507ec` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/v2Access.ts` (neo `issueAccessV2`, span 11) | `cb09865aa7dfb4cf33b96f637299900ec9ad040a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/rmmsMobilePerm.ts` (neo `incidentCreate` · `incidentAssign`) | `842626cf98b4aea67bad46b3590bf7c1505ee6e7` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/uiPermission.ts` (neo `UI_PERMISSION_OFF = true`) | `212f38cc2b1091b3b9cc724808218e1ce8a8f96f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/mimicUser.ts` (neo `isPlatformAdminId`, span 4) | `76517b574d849e4be657bb31e6990a2d1d86b006` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIssueHub/paths.ts` (neo `INCIDENT` · `issueHubPaths`, span 13) | `a565a6bdaa3c516198eac8dfb8842f3ddde1916f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIssueHub/IssueHubPage.tsx` (neo `canCreate` · `issue-act-*` · `row-issue-*`, span 3) | `5709257166366a298eea3a05389206c96c74e553` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo `incident: '/van-de'`) | `dda7bb77a228cbbf416fa5fb8a09efdb68f2dc7c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/tabBarRules.ts` (neo `/van-de/checklist` · `/van-de/:id` · `'/van-de': new Set`) | `af90747b41b1f0c0cb9de65545a64e62abdfa7b7` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo `const incident: ShellTab`, span 5) | `da0e1eebd6e489e032794989c593cba40e6f8b86` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsGis/GisMapPage.tsx` (neo `incidentOnly?: boolean;`) | `544ee23793bc18178c6f63bfda66fdc034eca0a9` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (neo route · quyền read · `init-data` · `close`, span 18) | `50748e01bec1d9a8578d039892d20ef6c7c70a86` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentChecklistController.cs` (neo route · `tabs` · `lines`, span 12) | `cad9810178bb7b6e96ce35451bfc1f491de6e069` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentRecordService.cs` (neo `GetListAsync` · `ApplyKindFilter` · `MapManyAsync` list · `GetByIdAsync` · `CloseAsync` · `CanSeeAsync`, span 30) | `8d1bf00ef5eed66aea1f6c95517984ec0e0b65de` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentChecklistService.cs` (neo `IsAdminAsync`, span 2) | `2ce42a3e90cca7792a512b2d77d08359d5fb15c7` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs` (neo route · comment quyền `search`) | `6a14deda9ea9b3411ad40a71ac9156035ae7c496` |

watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsIncident` (27 file — thư mục màn hình của `van-de`; card `phan-anh` dùng chung form nhưng không khai watchDir này).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | ✅ | `docs/context/features/web-rmms-incident.md` |
| L2 Demo | ❌ | — (STATUS: demo N/A) |
| L3 Specs | ✅ | `specs/web-rmms-incident` (status `done`) · prototype `specs/web-rmms-incident/ui/prototype/index.html` |
| L4 Real app | ✅ | `Linm.Web.RMMS.Mobile` — `src/pages/WebRmmsIncident/` |
| L5 State | ✅ | `specs/web-rmms-incident/STATUS.md` (lock trống) · sessionStorage `rmms.incident.listFilter` + query URL |
| L6 API | ✅ | `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (`api/v1/incident/incidents`) · `IncidentChecklistController.cs` (`api/v1/incident/checklist`) |

**Tài liệu:** `docs/context/features/web-rmms-incident.md` · `hangMucCode` `06` — chưa có thư mục `docs/tinh-nang/06-*/` hay `ky-hop-bo/*/tinh-nang/06-*/`.
