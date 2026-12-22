# Harness — Báo cáo, thống kê (`bao-cao`)

> schemaVersion 2 · updatedAt 2026-12-05T05:12:44Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`, đọc working tree). Path `src/…` tương đối MFE · path `api/…` tương đối `Linm.RMMS.WebService` (`dev`).
> Entry `features.json` chưa có `slug` / `specsDir` / `hangMucCode`: hub không có context riêng; context `web-rmms-ph-report-*` là của **từng ô** (xem «Tài liệu» cuối card).
> Phạm vi card: hub `/bao-cao` + màn `/bao-cao/thong-ke`. **Ngoài card:** `/bao-cao/khu` và `/bao-cao/:mod` (menu phân hệ) → card [`cuc`](cuc.md); `/bao-cao/nhat-ky-tuan-kiem` dùng chung màn `InspectJournalPage` với `/tuan-kiem/nhat-ky` → card [`tuan-kiem`](tuan-kiem.md).

## 1. Tóm tắt
Hub «Báo cáo, thống kê» cho người đã đăng nhập, mở từ ô `report` trên `/dbvn`: nhóm **Giám sát và báo cáo theo phân hệ** (Tuần đường · Tuần kiểm · Quản lý tài sản → menu phân hệ) và nhóm **Báo cáo chung** 4 ô (Định kỳ · Đột xuất — placeholder · Thống kê, tổng hợp → `/bao-cao/thong-ke` · Biểu đồ, phân tích → `/bao-cao/khu`). Màn Thống kê chỉ đọc: 6 KPI + danh sách tổng hợp bảo trì (work order) lọc / phân trang + danh sách tài sản báo cáo.

## 2. Màn & route
Route dưới `WebRmmsShellLayout` — `src/index.tsx:774`; `bao-cao/thong-ke` `:826`, `bao-cao/nhat-ky-tuan-kiem` `:831`, `bao-cao/khu` `:834`, `bao-cao/:mod` `:835`, `bao-cao` `:836` (lazy `:195`, `:198`). Lối vào: ô `report` «Báo cáo, thống kê» trên `/dbvn` — `src/pages/WebRmmsCuc/CucHomePage.tsx:20`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/bao-cao{,?focus=…}` | `ReportHubPage` — `src/pages/WebRmmsActivity/ReportHubPage.tsx:20` | khung `ActivityScreen` (tiêu đề `reportTitle` · back · cổng khách, **không** ảnh banner) — `src/pages/WebRmmsActivity/HubCards.tsx:123`–`:159` · `GroupLabel` — `:294` · `RowList` 3 dòng phân hệ `CUC_MODULE_ROWS` — `ReportHubPage.tsx:42`, `src/pages/WebRmmsCuc/moduleMenu.ts:111`–`:142` · `TileGrid` 4 ô — `ReportHubPage.tsx:44`–`:85`, `HubCards.tsx:234`–`:291` |
| `/bao-cao/thong-ke` | `ReportStatListPage` — `src/pages/WebRmmsPhReportStat/ReportStatListPage.tsx:52` | KPI `:180` · tìm `:189` · lọc `:211` · danh sách `:255` · pager `:343` · tài sản `:369` |
| `/bao-cao/nhat-ky-tuan-kiem` | `InspectJournalPage` (dùng chung) — `src/index.tsx:831` | → card `tuan-kiem` |

Dòng / ô của hub (nhãn `src/pages/WebRmmsActivity/lookupStatic.ts:83`–`:87`, `:154`–`:160`):

