# Harness — Kế hoạch bảo trì (`ke-hoach`)

> schemaVersion 2 · updatedAt 2026-12-05T04:44:43Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> Entry `features.json` chưa có `slug` / `specsDir` / `hangMucCode`. Context + specs tìm theo `data-feature` trong code (`web-rmms-ph-plan-info`, `web-rmms-ph-plan-z{1..4}-{routine,periodic,sudden}`) — xem **Tài liệu** cuối card.
> Phạm vi card: hub `/ke-hoach` + danh sách / chi tiết «Thông tin chung» `/ke-hoach/thong-tin{,/:id}`. Lúc dựng, `src/pages/WebRmmsPhPlanInfo/paths.ts` đang có sửa chưa commit ở MFE (hash lấy theo working tree).

## 1. Tóm tắt
Hub «Kế hoạch bảo trì» cho người đã đăng nhập, mở từ ô đầu của `/dbvn`. Dòng **Thông tin chung** mở danh sách chỉ đọc công việc bảo trì (work order) trong phạm vi người gọi, có tìm + phân trang, rồi tới chi tiết chỉ đọc. Bên dưới là 4 khu (Khu QLĐB 1–4) dạng accordion, mỗi khu 3 dòng Bảo dưỡng thường xuyên · Sửa chữa định kỳ · Sửa chữa đột xuất — **hiện đều là placeholder** «Tính năng đang phát triển.». Không có thao tác ghi.

