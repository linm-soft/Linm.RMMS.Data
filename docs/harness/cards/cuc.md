# Harness — Cục Đường bộ (trang công khai · hub Cục · bảng Khu) (`cuc`)

> schemaVersion 2 · updatedAt 2026-12-04T16:59:48Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-layout` (context `docs/context/features/web-rmms-layout.md` · specs `specs/web-rmms-layout`) · hạng mục Hợp đồng: chưa xác định (bỏ `hangMucCode`).
> Phạm vi card: `/cuc` + màn công khai (`WebRmmsCucPublic`) + màn riêng Cục (`WebRmmsCuc`). **Ngoài card:** `/cuc/ban-do-so` (`WebRmmsPhMap`), `/cuc/ke-hoach*`, `/cuc/tai-san*`, `/cuc/quan-ly-tai-san`, `/cuc/tuan*`, `/cuc/nghiem-thu*`, `/cuc/thien-tai`, `/cuc/atgt`, `/cuc/bao-cao` (`ReportHubPage`), `/cuc/bao-cao/thong-ke`, `/cuc/bao-cao/nhat-ky-tuan-kiem` — hub phân hệ, mở bằng card riêng khi có.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
Cửa vào của Cục Đường bộ trên web mobile RMMS: trang chủ công khai `/cuc` (3 cửa Thông tin · Hoạt động · Đường dây nóng — cũng là nội dung `/trang-chu`), tra cứu mạng lưới tuyến (bản đồ + danh sách + chi tiết, chỉ đọc), hub hoạt động Cục `/cuc/dbvn` (7 ô phân hệ), bảng Khu `/cuc/bao-cao/khu` → bảng một Khu (hạ tầng + vận hành), và menu «view Cục» `/cuc/bao-cao/:mod`.
Khách xem trang chủ + đường dây nóng; cán bộ đã đăng nhập xem phần còn lại; vai Cục bị chuyển từ hub làm việc sang menu chỉ xem.

## 2. Màn & route
Route khai báo — `src/index.tsx:971`–`:981`, `:1223`–`:1228` (lazy `src/index.tsx:329`–`:351`, `:398`–`:411`, chunk `cuc`). `/trang-chu` dùng chung `CucPublicHomePage` — `src/index.tsx:970`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/cuc` | `PublicHomePage` — `src/pages/WebRmmsCucPublic/PublicHomePage.tsx:20` | `SkyLayout` — `src/pages/WebRmmsCucPublic/SkyLayout.tsx:19` · 3 `InAppLink` cửa — `PublicHomePage.tsx:30`, `:37`, `:45` |
| `/cuc/thong-tin` | `InfoHubPage` — `src/pages/WebRmmsCucPublic/InfoHubPage.tsx:19` | 3 hàng: Mạng lưới `/cuc/mang-luoi` — `:31` · Công trình `/cuc/tai-san` — `:44` · Bản đồ số `/cuc/ban-do-so` — `:52` |
| `/cuc/duong-day-nong` | `HotlinePage` — `src/pages/WebRmmsCucPublic/HotlinePage.tsx:17` | pill hotline (`tel:`) — `:29` · pill địa chỉ — `:36` · CTA «Gửi phản ánh» → `/phan-anh` — `:44` |
| `/cuc/mang-luoi` | `NetListPage` — `src/pages/WebRmmsCucPublic/NetListPage.tsx:32` | toggle Bản đồ│Danh sách (`?view=list`) — `:89` · `GisMapPage variant="net"` — `:111` · `NetRouteList` — `:123` |
| `/cuc/mang-luoi/:id` | `NetDetailPage` — `src/pages/WebRmmsCucPublic/NetDetailPage.tsx:32` | `Field` ×≤6 — `:110`–`:129` |
| `/cuc/dbvn` | `CucHomePage` — `src/pages/WebRmmsCuc/CucHomePage.tsx:24` | `ActivityHome` 7 ô (`HOME`) — `:12`–`:21`, `:37`, `:44` |
| `/cuc/phien` | `CucInspectListPage` — `src/pages/WebRmmsCuc/CucInspectListPage.tsx:22` | list phiên tuần kiểm — `:86` |
| `/cuc/bao-cao/khu` | `CucZoneBoardPage` — `src/pages/WebRmmsCuc/CucZoneBoardPage.tsx:27` | lưới card Khu — `:80` |
| `/cuc/bao-cao/:mod` | `CucModuleMenuPage` — `src/pages/WebRmmsCuc/CucModuleMenuPage.tsx:23` | `StaffSessionsPanel` — `:66` · `RowList` nhóm Giám sát/Báo cáo/Tra cứu — `src/pages/WebRmmsCuc/moduleMenu.ts:72` |
| `/cuc/:khuKey` | `CucKhuPage` — `src/pages/WebRmmsCuc/CucKhuPage.tsx:33` | segment Công việc│Khu quản lý (`?mat=khu`) — `:82` · `InfraDashboard` — `src/pages/WebRmmsCuc/InfraDashboard.tsx:69` · `AreaFace` — `CucKhuPage.tsx:127` |
| `/cuc/:khuKey/van-hanh` | `CucOpsPage` — `src/pages/WebRmmsCuc/CucOpsPage.tsx:37` | nút lọc thời gian — `:97` · bottom sheet 2 ô ngày — `:148` |
| `/cuc/:khuKey/ha-tang/:topic` | `InfraDetailPage` — `src/pages/WebRmmsCuc/InfraDetailPage.tsx:21` | `DonutChart` / `BarList` — `:82`–`:90` · dòng chi tiết — `:93` |