| Nhóm | Dòng / ô | Đích | Evidence |
|------|----------|------|----------|
| Phân hệ | Tuần đường · Tuần kiểm · Quản lý tài sản | `/bao-cao/tuan-duong` · `/bao-cao/tuan-kiem` · `/bao-cao/tai-san` (card `cuc`) | `moduleMenu.ts:11`, `:19`–`:23`, `:111`–`:142` |
| Báo cáo chung | Báo cáo định kỳ (`web-rmms-ph-report-period`) | không `to` → placeholder | `ReportHubPage.tsx:48`–`:56` |
| | Báo cáo đột xuất (`web-rmms-ph-report-sudden`) | placeholder | `ReportHubPage.tsx:57`–`:64` |
| | Thống kê, tổng hợp (`web-rmms-ph-report-stat`) | `reportStatListBase()` = `/bao-cao/thong-ke` | `ReportHubPage.tsx:22`, `:65`–`:74`; `src/pages/WebRmmsPhReportStat/paths.ts:2`, `:8`–`:10` |
| | Biểu đồ, phân tích (`web-rmms-ph-report-chart`) | `useCellTarget()('reportChart')` = `/bao-cao/khu` (mọi vai) | `ReportHubPage.tsx:23`, `:75`–`:83`; `src/pages/WebRmmsActivity/cellTargetMap.ts:54`; `cellTargets.ts:8`–`:12` |

Màn đích hoãn **chưa mount**: `listDeferred` `/bao-cao/dinh-ky` · `/bao-cao/dot-xuat` · `/bao-cao/bieu-do` («Deferred P1 — do not mount») — `src/pages/WebRmmsPhReportPeriod/paths.ts:16`–`:17`, `WebRmmsPhReportSudden/paths.ts:16`–`:17`, `WebRmmsPhReportChart/paths.ts:16`–`:17`. Không file nào import 3 file này và `WebRmmsPhReportInspect/paths.ts` (grep `src/**`).

## 3. Luồng dữ liệu
1. Mở `/bao-cao` → không gọi API riêng. Nhãn `useFormOptions('web-rmms-activity')` + fallback `ACTIVITY_LOOKUP_STATIC` — `HubCards.tsx:67`–`:70`. `useCellTarget` đọc hồ sơ vai (`useRoleGateProfile` → `resolveMenuMode`) — `cellTargets.ts:8`–`:12` — nhưng `reportChart` là chuỗi cố định nên vai không đổi đích.
2. `?focus=` → `resolveFocusTitleKey`: `reportPeriod|period` · `reportSudden|sudden` · `reportStat|stat` · `reportChart|chart` → ô focus (`data-focus="1"`, `scrollIntoView` nearest/smooth) — `ReportHubPage.tsx:8`–`:14`, `:28`–`:33`; `?focus=reportInspect|inspect` → `Navigate` replace `/bao-cao/tuan-kiem` (đặt sau mọi hook) — `ReportHubPage.tsx:16`–`:18`, `:35`–`:36`. Link `?focus=` chỉ có trong dev nav — `src/dev/devRoutes.ts:723`, `:737`, `:751`, `:770`, `:789`.
3. Bấm dòng phân hệ / ô có `to` → `InAppLink`; ô placeholder không làm gì (`article data-placeholder="1"`) — `HubCards.tsx:259`–`:287`.
4. Mở `/bao-cao/thong-ke` → `GET report/maintenance-summary?page&pageSize=20&search&q&from&to&workType` (search gửi cả `search` và `q` cùng giá trị) — `ReportStatListPage.tsx:75`–`:92`, `:143`–`:148`; FE `src/services/report/endpoint.ts:20`, `:209`–`:224` → BE `GET api/v1/report/maintenance-summary` — `api/src/RMMS.Service.Api/Domains/Report/Controllers/ReportQueryController.cs:9`, `:584`–`:601`. Hiện `items[]` (mã · tiêu đề · chip loại việc / trạng thái · ngày · tuyến · đội · tiến độ %) + `kpis` 6 ô — `ReportStatListPage.tsx:181`–`:186`, `:288`–`:340`.
5. Song song `GET report/assets?page=1&pageSize=20&search&q&from&to` — `ReportStatListPage.tsx:112`–`:124`, `:150`–`:155`; FE `endpoint.ts:21`, `:227`–`:241` → BE `ReportQueryController.cs:19`–`:39`. Hiện tuyến · hạng mục · SL + đơn vị · tình trạng · cập nhật (giờ ICT) — `ReportStatListPage.tsx:398`–`:437`. Chỉ trang 1, không pager cho tài sản.
6. Đổi tìm (submit form) / từ–đến ngày / loại việc → về trang 1 và gọi lại; tài sản gọi lại khi đổi tìm / ngày (không theo loại việc) — `ReportStatListPage.tsx:193`–`:198`, `:215`–`:235`. Lỗi → toast + ô lỗi «Thử lại» — `:93`–`:104`, `:260`–`:272`, `:374`–`:390`.