## 2. Màn & route
Route dưới `WebRmmsShellLayout` — `src/index.tsx:791`–`:796` (lazy `PlanHubPage` `:152`, `PlanInfoListPage` `:315`, `PlanInfoDetailPage` `:321`). Lối vào: ô `plan` «Kế hoạch bảo trì» trên `/dbvn` — `src/pages/WebRmmsCuc/CucHomePage.tsx:13`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/ke-hoach` (`?focus=…`) | `PlanHubPage` — `src/pages/WebRmmsActivity/PlanHubPage.tsx:93` | khung `ActivityScreen` (tiêu đề · back · cổng khách) — `src/pages/WebRmmsActivity/HubCards.tsx:123`–`:159` · dòng «Thông tin chung» `InAppLink` — `PlanHubPage.tsx:167`–`:178` · accordion 4 khu — `:179`–`:248` · 3 dòng con placeholder — `:209`–`:244` |
| `/ke-hoach/thong-tin` | `PlanInfoListPage` — `src/pages/WebRmmsPhPlanInfo/PlanInfoListPage.tsx:56` | form tìm — `:130`–`:150` · thẻ dòng — `:185`–`:214` · trống / lỗi + Thử lại — `:157`–`:183` · phân trang — `:217`–`:241` |
| `/ke-hoach/thong-tin/:id` | `PlanInfoDetailPage` — `src/pages/WebRmmsPhPlanInfo/PlanInfoDetailPage.tsx:59` | `Field` — `:49`–`:56` · thẻ 10 field — `:137`–`:175` |

Đường dẫn: `PLAN_INFO_PRODUCT` / `PLAN_INFO_HUB` / `PLAN_INFO_LOGIN` — `src/pages/WebRmmsPhPlanInfo/paths.ts:2`–`:5`; `planInfoDetailPath` encode id — `paths.ts:15`–`:17`.

Back (bảng `src/router/appBack.ts:44`–`:46`): `/ke-hoach` → `/dbvn` · `/ke-hoach/thong-tin` → `/ke-hoach` · `/ke-hoach/thong-tin/:id` → `/ke-hoach/thong-tin`. Hub còn tự `useShellBack` về `/dbvn` (`'ke-hoach'` thuộc `ACTIVITY_CHILD`) — `HubCards.tsx:72`–`:80`, `:144`.

Shell: `/ke-hoach` và `/ke-hoach/*` thuộc `ACTIVITY_ROOTS` → layout hoạt động, tab Trang chủ sáng — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:65`–`:73`.

## 3. Luồng dữ liệu
1. Mở `/ke-hoach` → **không gọi API**. `?focus=` chọn khu mở ban đầu + cuộn tới dòng con (`data-focus="1"`) — `PlanHubPage.tsx:98`–`:120`, `:123`–`:161`, `:214`–`:235`.
2. Bấm «Thông tin chung» → `/ke-hoach/thong-tin` (`planInfoListBase` luôn trả hằng) — `PlanHubPage.tsx:97`, `paths.ts:7`–`:9`.
3. Mở danh sách (và mỗi lần đổi `search` / `page`, hoặc Thử lại) → `GET api/v1/maintenance/work-orders?search&page&pageSize=20` qua BFF Mobile (base `…/mobile-bff/api/v1`) — `PlanInfoListPage.tsx:75`–`:113`; `src/services/patrol/endpoint.ts:66`, `:72`, `:622`–`:638`. BE `WorkOrdersController.GetList` — `api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/WorkOrdersController.cs:14`, `:24`–`:61` → `WorkOrderService.GetListAsync` (phạm vi `VisibleQueryAsync`, tìm từng từ trên mã / tiêu đề / tuyến / loại / trạng thái / đơn vị / người nhận / mô tả, sắp `DueAt` giảm dần) — `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs:69`–`:205`.
   Hiện ở thẻ: `code` · `title` (rỗng → mã) · chip `workType` · chip `status` · `routeName` · `dueAt` (ICT `ymd`) · `progressPercent` — `PlanInfoListPage.tsx:194`–`:211`.
4. Bấm dòng → `/ke-hoach/thong-tin/{id}` — `PlanInfoListPage.tsx:192`.
5. Mở chi tiết → `GET api/v1/maintenance/work-orders/{id}` — `PlanInfoDetailPage.tsx:72`–`:105`; `endpoint.ts:647`–`:650`; BE `GetById` `{id:guid}` — `WorkOrdersController.cs:73`–`:91` → `WorkOrderService.cs:229`–`:262`. Field: mã · tiêu đề · tuyến · loại việc · trạng thái · hạn · tiến độ · đơn vị (`teamName`) · người nhận (`assigneeName`) · ghi chú (`note` hoặc `description`) — `PlanInfoDetailPage.tsx:138`–`:174`.
6. Lỗi tải → toast lỗi (`dispatchAppToast`) + khối «Không tải được…» / «Không tìm thấy kế hoạch.» + Thử lại — `PlanInfoListPage.tsx:89`–`:100`, `PlanInfoDetailPage.tsx:85`–`:94`, `:123`–`:135`.

Nhãn: hub `useActivityLabel()` (`useFormOptions('web-rmms-activity')` + `labelOf` catalog tĩnh) — `HubCards.tsx:67`–`:70`, `src/pages/WebRmmsActivity/lookupStatic.ts:8`, `:38`–`:46`; danh sách / chi tiết `PLAN_INFO_LOOKUP_STATIC` — `src/pages/WebRmmsPhPlanInfo/lookupStatic.ts:7`–`:49`.
State giữa màn: không store — chỉ URL (`?focus=` ở hub, `:id` ở chi tiết); danh sách giữ `search` / `page` trong state cục bộ, mất khi back — `PlanInfoListPage.tsx:66`–`:73`.

## 4. Quyền & luật nghiệp vụ
- Thấy hub: khách (không access token) → `Navigate` `/dang-nhap?next=<path+search đã encode>` (replace) — `HubCards.tsx:62`–`:65`, `:145`–`:146`. FE **không** kiểm permission code.
- Thấy danh sách / chi tiết: khách → `/dang-nhap?next=/ke-hoach/thong-tin` (cả từ chi tiết) — `PlanInfoListPage.tsx:115`–`:117`, `PlanInfoDetailPage.tsx:107`–`:109`, `paths.ts:5`.
- BE đọc list + chi tiết cần `rmms-field:work-orders:read` | `rmms-mobile:work:read` (Any) — `WorkOrdersController.cs:24`, `:73`.
- Phạm vi dữ liệu (`ScopeKeysAsync`): bật xem hệ thống → cả công ty · tuần đường (segment) → chính mình + người trong grant, **không** việc chưa giao · còn lại → người trong grant + việc chưa giao (khi có grant); grant có thời gian quản lý chỉ thấy bản ghi tạo trong khoảng — `WorkOrderService.cs:968`–`:1043`, `:1045`–`:1052`.
- Chi tiết: khác công ty (claim allowed company) → 403 «Bạn không có quyền truy cập dữ liệu đơn vị cơ sở này.»; ngoài phạm vi → `null` → 404 — `WorkOrderService.cs:236`–`:260`, `WorkOrdersController.cs:83`–`:90`.
- Danh sách chỉ đọc, **không** lọc `workType` / `status` (comment «cấm workType=») — `PlanInfoListPage.tsx:55`, `:80`–`:84`. Tìm chỉ áp khi submit, về trang 1 — `:134`–`:139`.
- Hub: mỗi lúc mở 1 khu (bấm lại → đóng); mặc định Khu 1 — `PlanHubPage.tsx:113`–`:120`, `:199`. 12 dòng con không có link (`data-placeholder="1"`) — `:226`–`:242`.
- Validate: chi tiết `id` rỗng → «Không tìm thấy kế hoạch.», không gọi API — `PlanInfoDetailPage.tsx:73`–`:78`. Nút ‹ / › tắt ở trang đầu / cuối hoặc khi đang tải — `PlanInfoListPage.tsx:221`, `:234`.
- Lưu ý từ code (chưa có trong LEARNINGS):
  - FE gửi `pageSize=20` (`PlanInfoListPage.tsx:23`) nhưng BE chỉ nhận 50/100/200/500, khác thì dùng 50 (`WorkOrderService.cs:23`, `:85`) → thực tế 50 dòng/trang; «Trang x/y» lấy `totalPages` từ BE nên vẫn khớp.
  - Trạng thái `awaiting_review` hợp lệ ở BE (`WorkOrderService.cs:24`–`:25`) nhưng FE không có nhãn → chip «Chưa phân loại» (`PlanInfoListPage.tsx:29`–`:42`, `PlanInfoDetailPage.tsx:23`–`:36`).
  - Danh sách là **toàn bộ công việc bảo trì** trong phạm vi (cùng API với `/cong-viec`, card [`cong-viec`](cong-viec.md)), không phải bảng «kế hoạch» riêng.
  - `?focus=` của Khu 1 chỉ có `planPeriodic` / `planEmergency`; không có khóa cho Khu 1 — Bảo dưỡng thường xuyên — `PlanHubPage.tsx:99`–`:100`, `:215`–`:216`.
  - Kết quả `useFormOptions` không được dùng; nhãn chỉ lấy từ catalog tĩnh (`labelOf`) — `PlanInfoListPage.tsx:57`, `:25`–`:27`; `HubCards.tsx:67`–`:70`.
  - `STATUS.md` của specs còn ghi route cũ `/cuc/ke-hoach/thong-tin`, twin `/hoat-dong/ke-hoach` (**GAP-HARNESS-02**) — route thật theo `src/index.tsx:791`–`:796`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `PlanHubPage`:
- Header (back → `/dbvn` · «Kế hoạch bảo trì») → RowLink «Thông tin chung» (icon info) → Accordion ×4 khu (1 mở) → mỗi khu PlaceholderRow ×3 (chấm · tiêu đề · «Tính năng đang phát triển.»)

Cây block `PlanInfoListPage`:
- Header (back → `/ke-hoach` · «Thông tin chung») → SearchBar + nút «Tìm» → List Card (mã · tiêu đề · chip loại · chip trạng thái · Tuyến · Hạn · Tiến độ %) → Empty / Error + «Thử lại» → Pager ‹ Trang x/y ›

Cây block `PlanInfoDetailPage`:
- Header (back → `/ke-hoach/thong-tin` · «Chi tiết kế hoạch») → Card 10 field nhãn / giá trị (chỉ đọc) · Empty + «Thử lại»

Native-only: không — không GPS / camera / offline; chỉ cần access token cho 2 API đọc.

## 6. Bẫy đã biết
- [*] 2026-12-05 · Vai Cục (`cuc`), view v2 (`VITE_ENABLE_VIEW_V2`) và mọi route alias (`web-rmms-*`, `field/*`, `asset/*`, `incident/*`, `/hoat-dong/*`, `/quan-ly/*`, Retired…) **đã xóa khỏi code** MFE + BE (DB không đổi; view `cuc` cũ → `quan-ly`). Route memory = URL công khai: `/cuc/{x}` → `/{x}` (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/ke-hoach`…), `/cuc/{khu}` → `/khu/{khu}`, kho tài sản `/tai-san/kho`, phiếu nghiệm thu `/nghiem-thu/phieu`. Card không mô tả vai Cục / v2 / alias. Trang chủ `/trang-chu` và `/cuc` vẫn dùng.

(Chưa có dòng `[ke-hoach]`.)

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/PlanHubPage.tsx` | `a7ed0088683daf2035bf08e7dd8534c7df568926` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhPlanInfo/PlanInfoListPage.tsx` | `87d44baea4fedc902523e63584eeee40f595c758` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhPlanInfo/PlanInfoDetailPage.tsx` | `3e4461c5cd9504c32e35c0613da1ccc4ebfbdf83` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhPlanInfo/paths.ts` | `ae577dc318119db0524890e96ea5cf7a5da7bf52` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhPlanInfo/lookupStatic.ts` | `d44e1569a2289ad254dbebf146734883c038386a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×1, 6 dòng) | `17d4935fb9e6d7ed0012b2dbee3553c42d83db98` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/HubCards.tsx` (neo ×4, 37 dòng) | `8af5cef87547863f94ec7e6d64dc6424d6bec9c3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/lookupStatic.ts` (neo ×2, 9 dòng) | `1e630e56498635c175ffefc7a945099d6cf46fa3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×1, 3 dòng) | `03c682da825405b8f8121fced7cf5a3d24ccc02b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×1, 9 dòng) | `bf30396d24b0fd6411d51c9260464fef1278d068` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucHomePage.tsx` (neo ×1, 1 dòng) | `4bd19d9cee33d3b99c03ea12131cfbdefe878829` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×2, 29 dòng) | `b3ede7915bc02cf51d171736f3743e6a8d70df60` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/WorkOrdersController.cs` (neo ×2, 19 dòng) | `7cbadea8d590bc6e899121e24ae37c6d64375eed` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs` (neo ×4, 137 dòng) | `82e7157125dccfd0e9cfe4158987e7d3defbd7b8` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsPhPlanInfo` (6 file). `PlanHubPage.tsx` nằm trong `src/pages/WebRmmsActivity` dùng chung → băm riêng file, không khai thư mục.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-ph-plan-info.md` (+ 12 file `web-rmms-ph-plan-z{1..4}-{routine,periodic,sudden}.md`) |
| L2 Demo | không | — (context ghi Demo N/A) |
| L3 Specs | có | `specs/web-rmms-ph-plan-info` (phase `qa` · `await_confirm`) · prototype `specs/web-rmms-ph-plan-info/ui/prototype/index.html` · 12 thư mục `specs/web-rmms-ph-plan-z*` (11 `qa`/`await_confirm`, `z1-routine` `review`/`pending`) — UI các khu vẫn placeholder |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsActivity/PlanHubPage.tsx` · `src/pages/WebRmmsPhPlanInfo/*` |
| L5 State | có | `specs/web-rmms-ph-plan-info/STATUS.md` · không store (state cục bộ + URL) |
| L6 API | có | BFF `maintenance/work-orders` · `Linm.RMMS.WebService` `Domains/Maintenance/Controllers/WorkOrdersController.cs` |

**Tài liệu:** `docs/context/features/web-rmms-ph-plan-info.md` · `docs/context/features/web-rmms-ph-plan-z{1..4}-{routine,periodic,sudden}.md` · `specs/web-rmms-ph-plan-info/` · `specs/web-rmms-ph-plan-z*/`. Chưa có `hangMucCode` → không tra `docs/tinh-nang/{mã}-*`.