Bọc hub: `CucReportRedirect` — `src/pages/WebRmmsCuc/CucReportRedirect.tsx:22` bọc `/cuc/quan-ly-tai-san`, `/cuc/tuan/tuan-duong`, `/cuc/tuan/tuan-kiem`, `/tuan-duong`, `/tuan-kiem` (`src/pages/WebRmmsCuc/moduleMenu.ts:144`).

Back (`appBack`) — `src/router/appBack.ts:36`–`:42`, `:58`, `:66`, `:69`–`:72`: `/cuc` → đích vào (`entry()`) · `/cuc/thong-tin`, `/cuc/duong-day-nong`, `/cuc/dbvn` → `/cuc` · `/cuc/mang-luoi` → `entry('/cuc/thong-tin')` · `/cuc/mang-luoi/:id` → `/cuc/mang-luoi` · `/cuc/phien` → `entry('/cuc/tuan')` · `/cuc/bao-cao/khu`, `/cuc/bao-cao/:mod` → `/cuc/bao-cao` · `/cuc/:khuKey` → `entry('/cuc/bao-cao/khu')` · `/van-hanh`, `/ha-tang/:topic` → `/cuc/:khuKey`. `InfraDetailPage` còn có `goToPreviousPage` — `InfraDetailPage.tsx:62`.

