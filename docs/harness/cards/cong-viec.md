# Harness — Công việc (`cong-viec`)

> schemaVersion 2 · updatedAt 2026-12-05T00:58:15Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-work` (context `docs/context/features/web-rmms-work.md` · specs `specs/web-rmms-work`) · chưa có `hangMucCode` trong `features.json`.
> Phạm vi card: `/cong-viec` (danh sách · chi tiết `:id` · form giao việc `?mode=assign`). Màn con `/cong-viec/tien-do` · `/nhat-ky` · `/trao-doi` là tính năng riêng (`WebRmmsMntProgress` · `WebRmmsMntLog` · `WebRmmsMntChat`) — card này chỉ ghi lối sang.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
Danh sách công việc bảo dưỡng (work order) cho nhân viên / quản lý đã đăng nhập: lọc theo tuyến + khoảng ngày (mặc định hôm nay, ICT), chip trạng thái, ô tìm, dải nhóm theo đơn vị (Khu / Văn phòng / Phòng). Bấm thẻ → chi tiết (hạn, tiến độ, người được giao, sự cố nguồn, tiến trình) với dock nút sang Trao đổi / Cập nhật trạng thái / Nhật ký / Ước lượng. Quản lý có quyền giao việc mở form «Giao việc» (`?mode=assign`) từ một sự cố hoặc một ca tuần đường. Tab «Công việc» trên thanh tab dưới.

## 2. Màn & route
Route khai báo — `src/index.tsx:1300`–`:1307` (lazy chunk `cong-viec` — `src/index.tsx:591`–`:612`). Hằng path — `src/pages/WebRmmsWork/paths.ts:2`–`:34`. Layout `WebRmmsWorkLayout` (khung phone 430, `useFormOptions('web-rmms-work')`) — `src/pages/WebRmmsWork/WebRmmsWorkLayout.tsx:7`–`:21`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/cong-viec` | `WorkListPage` — `src/pages/WebRmmsWork/WorkListPage.tsx:101` | `ManagerFilterBand` (nhóm đơn vị) — `:308` · ô tìm — `:334` · chip trạng thái — `:343` · ghi chú phạm vi sự cố — `:363` · hàng «Giao việc xử lý» — `:368` · thẻ công việc + `WorkFacts` — `:418`–`:531` (`src/pages/WebRmmsWork/workFacts.tsx:118`) · sheet Bộ lọc — `:534` |
| `/cong-viec?mode=assign&incidentId=…` \| `&reportId=…` | `AssignFormPage` (render thay list khi `mode=assign`) — `WorkListPage.tsx:300`–`:302`, `src/pages/WebRmmsWork/AssignFormPage.tsx:47` | nguồn — `:310` · Người nhận — `:323` · Đơn vị bảo dưỡng — `:352` · Hạng mục — `:375` · Hạn xử lý — `:408` · Tuyến / lý trình — `:437` · Ghi chú — `:450` · dock Hủy / Giao — `:468` · `LeaveConfirmModal` — `:490` |
| `/cong-viec/:id` | `WorkDetailPage` — `src/pages/WebRmmsWork/WorkDetailPage.tsx:36` | thẻ tóm tắt — `:133`–`:221` · «Thông tin vấn đề» (`IncidentListCard`) — `:222`–`:265` · «Tiến trình xử lý» (`WorkTimeline`) — `:266`–`:275` · ghi chú chỉ xem — `:276` · action dock — `:284`–`:333` |
| `/web-rmms-giao-viec-ql-hat` | alias → `Navigate replace` sang `/cong-viec` — `src/index.tsx:1304`–`:1307`, `src/pages/WebRmmsWork/aliasRedirects.tsx:14`–`:16` | — |
| `/work` (URL `/m/work` cũ) | đổi sang `/cong-viec` giữ query — `src/router/mobilePublicBase.ts:70` | — |