BE nguồn dữ liệu: tổng hợp bảo trì = `WorkOrders` `IsActive`, lọc `CreatedAt` theo ngày UTC — `api/src/RMMS.Service.Api/Domains/Report/Services/ReportService.DemoLive.cs:172`–`:193`, map `:482`–`:505`; tài sản = `GisAssetPins` `IsActive` và `Source == "demo-seed"` (lọc `UpdatedAt`) + dòng CSDL nếu có — `ReportService.AssetsLive.cs:9`–`:32`.

State giữa màn: không — hub chỉ query `focus`; màn Thống kê giữ bộ lọc / trang trong `useState`, mất khi rời màn — `ReportStatListPage.tsx:59`–`:73`.

## 4. Quyền & luật nghiệp vụ
- Thấy hub: khách (không access token) → `Navigate` `/dang-nhap?next=/bao-cao…` (replace, giữ query) — `HubCards.tsx:62`–`:65`, `:145`–`:146`. FE **không** kiểm permission code / vai; mọi vai đã đăng nhập thấy giống nhau.
- Thấy `/bao-cao/thong-ke`: khách → `/dang-nhap?next=/bao-cao/thong-ke` (không giữ query) — `ReportStatListPage.tsx:157`–`:159`, `paths.ts:5`–`:6`. Hai `useEffect` gọi API chạy trước lệnh chuyển (hook đặt trên `if`) — `:143`–`:155`.
- BE: `GET api/v1/report/assets` và `maintenance-summary` **không** có attribute quyền — `ReportQueryController.cs:8`–`:10`, `:19`, `:584`; chỉ 2 action khác trong controller có `[RequirePermission("rmms-report:reports:read")]` — `:204`, `:222`. `maintenance-summary` không đi qua lọc tuyến / vùng (`ResolveHubRouteFilterAsync`), `assets` có — `ReportService.cs:408`–`:416`, `:871`–`:886`. Lọc theo công ty: chưa thấy trong code đã đọc.
- KPI tính trên **toàn bộ** dòng sau lọc, không chỉ trang hiện tại: Tổng · Mới (`new`) · Đang làm (`in_progress`) · Xong (`done`) · Hủy (`cancelled`) · Khẩn (`workType == emergency`) — `ReportService.cs:1134`–`:1143`.
- Lọc BE: `workType` (`all`/rỗng = bỏ lọc) so khớp không phân biệt hoa thường; tìm trong mã · tiêu đề · tuyến · đội · người nhận · incidentId; sắp `Day` giảm dần rồi `Code` — `ReportService.cs:1111`–`:1132`. Giá trị FE `repair|inspect|emergency` — `ReportStatListPage.tsx:238`–`:247` — khớp `MapWorkType` — `ReportService.DemoLive.cs:594`–`:600`.
- Ô placeholder → dòng phụ «Tính năng đang phát triển.» — `HubCards.tsx:244`, `:256`; nhãn `lookupStatic.ts:8`.
- Back: `/bao-cao` → `/dbvn`; `/bao-cao/thong-ke` · `/khu` · `/nhat-ky-tuan-kiem` · `/:mod` → `/bao-cao` — `src/router/appBack.ts:64`–`:69`; header hub dùng `useActivityBase` (`'bao-cao'` thuộc `ACTIVITY_CHILD`) — `HubCards.tsx:72`–`:80`, `:144`. Slug phân hệ lạ → về `/bao-cao` — `src/pages/WebRmmsCuc/CucModuleMenuPage.tsx:49`.
- Shell: `/bao-cao` thuộc `ACTIVITY_ROOTS` → layout hoạt động — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:65`–`:73`.
- Lưu ý từ code (chưa có trong LEARNINGS):
  - Ô có `to` (Thống kê · Biểu đồ) là `InAppLink`, **không** gắn `ref` → `?focus=reportStat|reportChart` chỉ tô nổi, không cuộn (chỉ nhánh `article` placeholder gắn `ref`) — `HubCards.tsx:259`–`:272` vs `:283`.
  - `ReportStatListPage` gọi `useFormOptions('web-rmms-activity')` nhưng bỏ kết quả; nhãn chỉ lấy từ `REPORT_STAT_LOOKUP_STATIC` — `ReportStatListPage.tsx:27`–`:29`, `:53`.
  - Comment «Product hub (Cục). Twin under `/hoat-dong/bao-cao`» ở 3 file `paths.ts` stub là cũ — vai Cục + alias `/hoat-dong/*` đã xóa (LEARNINGS `[*]`) — `WebRmmsPhReportPeriod/paths.ts:4`. Tên `CUC_*` / «view Cục» trong `moduleMenu.ts` là tên cũ, route đã ở `/bao-cao/*`.
  - `reportEndpoint.fetchPatrolLogInspect` / `exportPatrolLogInspect` có trong service nhưng không màn nào gọi — `endpoint.ts:244`–`:272`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `ReportHubPage`:
- Header (back → `/dbvn` · «Báo cáo, thống kê») → GroupLabel «Giám sát và báo cáo theo phân hệ» → List 3 Row (icon · tiêu đề · mô tả · chevron) → GroupLabel «Báo cáo chung» → Grid 2×2 Tile (icon · tiêu đề · «Tính năng đang phát triển.» khi placeholder) · deep link `focus` → highlight (+ cuộn khi ô placeholder)

Cây block `ReportStatListPage`:
- Header (back → `/bao-cao` · «Thống kê, tổng hợp») → KPI grid 6 ô → SearchBar + nút Tìm → hàng lọc (2 DatePicker + Select loại việc) → Section «Tổng hợp bảo trì»: List Card (mã · tiêu đề · 2 chip · dòng phụ) + trạng thái loading / lỗi + Thử lại / rỗng → Pager ‹ Trang x/y › → Section «Tài sản»: List Card

Native-only: không — màn chỉ đọc, không GPS / camera / offline.

## 6. Bẫy đã biết
- [*] 2026-12-05 · Vai Cục (`cuc`), view v2 (`VITE_ENABLE_VIEW_V2`) và mọi route alias (`web-rmms-*`, `field/*`, `asset/*`, `incident/*`, `/hoat-dong/*`, `/quan-ly/*`, Retired…) **đã xóa khỏi code** MFE + BE (DB không đổi; view `cuc` cũ → `quan-ly`). Route memory = URL công khai: `/cuc/{x}` → `/{x}` (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/ke-hoach`…), `/cuc/{khu}` → `/khu/{khu}`, kho tài sản `/tai-san/kho`, phiếu nghiệm thu `/nghiem-thu/phieu`. Card không mô tả vai Cục / v2 / alias. Trang chủ `/trang-chu` và `/cuc` vẫn dùng.

(Chưa có dòng `[bao-cao]`. Liên quan: dòng `[cuc]` 2026-12-04 về URL `/m/bao-cao` = `ReportHubPage` — xem card `cuc`.)

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/ReportHubPage.tsx` | `4753b85335ea0de0207b98c881a7a43f99fb7bda` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhReportStat/ReportStatListPage.tsx` | `ab202a388e948358d565d3b9e2772ebabc9fa2c2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhReportStat/paths.ts` | `833eaa4a2361a544bc0d0ae9bf83a4b50da505a2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhReportStat/lookupStatic.ts` | `da3c1055c59073fd6716438fceed79367cfa5e0f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/report/endpoint.ts` | `9391a8174dbdd8a7ca2b45dbe8e9718c599b98f6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhReportPeriod/paths.ts` | `d71f4ef737e76b66f2f9e5d7681fff1f00df8b10` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhReportSudden/paths.ts` | `7984863e072dda24f026b273801b57c52be93966` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhReportChart/paths.ts` | `a56ce46bf82cd9c9390a646ebbba5c616e38c775` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhReportInspect/paths.ts` | `850d3f78ca02fcbfc82cb59bf25ada66df634866` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×4, 2 dòng) | `3abadcccb2f6961a7638ab058a8f6461bd336dcb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/HubCards.tsx` (neo ×6, 72 dòng) | `320e1976425b76b693f24154454c53d270a84cf1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/lookupStatic.ts` (neo ×4, 7 dòng) | `c970c85f5193bd94eb6256c1ffefdeaa9f4621be` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/moduleMenu.ts` (neo ×3, 32 dòng) | `ec06f2e44bf848c7ae24beed9b2bb5e1e386a254` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/cellTargetMap.ts` (neo ×1, 1 dòng) | `a414a36ce436cf778bbb2e4046836ee849bd941f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/cellTargets.ts` (neo ×1, 5 dòng) | `fe1d7d8924c1425d2f103af91722759e598a7e49` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucHomePage.tsx` (neo ×1, 1 dòng) | `ac391fb4114e880c2d1bf40603879cb28bd346b1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucModuleMenuPage.tsx` (neo ×1, 1 dòng) | `1e124c2a5a06106794eac936367ae72ed0e2bb05` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×1, 9 dòng) | `bf30396d24b0fd6411d51c9260464fef1278d068` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×1, 6 dòng) | `f5f9fe42ba9b747b432a0de259402ff2950eb078` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/dev/devRoutes.ts` (neo ×5, 1 dòng) | `10afa288cce8d7168b4f43964e08ed62e650dd36` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Report/Controllers/ReportQueryController.cs` (neo ×3, 21 dòng) | `10b8d44bc4e9c366c9d0bcf23e32539c607599fa` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Report/Services/ReportService.cs` (neo ×4, 23 dòng) | `22befbb47cb4177ef97715c87822ca72365ccf1f` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Report/Services/ReportService.DemoLive.cs` (neo ×5, 24 dòng) | `056a70915b03020e9b39f0415283d08746d5b1a9` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Report/Services/ReportService.AssetsLive.cs` (neo ×1, 24 dòng) | `3c4dde0774177e97f344099a9b48f2e2f5bc12d9` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `25b30a4522c921e402e614777b0d5322176010a9` (working tree có thay đổi chưa commit — hash theo working tree) · `Linm.RMMS.WebService` @ `28e3db69356c1ce6cb0ca0608b1b1a14b20874d5`
watchDirs: `src/pages/WebRmmsPhReportStat` (màn Thống kê) + thư mục stub `WebRmmsPhReportPeriod` · `WebRmmsPhReportSudden` · `WebRmmsPhReportChart` · `WebRmmsPhReportInspect` (hiện chỉ `paths.ts`) — thêm file màn → card stale. `src/pages/WebRmmsActivity` dùng chung, không khai.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | không | — (hub chưa có context riêng; context từng ô: xem «Tài liệu») |
| L2 Demo | không | — |
| L3 Specs | không | — (entry không có `specsDir`) |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsActivity/ReportHubPage.tsx` + `HubCards.tsx` · `src/pages/WebRmmsPhReportStat/*` · service `src/services/report/endpoint.ts` |
| L5 State | có | không STATUS · query `focus` (hub) · `useState` bộ lọc / trang (Thống kê) |
| L6 API | có | `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Report/Controllers/ReportQueryController.cs` (`api/v1/report/maintenance-summary` · `api/v1/report/assets`) |

**Tài liệu:** context từng ô `docs/context/features/web-rmms-ph-report-{period,sudden,stat,chart,inspect}.md` · specs `specs/web-rmms-ph-report-{period,sudden,stat,chart,inspect}/` · data-analy `specs/_data-analy/features/web-rmms-ph-report-*-{control-hint,real-data}.md` · không thư mục `docs/tinh-nang/` riêng cho Báo cáo (không mã hạng mục → bỏ `hangMucCode`).