Chrome: nền sky (logo Cục + bản đồ + sóng) chỉ ở `/cuc`, `/trang-chu`, `/dang-nhap` — `src/pages/WebRmmsCucPublic/skyChrome.ts:4`; tab Trang Chủ sáng trên mọi `/cuc/*` khi menu `cuc`/`v2` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:74`, `:405`; danh sách đuôi `/cuc/{tail}` thuộc layout hoạt động — `WebRmmsShellLayout.tsx:65`.

## 3. Luồng dữ liệu
Base FE: mobile BFF (`…/mobile-bff/api/v1`); BE route SSOT dưới `api/v1/`.

1. Mở `/cuc` → **không gọi API**; chỉ kiểm token (`hasAccessToken`) để chọn đích cửa — `src/pages/WebRmmsCucPublic/PublicHomePage.tsx:23`–`:25`. `/cuc/thong-tin`, `/cuc/duong-day-nong`, `/cuc/dbvn` cũng không gọi API riêng (`/cuc/dbvn` đọc hồ sơ vai qua `useRoleGateProfile` — `CucHomePage.tsx:26`).
2. `/cuc/mang-luoi?view=list`: mở / tìm / đổi trang → `GET api/v1/integration/road-routes?search&page&pageSize=20` — `NetListPage.tsx:140`, FE `src/services/phNet/endpoint.ts:101` · BE `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs:13`, `:24`. Bấm dòng → `/cuc/mang-luoi/{id}` — `NetListPage.tsx:240`.
3. `/cuc/mang-luoi` (bản đồ): thẻ tuyến «Xem chi tiết tuyến» → tra `road-routes?search={code}` rồi lấy dòng trùng mã (`exactRouteRow`) → chi tiết, không có → toast — `NetListPage.tsx:51`–`:72`. Lời gọi API của `GisMapPage` (variant `net`): **chưa đọc khi dựng card**.
4. `/cuc/mang-luoi/:id` → `GET api/v1/integration/road-routes/{id}` — `NetDetailPage.tsx:55`, FE `endpoint.ts:140` · BE `RoadRoutesController.cs:67`.
5. `/cuc/bao-cao/khu` → `GET api/v1/cuc/board` — `CucZoneBoardPage.tsx:39`, FE `src/pages/WebRmmsCuc/endpoint.ts:114` · BE `api/src/RMMS.Service.Api/Domains/Cuc/CucBoardController.cs:18` (`CucBoardService.cs:34`). Bấm Khu → `/cuc/{code}` kèm `state.name` — `CucZoneBoardPage.tsx:87`.
6. `/cuc/:khuKey` → `GET api/v1/cuc/zones/{code}` (đếm điểm tuần · người · sự cố · việc + đoạn tuyến km) — `CucKhuPage.tsx:57`, FE `endpoint.ts:123` · BE `CucBoardController.cs:26` (404 khi không có Khu, `CucBoardService.cs:47`). Mặt Công việc thêm `GET api/v1/cuc/zones/{code}/infrastructure` — `InfraDashboard.tsx:90`, FE `endpoint.ts:150` · BE `CucBoardController.cs:55`.
7. Bấm KPI hạ tầng / legend tuyến / văn phòng / tóm tắt → `/cuc/:khuKey/ha-tang/{topic}[?id=]` — `InfraDashboard.tsx:137`–`:144`, `:176`, `:188`, `:195`, `:207`–`:218` → `GET api/v1/cuc/zones/{code}/infrastructure/{topic}?id=` — `InfraDetailPage.tsx:46`, FE `endpoint.ts:162` · BE `CucBoardController.cs:62`. Lỗi → hiện khung giữ chỗ (`placeholderDetail`) + nút thử lại — `InfraDetailPage.tsx:48`.
8. Bấm ô «Vận hành» → `/cuc/:khuKey/van-hanh` → `GET api/v1/cuc/zones/{code}/dashboard?from&to` (mặc định hôm nay giờ VN `ictToday`) — `CucOpsPage.tsx:40`, `:63`, FE `endpoint.ts:88` · BE `CucBoardController.cs:37` (`CucBoardService.cs:71`). 7 ô dẫn sang `/giam-sat`, `/cuc/phien`, `/van-de`, `/cong-viec?status=…|overdue=1` kèm `group&from&to` — `src/pages/WebRmmsCuc/dashboardLinks.ts:22`–`:33`.
9. `/cuc/phien?zone&from&to` → `GET api/v1/patrol/sessions?patrolType=<tuần kiểm>&zoneOrgCode&fromDate&toDate` tải hết trang (500/trang, ≤ 20 trang) — `CucInspectListPage.tsx:45`–`:54`, `src/pages/WebRmmsCuc/inspectSessions.ts:2`–`:15`, FE `src/services/patrol/endpoint.ts:244`, `:257` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:16`, `:31`.
10. `/cuc/bao-cao/:mod` (`tuan-duong`│`tuan-kiem`│`tai-san`) → khung nhân sự qua `useStaffSessions` (từ `WebRmmsMobileA/StaffSessionsPanel`, **chưa đọc khi dựng card**) — `CucModuleMenuPage.tsx:38`; dòng menu chỉ là link — `moduleMenu.ts:72`–`:111`.

State giữa màn: không có store riêng. Tên Khu truyền qua `location.state.name` (`CucZoneBoardPage.tsx:87` → `CucKhuPage.tsx:39`); mặt Khu trong `?mat=khu` — `CucKhuPage.tsx:37`; chế độ mạng lưới trong `?view=list` — `NetListPage.tsx:40`; khoảng ngày vận hành chỉ trong state màn (mất khi rời màn) — `CucOpsPage.tsx:43`–`:46`.