Lối vào: tab «Công việc» (`tabWork`) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:128`–`:132`, tab sáng cả khi ở `/uoc-luong` — `:159`, hằng `src/pages/WebRmmsShell/paths.ts:14`. Giao việc từ sự cố — `src/pages/WebRmmsIncident/paths.ts:34`–`:35`; từ ca tuần đường — `src/pages/WebRmmsMobileA/paths.ts:21`–`:22`; link dashboard Cục (`group` · `from` · `to` · `status` / `overdue=1`) — `src/pages/WebRmmsCuc/dashboardLinks.ts:24`; yêu cầu kiểm tra (Quản lý) → `/cong-viec/{workOrderId}` hoặc `/cong-viec?mode=assign` — `src/pages/WebRmmsQuanLy/InspectRequestPage.tsx:179`.
Back (`appBack`): `/cong-viec` → trang chủ vai · `/cong-viec/:id` → `/cong-viec` · `tien-do` / `nhat-ky` / `trao-doi` / `/uoc-luong` → `entry('/cong-viec')` — `src/router/appBack.ts:130`–`:135`.
Thanh tab dưới ẩn ở `/cong-viec/:id` (action dock) và khi `mode=assign` — `src/pages/WebRmmsShell/tabBarRules.ts:15`, `:38`, `:80`.

## 3. Luồng dữ liệu
Base FE: `…/mobile-bff/api/v1` (`VITE_MOBILE_API_URL`) + `'/maintenance/work-orders'` — `src/services/patrol/endpoint.ts:66`, `:72`; BE `[Route("api/v1/maintenance/work-orders")]` — `api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/WorkOrdersController.cs:14`.

1. Mở `/cong-viec` → đọc bộ lọc từ `sessionStorage` `rmms.work.listFilter` (mặc định tuyến trống, từ = đến = hôm nay ICT); URL `group` / `from` / `to` đè và ghi lại — `WorkListPage.tsx:30`, `:41`–`:73`, `:122`–`:132`. Chip trạng thái lấy giá trị đầu từ `?status=` / `?overdue=1` — `:137`.
2. Online → `GET api/v1/maintenance/work-orders?search&incidentId&routeName&fromDate&toDate&group&status|overdue=1&page=1&pageSize=50` — `WorkListPage.tsx:181`–`:192`, FE `src/services/patrol/endpoint.ts:602`–`:617` · BE `WorkOrdersController.cs:24`–`:61`, `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs:69`–`:205`. Kết quả: `items` → thẻ; `summary` → `ManagerFilterBand` — `WorkListPage.tsx:193`–`:194`, `:308`–`:333`. Offline → list rỗng + toast «Mất sóng — không giả dữ liệu.» — `:169`–`:177`; lỗi → toast message lỗi — `:195`–`:204`. Ô tìm debounce 300 ms — `:161`–`:166`.
3. Song song nạp danh mục tuyến cho sheet lọc: `GET api/v1/integration/road-routes/search` (pageSize 200) — `WorkListPage.tsx:237`–`:249`, `src/services/patrol/lookups.ts:90`, `:99`–`:101` · BE `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs:37`–`:38`.
4. Thẻ hiện: tiêu đề (`title ?? code`) · dòng đơn vị · Tuyến / Lý trình (lý trình lấy từ `description` của phiếu giao, không có thì km sự cố) · người được giao · SĐT (link gọi) · thời gian giao · hạn + «Còn …» / «Quá hạn …» (tự cập nhật 15 s) · tình trạng — `WorkListPage.tsx:443`–`:460`, `workFacts.tsx:26`–`:32`, `:49`–`:93`, `:118`–`:185`.
5. Bấm thẻ → `/cong-viec/{id}` — `WorkListPage.tsx:424` → `GET api/v1/maintenance/work-orders/{id}` — `WorkDetailPage.tsx:61`, FE `endpoint.ts:626`–`:629` · BE `WorkOrdersController.cs:73`–`:91`, `WorkOrderService.cs:229`–`:296`. DTO kèm cờ `canChat` · `canProgress` · `canAssign` · `canReview`, ảnh và mốc trạng thái — `WorkOrderService.cs:274`–`:288`. Mốc «Tiến trình xử lý» dựng từ `deriveTimelineRows` (lọc started · photo · progress · finished · review · done) — `WorkDetailPage.tsx:110`–`:114`. Sự cố nguồn: tiêu đề · «loại · mã» · checklist + ghi chú tách từ `incidentDescription` · số ảnh · có / chưa có định vị; bấm vị trí → bản đồ sự cố, bấm thẻ → `/van-de/{incidentId}` — `WorkDetailPage.tsx:222`–`:265`, `:343`–`:389`.
6. Nút trên thẻ / dock → `/cong-viec/trao-doi?id=` · `/cong-viec/tien-do?id=` · `/cong-viec/nhat-ky?id=` · `/uoc-luong?incidentId=&entry=work` — `paths.ts:22`–`:34`, `WorkListPage.tsx:463`–`:526`, `WorkDetailPage.tsx:287`–`:331`.
7. Giao việc (`?mode=assign`): có `incidentId` → `GET api/v1/incident/incidents/{id}` — `AssignFormPage.tsx:126`; có `reportId` → `GET api/v1/patrol/sessions/{id}` — `:157`, FE `src/services/patrol/endpoint.ts:274`–`:277` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:85`–`:86`. Điền sẵn tuyến + km từ nguồn — `AssignFormPage.tsx:128`–`:143`, `:159`–`:174`. Người nhận tìm qua `GET api/v1/integration/users` — `:328`–`:329`, `src/services/patrol/lookups.ts:216`, `:299` · BE `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppUsersController.cs:299`–`:300`. Hạng mục qua `DamageNameField` (danh mục `maintenance/damage-names`, component dùng chung) — `AssignFormPage.tsx:380`.
8. Bấm «Giao» → `POST api/v1/maintenance/work-orders` body `{ title: «hạng mục · mã nguồn», routeName, workType: 'repair', status: 'new', teamName, assigneeName, assigneeUserName, assigneeCode, dueAt (ISO), progressPercent: 0, incidentId?, description: note + lyTrinh= + lyTrinhDen= + hangMuc= + reportId=, note }` — `AssignFormPage.tsx:225`–`:257`, FE `endpoint.ts:631`–`:634` · BE `WorkOrdersController.cs:93`–`:110`, `WorkOrderService.cs:306`–`:363`. Có `incidentId` → thêm `POST api/v1/incident/incidents/{id}/assign` (lỗi bị nuốt) — `AssignFormPage.tsx:259`–`:269`, FE `src/services/incident/endpoint.ts:259`–`:269` · BE `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs:133`–`:137`. Xong → toast «Đã giao việc.» + `replace` về `/cong-viec` — `AssignFormPage.tsx:271`–`:276`.

State giữa màn: bộ lọc tuyến / ngày / nhóm trong `sessionStorage` `rmms.work.listFilter` — `WorkListPage.tsx:30`, `:75`–`:81`; chip trạng thái + ô tìm chỉ trong màn. Id công việc qua `:id` / `?id=`; nguồn giao việc qua `?incidentId=` / `?reportId=`. Không có store Redux riêng.

## 4. Quyền & luật nghiệp vụ
- `UI_PERMISSION_OFF = true` (v1) — `src/services/auth/uiPermission.ts:6`: list coi mọi người đều giao được việc và không ở chế độ chỉ xem; chi tiết bỏ qua cờ `canChat` / `canProgress` / `canAssign` của server — `WorkListPage.tsx:111`–`:112`, `WorkDetailPage.tsx:45`, `:102`–`:107`.
- v2 (`VITE_ENABLE_VIEW_V2`) ở list: giao việc khi có `rmms-mobile:incident:assign`; chỉ xem khi không có `incident:create` · `incident:assign` · `work:complete` — `WorkListPage.tsx:110`–`:112`, `src/services/auth/v2Access.ts:58`–`:68`. v1 khi tắt cờ: giao việc = `rmms-mobile:incident:assign`, chỉ xem = mọi mã đều `:read` — `src/services/auth/rmmsMobilePerm.ts:18`, `:44`–`:47`.
- Chưa thấy trong code cổng khách / kiểm tra token ở `/cong-viec` (list gọi API thẳng).
- BE list / chi tiết: `rmms-field:work-orders:read` | `rmms-mobile:work:read` (Any) — `WorkOrdersController.cs:24`, `:73`. Tạo: `rmms-field:work-orders:write` | `rmms-mobile:work:complete` | `rmms-mobile:work:book` (Any) — `:93`. Giao sự cố: `rmms-mobile:incident:assign` — `IncidentsController.cs:137`.
- Phạm vi dữ liệu (BE): xem hệ thống → cả công ty; trưởng nhóm → việc giao cho người trong grant + việc chưa giao; nhân viên → việc giao cho mình — `WorkOrderService.cs:969`–`:1006`. Chi tiết ngoài phạm vi → 404; khác đơn vị không có trong `allowed_company_ids` → 403 «Bạn không có quyền truy cập dữ liệu đơn vị cơ sở này.» — `WorkOrderService.cs:239`–`:260`, `WorkOrdersController.cs:84`–`:90`.
- Cờ nút (BE): chỉ xem → tắt hết; `canProgress` = người được giao, chưa đóng, không chờ đánh giá; `canAssign` = có `incident:assign` (hoặc xem hệ thống), chưa đóng; `canChat` = người được giao | người báo sự cố | có quyền giao; `canReview` = trạng thái `awaiting_review` + `finding:confirm` + không phải việc của mình (admin không giới hạn) — `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderActionRules.cs:23`–`:29`, `:36`–`:57`, `:65`–`:73`. Việc của công ty khác → `canAssign` / `canReview` = false — `WorkOrderService.cs:289`–`:294`.
- Nút ở chi tiết (FE `detailActions`): Trao đổi theo `canChat` (mặc định bật); Cập nhật trạng thái khi chưa đóng (chờ đánh giá → chỉ khi `canReview === true`); Giao việc xử lý khi chưa đóng; Nhật ký khi `done`; chế độ chỉ xem (Cục) chỉ còn Nhật ký khi `done` — `src/pages/WebRmmsWork/workDetailView.ts:58`–`:86`.
- Nút ở thẻ list: Trao đổi + Ước lượng ẩn khi chỉ xem; Cập nhật trạng thái khi không `done` / `cancelled`; Nhật ký khi `done` — `WorkListPage.tsx:420`–`:422`, `:461`–`:526`.
- Hàng «Giao việc xử lý» chỉ hiện khi `canAssign`; bấm → có `incidentId` trong URL thì mở form giao cho sự cố đó, không thì sang `/van-de` — `WorkListPage.tsx:281`–`:298`, `:368`–`:392`.
- Form giao việc: không có quyền → toast «Không có quyền giao việc.» + `replace` về `/cong-viec` — `AssignFormPage.tsx:54`, `:105`–`:119`. Vai Cục (v1 theo view) mở `?mode=assign` / `tien-do` / `trao-doi` → bị đẩy về `/cuc` — `src/services/auth/viewRoleRules.ts:187`–`:194`.
- Bắt buộc khi Giao: nguồn (`incidentId` | `reportId`) · Người nhận · Đơn vị bảo dưỡng · Hạng mục · Hạn · tuyến đã chọn · có cột km đầu → toast «Điền đủ tuyến, lý trình, người nhận, đơn vị, hạng mục và hạn.» — `AssignFormPage.tsx:91`–`:103`, `:207`–`:213`. Hạn không parse được → «Hạn xử lý không hợp lệ.» — `:214`–`:223`, `src/pages/WebRmmsWork/tt41HangMuc.ts:32`–`:38`. Ô tuyến / lý trình bắt buộc đầu-cuối theo `profile.routeRequired` — `AssignFormPage.tsx:437`–`:448`.
- Hạn gợi ý theo hạng mục TT41 Phụ lục IV: hôm nay + N ngày lúc 17:00 giờ máy (vá ổ gà 3 · nứt 7 · lún lõm 10 · vệ sinh 7 · nước đọng 1 · biển báo 1 · vạch sơn 28 · tồn tại NT 5; khác → 3) — `tt41HangMuc.ts:9`–`:30`, `AssignFormPage.tsx:193`–`:197`. Sửa được.
- Rời form khi đã sửa → `LeaveConfirmModal` — `AssignFormPage.tsx:73`–`:75`, `:199`–`:202`.
- BE validate tạo: tuyến · loại · trạng thái · hạn bắt buộc; `workType` ∈ {repair, inspect, emergency}; `status` ∈ {new, in_progress, awaiting_review, done, cancelled}; tiến độ 0–100 → 422 — `WorkOrderService.cs:24`–`:27`, `:308`–`:310`, `:939`–`:962`. Mã công việc sinh theo công ty — `:320`.
- BE list: `pageSize` chỉ 50/100/200/500; lọc ngày theo giao nhau `DueAt >= từ` và `CreatedAt < đến+1` (ICT); `overdue=1` bỏ `status`, lấy `DueAt <` mốc và chưa done / cancelled; tuyến khớp mã **hoặc** tên tuyến; sắp `DueAt` giảm dần — `WorkOrderService.cs:23`, `:85`, `:108`–`:147`, `:182`–`:186`.
- Trạng thái hiển thị: new «Chờ xử lý» · in_progress «Đang xử lý» · awaiting_review «Chờ đánh giá» · done «Đã hoàn thành» · cancelled «Đã hủy» · khác «Chưa phân loại» — `workFacts.tsx:95`–`:108`. Thanh % tiến độ chỉ hiện khi `in_progress` — `WorkDetailPage.tsx:181`–`:193`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