## 4. Quyền & luật nghiệp vụ
- Khách: `/cuc` + `/cuc/duong-day-nong` mở được, chrome không bật hộp đăng nhập trên 2 path này — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:299`–`:300`. Cửa Thông tin / Hoạt động của khách → `/dang-nhap?next=/cuc/thong-tin|/cuc/dbvn` — `PublicHomePage.tsx:24`–`:25`, `src/pages/WebRmmsCucPublic/paths.ts:13`–`:14`.
- Chưa có token → chuyển đăng nhập: `/cuc/thong-tin` — `InfoHubPage.tsx:23`; `/cuc/mang-luoi(/:id)` — `NetListPage.tsx:77`, `NetDetailPage.tsx:80`; `/cuc/dbvn` — `CucHomePage.tsx:28`; `/cuc/bao-cao/khu` — `CucZoneBoardPage.tsx:56`. `/cuc/:khuKey`, `/van-hanh`, `/ha-tang/:topic` chỉ **không gọi API** khi thiếu token (không chuyển) — `CucKhuPage.tsx:48`, `CucOpsPage.tsx:54`, `InfraDetailPage.tsx:35`; `/cuc/phien` không kiểm token — `CucInspectListPage.tsx:35`.
- Tab bar trên trang sky chỉ hiện khi đã đăng nhập — `src/pages/WebRmmsCucPublic/skyChrome.ts:9`, `SkyLayout.tsx:71`.
- Hub `/cuc/dbvn`: v2 (`VITE_ENABLE_VIEW_V2`) lọc ô theo `HOME_CARD_PERMS` (kế hoạch: không cần quyền · tài sản `rmms-mobile:asset:read` · tuần `patrol:read`│`inspect:read`│`supervise:read` · nghiệm thu `acceptanceRead` · thiên tai `incident:read` · ATGT `asset:read`│`supervise:read` · báo cáo `journal:read`│`supervise:read`) — `CucHomePage.tsx:33`–`:37`, `src/services/auth/v2Access.ts:16`–`:30`, `src/config/viewV2.ts:5`; v1 hiện đủ 7 ô + chip vai khi `canPickRole` — `CucHomePage.tsx:42`–`:51`.
- View Cục: v1 `menuMode === 'cuc'`, v2 `role === 'cuc'` → hub bọc `CucReportRedirect` chuyển sang `/cuc/bao-cao/{tuan-duong|tuan-kiem|tai-san}`; hồ sơ rỗng → giữ hub; quyết định **một lần** khi hồ sơ tải xong — `moduleMenu.ts:134`–`:137`, `:151`, `:158`; `CucReportRedirect.tsx:24`–`:33`.
- Menu phân hệ: slug lạ → `/cuc/bao-cao` — `CucModuleMenuPage.tsx:49`; khung «Nhân sự ca/đợt hôm nay» chỉ khi `seesStaff` và mod là tuần đường/tuần kiểm — `CucModuleMenuPage.tsx:35`–`:39`, `moduleMenu.ts:75`, `:89`; không có dòng việc hiện trường — `moduleMenu.ts:71`.
- BE `api/v1/cuc/*`: **không có** attribute quyền trên controller — `CucBoardController.cs:7`–`:9`. `road-routes` list + detail cần `master.road-routes.read`│`rmms-master:road-routes:read`│`rmms-mobile:account:read` — `RoadRoutesController.cs:23`, `:66`. `patrol/sessions` list cần `rmms-field:patrol-sessions:read`│`rmms-mobile:patrol:read`│`rmms-mobile:supervise:read` — `PatrolSessionsController.cs:30`.
- Dashboard Khu: `from`/`to` bắt buộc `yyyy-MM-dd`, `from ≤ to`, ≤ 62 ngày → 400 — `api/src/RMMS.Service.Api/Domains/Cuc/CucDashboardRules.cs:5`, `:9`–`:42`. FE chỉ chặn ô ngày rỗng khi «Áp dụng» — `CucOpsPage.tsx:184`.
- Hạ tầng: topic hợp lệ = 11 giá trị `INFRA_TOPICS` — `src/pages/WebRmmsCuc/infra/read.ts:1`–`:13`, `:176`; BE cùng danh sách — `CucInfraRules.cs:15`–`:18`. Sổ hạ tầng là số liệu tĩnh của `REG-II` (`AsOf` 2026-10-26); Khu khác trả cùng khung `Available = false` — `CucInfraRules.cs:6`–`:13`, `:26`–`:30`.
- Danh sách tuyến: `pageSize` chỉ 10/20/50/100 (khác → 20) — `src/services/phNet/endpoint.ts:16`–`:20`; dòng thiếu `id` hoặc `code` bị bỏ — `endpoint.ts:47`–`:51`.
- `/cuc/phien`: thiếu `zone`, `from` hoặc `to` trên query → hiện lỗi — `CucInspectListPage.tsx:36`; mã Khu = lá cuối của `zone` bỏ tiền tố `khu:` — `:16`–`:19`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block:
- `/cuc` (+ `/trang-chu`): Sky header (logo Cục + tên + tên tiếng Anh) → nền bản đồ + logo AI-RMMS → 3 cửa (ô màu + tiêu đề + dòng phụ khoá + chevron) → sóng → TabBar (chỉ khi đăng nhập).
- `/cuc/thong-tin`: dải ảnh → RowList 3 hàng (icon + tiêu đề + dòng phụ).
- `/cuc/duong-day-nong`: dải ảnh → Card (tên Cục → pill hotline bấm gọi → pill địa chỉ) → nút «Gửi phản ánh, kiến nghị».
- `/cuc/mang-luoi`: Segment Bản đồ│Danh sách → (MapView tuyến + popup tuyến) │ (SearchBar → list card mã/tên/chip loại/cấp → Pager ‹ n/N › → EmptyState + Thử lại).
- `/cuc/mang-luoi/:id`: Card label/value (Mã · Tên · Loại tuyến · Cấp đường · Tuyến cha · Ghi chú).
- `/cuc/dbvn`: RowList ô phân hệ (icon + tiêu đề + dòng phụ) → [chip vai v1].
- `/cuc/bao-cao/khu`: Grid card Khu (tên · số văn phòng · mã văn phòng) → skeleton 4 ô → Error + Thử lại.
- `/cuc/:khuKey`: Segment Công việc│Khu quản lý → (KPI grid hạ tầng 8 ô + ô Vận hành 4 số + legend tuyến/văn phòng + 3 thẻ tóm tắt) │ (nhóm tuyến → đoạn km).
- `/cuc/:khuKey/van-hanh`: hàng lọc thời gian → grid 3 ô (Tuần đường · Tuần kiểm · Sự cố) → mục Công việc grid 4 ô → BottomSheet 2 DatePicker + «Hôm nay» + «Áp dụng».
- `/cuc/:khuKey/ha-tang/:topic`: Chart donut│bar → danh sách dòng (tiêu đề · meta · giá trị).
- `/cuc/bao-cao/:mod`: Header ảnh → GroupLabel → [StaffSessionsPanel compact] → RowList.
- `/cuc/phien`: list dòng (mã/tuyến · ngày dự kiến).

Native-only: gọi điện (`tel:`) · SDK bản đồ cho mạng lưới tuyến · lưu token an toàn + điều hướng đăng nhập có `next` · ngày mặc định theo múi giờ `Asia/Ho_Chi_Minh` (`dashboardLinks.ts:7`).

## 6. Bẫy đã biết
- [cuc] 2026-12-04 · URL `/m/<x>` của web mobile v1 bỏ tiền tố `/cuc` (`cucPublicPaths.ts`): `/m/bao-cao` = route `/cuc/bao-cao` (`ReportHubPage`), v2 = `/m/v2/bao-cao` — đọc yêu cầu «implement vào m/…» theo route memory, không phải route mới (TK-20261203-0002).
- [cuc] 2026-12-04 · Chặn vai Cục khỏi hub làm việc phải bọc cả hub hiện trường `/tuan-duong`, `/tuan-kiem` (không chỉ `/cuc/tuan/*`): `appBack.ts` cho màn con (`/tuan-duong/ban-do|su-co`, `/tuan-kiem/ban-do|phat-hien`) back cố định về hub hiện trường; ở v1 `UI_PERMISSION_OFF` tắt `foreignRolePath` nên không có lớp chặn khác (TK-20261203-0002).
- Dòng chung `[*]`: chưa có.
- Thấy khi dựng card (từ code): `/trang-chu` và `/cuc` cùng render `CucPublicHomePage` — sửa trang công khai là sửa trang chủ mọi vai (`src/index.tsx:970`–`:971`, `skyChrome.ts:4`–`:10`).
- Thấy khi dựng card: `cuc/:khuKey` bắt mọi `/cuc/<x>` chưa khai route riêng — link tới màn `/cuc/<mới>` chưa có route sẽ mở `CucKhuPage` và gọi `GET cuc/zones/<x>` (404 → «Không tải được số liệu») (`src/index.tsx:1226`–`:1228`).
- Thấy khi dựng card: `PUBLIC_CUC_PATHS` được export nhưng chưa nơi nào dùng (`src/pages/WebRmmsCucPublic/paths.ts:20`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/PublicHomePage.tsx` | `88f98fc65986e32cfc65faa44cfcda6cb825e758` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/InfoHubPage.tsx` | `bed422f4df97d6ca3f385afd1a5761a63fe92d38` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/HotlinePage.tsx` | `ac0a49c1b30494c911c6077ba1f17f69b7097ee3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/NetListPage.tsx` | `1f4390379a271c471854c4c317e5f4605e745ad1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/NetDetailPage.tsx` | `30ea91af4a114d2aee1d63b410341e6760bd55aa` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/SkyLayout.tsx` | `1e00eeefcd460d6f3dc5b49df83b7056fdfad694` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/skyChrome.ts` | `c3650502a4a414826d305b4a161e6481c27aa35e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/paths.ts` | `99bfa321b622c5afa1d8308c931de44c795f3299` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucHomePage.tsx` | `0588f4b8ee44868d14c1220f67f36bc6e97b1a9c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucInspectListPage.tsx` | `513e8c05af4f61109f7cf94851b45a197ff60132` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucZoneBoardPage.tsx` | `f93d17ef9a4de312b2f3d3b8a89dda08ad574a80` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucKhuPage.tsx` | `6f159692404e88e17f862306132be3d307b67b43` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucOpsPage.tsx` | `6054cb150babf8cc07910fc600f36b5b00afd061` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/InfraDetailPage.tsx` | `7df1d6e89870470267d0fe308794889721bbbc34` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/InfraDashboard.tsx` | `fc2b371f61bc751a23933eb900cc8790eed0ee3c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucModuleMenuPage.tsx` | `9a3daa6ab9389bad5bf2b15f7051cb601a3c9402` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucReportRedirect.tsx` | `06d165a094235e1214233cb1332c6e828ba37e67` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/moduleMenu.ts` | `199eb1d5bb99ca0b73a1fa99f0cd27d6aaba01f9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/dashboardLinks.ts` | `d486b54e97ce49d9c59c49e1a1e079292fa6d5e3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/endpoint.ts` | `909a1eb8169c9e2b874260aae8479b20e8bcee80` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/paths.ts` | `8b11a245409a1f33104507d33c8fe873450eebe4` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/inspectSessions.ts` | `eb930a9a6c355d5beb08406efd4f4ec00f20a235` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/infra/read.ts` | `39da31e5317562440673b4bef68a7aa7f8f59e67` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×13, 1 dòng) | `a585e19565a8725286d86010900a639ea30d2bf8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×4, 8 dòng) | `12cefb6c26f9ed5694328d0b3887ca9cca8fa43a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×12, 1 dòng) | `03525b43431784efa199cf44643f276ce762a5d1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/v2Access.ts` (neo ×1, 15 dòng) | `13384b2a5a52b821aeff6747783cb1f1a23ada5c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/config/viewV2.ts` (neo ×1, 4 dòng) | `613c43e3325ab4689c0461262ff8c24c8631890d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/phNet/endpoint.ts` (neo ×3, 1 dòng) | `16dcb6420b14d37b150f83f97dd8032ff9db5913` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×2, 16 dòng) | `9eb6ea42358cb6a501a8f8800e111148f2057891` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Cuc/CucBoardController.cs` | `788102f7225b84cb1876ae23125a63ce7a68960b` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Cuc/CucBoardService.cs` | `f701058db1ed390cf28bb76c8c64d0acb98cd468` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Cuc/CucDashboardRules.cs` | `77e53e2365164a44014e28a3acb80d87c6516517` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Cuc/CucInfraRules.cs` | `84bed1f4ef4ac538ad8299e781eac2ce001b6d70` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs` (neo ×2, 2 dòng) | `4e72f25bde3676849b481c0e2c32dbc32c77e086` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×2, 3 dòng) | `cf961c4ce614894ccd685333f30a60379dedd3fe` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `3bf605cb8341fb6b71b5d8d8b0d631d0fd23e2bc` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsCucPublic` (19 file) · `src/pages/WebRmmsCuc` (30 file)

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-layout.md` (+ `docs/context/features/web-rmms-ph-net.md` cho mạng lưới) |
| L2 Demo | không | — (context ghi «Demo: N/A»; prototype nằm trong L3) |
| L3 Specs | có | `specs/web-rmms-layout` (STATUS `qa` · `await_confirm`, qa_verdict FAIL) · prototype `specs/web-rmms-layout/ui/prototype/index.html` · `specs/web-rmms-ph-net` (STATUS `done`) |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsCucPublic/` + `src/pages/WebRmmsCuc/` |
| L5 State | có | `specs/web-rmms-layout/STATUS.md` · không có store (query `?view` / `?mat` + `location.state`) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Cuc/CucBoardController.cs` · `Domains/Integration/Controllers/RoadRoutesController.cs` · `Domains/Patrol/Controllers/PatrolSessionsController.cs` |

**Tài liệu:** `docs/context/features/web-rmms-layout.md` · `docs/context/features/web-rmms-ph-net.md` · `specs/web-rmms-layout/` · `specs/web-rmms-ph-net/`