- `WorkListPage`: Header (tiêu đề «Danh sách công việc» + action «Lọc») → ManagerFilterBand (badge bộ lọc · nhóm Khu / Văn phòng / Phòng · Xóa lọc) → SearchInput → Chip row (Tất cả TT · Chờ xử lý · Đang xử lý · Đã hoàn thành · Quá hạn) → ScopeNote (khi có `incidentId`) → HubRow «Giao việc xử lý» (khi có quyền) → List card (tiêu đề · dòng đơn vị · Tuyến / Lý trình · người · SĐT gọi · thời gian giao · hạn + Còn / Quá hạn · tình trạng · hàng icon Trao đổi / Cập nhật / Nhật ký / Ước lượng) / Loading / EmptyState → BottomSheet Bộ lọc (Select tuyến · DatePicker Từ / Đến · «Hôm nay» / «Áp dụng»).
- `WorkDetailPage`: SummaryCard (mã · chip trạng thái · tiêu đề · vị trí khi không có sự cố · Hạn + pill Còn / Quá hạn · Giao lúc · ProgressBar khi đang xử lý · người được giao + SĐT + nút gọi) → SectionLabel «Thông tin vấn đề» + IncidentListCard (ảnh xem trước · vị trí mở bản đồ) → SectionLabel «Tiến trình xử lý» + Timeline → WatchOnly note → ActionDock (phụ trái: Cập nhật trạng thái · Giao việc xử lý · Nhật ký; chính phải: Trao đổi).
- `AssignFormPage`: Source stamp («Sự cố …» / «Báo cáo ca …») → SearchInput Người nhận → TextInput Đơn vị bảo dưỡng → Combobox Hạng mục (thêm / xóa mục) → DateTime Hạn xử lý + hint → RouteChainageField (tuyến + km đầu-cuối) → TextArea Ghi chú → Dock Hủy / Giao → LeaveConfirm dialog.

Native-only: gọi điện (`tel:`) từ SĐT người được giao — `workFacts.tsx:144`–`:156`, `WorkDetailPage.tsx:207`–`:219` · theo dõi online / offline — `WorkListPage.tsx:146`–`:159` · timer đếm hạn + làm mới khi app về foreground — `workFacts.tsx:51`–`:66` · DateTime picker giờ máy cho hạn.

## 6. Bẫy đã biết
- Chưa có dòng `[cong-viec]` / `[*]` trong `docs/harness/LEARNINGS.md`.
- Thấy khi dựng card: FE mở form giao theo `rmms-mobile:incident:assign`, còn BE `POST work-orders` đòi `work:complete` | `work:book` | `rmms-field:work-orders:write` — tài khoản chỉ có `incident:assign` thấy form nhưng bấm «Giao» sẽ bị chặn quyền (`AssignFormPage.tsx:54`, `WorkOrdersController.cs:93`).
- Thấy khi dựng card: `POST incidents/{id}/assign` sau khi tạo công việc bị nuốt lỗi — công việc vẫn tạo nhưng sự cố có thể không được gắn người nhận (`AssignFormPage.tsx:259`–`:269`).
- Thấy khi dựng card: list chỉ tải trang 1, `pageSize` 50, không có «tải thêm» — quá 50 việc trong khoảng lọc sẽ thiếu (`WorkListPage.tsx:181`–`:183`).
- Thấy khi dựng card: bộ lọc mặc định là **hôm nay**; BE lọc giao nhau `DueAt >= từ` và `CreatedAt < đến+1` — việc đã quá hạn từ hôm trước không hiện khi chưa chọn «Quá hạn» hoặc nới khoảng ngày (`WorkListPage.tsx:50`–`:53`, `WorkOrderService.cs:129`–`:133`).
- Thấy khi dựng card: `/cong-viec?mode=assign` không kèm `incidentId` / `reportId` (link từ `InspectRequestPage.tsx:179`) mở form với «Thiếu nguồn sự cố / báo cáo» và không giao được (`AssignFormPage.tsx:88`, `:103`, `:207`).
- Thấy khi dựng card: với `UI_PERMISSION_OFF = true`, chi tiết hiện mọi nút theo trạng thái dù server trả `canProgress` / `canAssign` = false — người không phải người được giao vẫn thấy «Cập nhật trạng thái»; chặn thật nằm ở API của màn tiến độ (ngoài phạm vi card) (`WorkDetailPage.tsx:102`–`:107`, `WorkOrderActionRules.cs:53`).
- Thấy khi dựng card: list dùng luật nút riêng (`status !== 'done' && !== 'cancelled'`), không đọc cờ server, nên `awaiting_review` vẫn hiện nút Cập nhật ở thẻ list (`WorkListPage.tsx:420`–`:421`) trong khi chi tiết chỉ hiện khi `canReview` (`workDetailView.ts:74`–`:77`).
- Thấy khi dựng card: hạn gợi ý tính theo **giờ máy** (`new Date()` + 17:00 local) rồi `toISOString()` — máy khác múi ICT sẽ lệch mốc 17:00 (`tt41HangMuc.ts:23`–`:37`).
- Thấy khi dựng card: `WorkPeerPages.tsx` (WORK-P/G/C nav-only) và `WorkAliasRedirect` không được route nào gắn — màn con thật là `WebRmmsMnt*` (`src/index.tsx:1308`–`:1325`); sửa nhầm file này không có tác dụng.
- Thấy khi dựng card: `ManagerFilterHeader` · `IncidentListCard` · `DamageNameField` · `RouteChainageField` là component dùng chung — sửa ảnh hưởng màn khác (`WorkListPage.tsx:25`, `WorkDetailPage.tsx:25`, `AssignFormPage.tsx:21`–`:22`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/WorkListPage.tsx` | `b4ed22d8f49d7694df55544d5298f29b7065c795` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/WorkDetailPage.tsx` | `22d0df8e607cfe0cddff7d2223901ed4b879c9ea` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/AssignFormPage.tsx` | `b1841a1c23f7e81fc29787ab33b47559de496651` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/workFacts.tsx` | `806911c2b95b86a65a71d98cc80906c6b3a4d43d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/workDetailView.ts` | `9638bb84afc459f01257c6814e462206e760e9cd` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/paths.ts` | `c4cf545563c1db9d5180b25a57b5a67b0f7aa752` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/tt41HangMuc.ts` | `f24f1403297bdc71aad891acdbb0e1b13e8209ec` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/WebRmmsWorkLayout.tsx` | `3404218f643d5a3d5c59351d87af76aebee82843` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/aliasRedirects.tsx` | `1cc40679e4d8683c6972e9370df3e6a8ff89fde0` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsWork/WorkPeerPages.tsx` | `3c37aa1c45fa23628f1dcecd771f093214bee384` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×2, 4 dòng) | `3644dd582555e0745b4e63c301639fb9e5a8f37c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×2, 34 dòng) | `3273ade189b12ea77fcc1ca3f2a33e4990d36c6d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/incident/endpoint.ts` (neo ×1, 11 dòng) | `4cb46cc0b27dcf018c41c4a267327924a9774b1c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/lookups.ts` (neo ×2, 13 dòng) | `c392d39c721606e4ea806db3d5fa31c20fce1b82` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/rmmsMobilePerm.ts` (neo ×2, 4 dòng) | `f0774aa71d51a92d17ae2667cd2eba158bdf73cb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/v2Access.ts` (neo ×1, 11 dòng) | `cb09865aa7dfb4cf33b96f637299900ec9ad040a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/uiPermission.ts` (neo ×1, 1 dòng) | `212f38cc2b1091b3b9cc724808218e1ce8a8f96f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/viewRoleRules.ts` (neo ×1, 8 dòng) | `9406facc20eed8366ca08576b3007d78f1dcf06a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×1, 6 dòng) | `a246f0d486f333b4c381c611a24db314c40b20f2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/mobilePublicBase.ts` (neo ×1, 1 dòng) | `4f95d76aff11d5f5b3c96cbd8ec3900c31f03704` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/tabBarRules.ts` (neo ×3, 1 dòng) | `fbb2807487944e2a1be64585d22b1946e3996094` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×2, 4 dòng) | `868533528248d62cabd9a13c9a8419f8bc7dadfb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×1, 1 dòng) | `d02d85b318b5b181b664c34d910092e4c5915e69` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/paths.ts` (neo ×1, 2 dòng) | `7e130be286dcd16c066a168e742c61fbf9d99bdd` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/paths.ts` (neo ×1, 2 dòng) | `f246a5e54ef8ad0acef58d5e29f98c05489c323c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/dashboardLinks.ts` (neo ×1, 1 dòng) | `1276b580274316d1bc153def6c5249082974d9b7` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsQuanLy/InspectRequestPage.tsx` (neo ×1, 1 dòng) | `d239bd8b434baca3b1e6dbbed5367f40f92b55b4` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderActionRules.cs` | `1b1ac5212bcedeba9b4b6a2c31eb8f08a811bab4` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/WorkOrdersController.cs` (neo ×2, 38 dòng) | `7fb5b85ab99133d5087c3695497c24a61d6ef73b` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs` (neo ×5, 137 dòng) | `35f6a4d6520295a59294662824a4e9374698f1bc` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (neo ×1, 5 dòng) | `046fd359e7b810ba420ade770258ebb028b2b409` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×2, 1 dòng) | `8c3bb6479b20158d77410c86eeb06b1c888ebde5` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppUsersController.cs` (neo ×1, 2 dòng) | `3a7cff257406b4f470e3b647c97684fbe12a0a99` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs` (neo ×2, 1 dòng) | `3f707f3cdfe921f26ff04a9d2babb07710fda2bc` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `c21b08dd88c07fbd3cfc634aba22fa4468b8b262` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsWork` (14 file).
Ghi chú: `Linm.RMMS.WebService` có thay đổi chưa commit ở `Domains/Patrol/Services/PatrolSessionService.cs` lúc dựng — file đó không nằm trong nguồn card.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-work.md` |
| L2 Demo | không | — (STATUS / context ghi «demo: N/A») |
| L3 Specs | có | `specs/web-rmms-work` (STATUS `done`) · prototype `specs/web-rmms-work/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsWork/*` + `src/services/patrol/endpoint.ts` (`maintenanceWorkOrdersEndpoint`) |
| L5 State | có | `specs/web-rmms-work/STATUS.md` · `sessionStorage` `rmms.work.listFilter` + query URL (không có store) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Maintenance/Controllers/WorkOrdersController.cs` (+ `Services/WorkOrderService.cs`, `WorkOrderActionRules.cs`) · `Domains/Incident/Controllers/IncidentsController.cs` (assign) · `Domains/Patrol/Controllers/PatrolSessionsController.cs` · `Domains/Integration/Controllers/{AppUsers,RoadRoutes}Controller.cs` |

**Tài liệu:** `docs/context/features/web-rmms-work.md` · `specs/web-rmms-work/`
