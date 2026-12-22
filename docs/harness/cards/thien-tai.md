# Harness — Phòng chống thiên tai (`thien-tai`)

> schemaVersion 2 · updatedAt 2026-12-05T04:59:10Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`, đọc working tree). Path `src/…` tương đối MFE. Không có BE riêng — màn không gọi API.
> Entry `features.json` chưa có `slug` / `specsDir` / `hangMucCode`: hub không có context riêng; 4 context `web-rmms-ph-storm-*` là của **từng dòng** (xem «Tài liệu» cuối card), không phải của hub.
> Phạm vi card: màn hub `/thien-tai` (4 dòng, **cả 4 đều placeholder** — chưa có màn đích). `rpt-thien-tai` (báo cáo thiên tai, MFE `Linm.Web.RMMS.Report`, `/bao-cao/thien-tai`) là tính năng khác, ngoài card.

## 1. Tóm tắt
Hub «Phòng chống thiên tai» cho người đã đăng nhập, mở từ ô `storm` trên `/dbvn`: ảnh banner bão + 4 dòng — **Văn bản chỉ đạo** · **Dự báo** · **Hoạt động** · **Kết quả**. Hiện mọi dòng là placeholder («Tính năng đang phát triển.»), không bấm được, không gọi API. `?focus=<key>` làm nổi + cuộn tới một dòng.

## 2. Màn & route
Route `thien-tai` dưới `WebRmmsShellLayout` — `src/index.tsx:823` (shell cha `:774`, lazy import `:189`–`:190`). Lối vào: ô `storm` «Phòng chống thiên tai» trên `/dbvn` (`CucHomePage`) — `src/pages/WebRmmsCuc/CucHomePage.tsx:18`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/thien-tai{,?focus=…}` | `StormHubPage` — `src/pages/WebRmmsActivity/StormHubPage.tsx:13` | khung `ActivityScreen` (tiêu đề `stormTitle` · back · ảnh `storm` · cổng khách) — `src/pages/WebRmmsActivity/HubCards.tsx:123`–`:159`, ảnh `:42` · `RowList overlap` 4 dòng — `StormHubPage.tsx:34`–`:82`, `HubCards.tsx:161`–`:232` |

Dòng (nhãn `src/pages/WebRmmsActivity/lookupStatic.ts:69`–`:77`):

| Dòng | `titleKey` / `feature` | Đích | Evidence |
|------|------------------------|------|----------|
| Văn bản chỉ đạo | `stormDoc` / `web-rmms-ph-storm-doc` | không có `to` → placeholder | `StormHubPage.tsx:40`–`:49` |
| Dự báo | `stormForecast` / `web-rmms-ph-storm-forecast` | placeholder | `StormHubPage.tsx:51`–`:59` |
| Hoạt động | `stormWork` / `web-rmms-ph-storm-work` | placeholder (test chốt: không trỏ danh sách sự cố) | `StormHubPage.tsx:61`–`:70` · `src/pages/WebRmmsActivity/cellTargetMap.test.ts:52`–`:54` |
| Kết quả | `stormResult` / `web-rmms-ph-storm-result` | placeholder | `StormHubPage.tsx:72`–`:80` |

Màn đích dự kiến **chưa mount**: `src/pages/WebRmmsPhStorm{Doc,Forecast,Work,Result}/paths.ts` chỉ có hằng `listDeferred` (`/thien-tai/van-ban` · `/du-bao` · `/ung-pho` · `/ket-qua`) ghi «Deferred P1 — do not mount» — `src/pages/WebRmmsPhStormDoc/paths.ts:13`–`:14` (3 file kia cùng dòng); không file nào import các `paths.ts` này (grep `src/**/*.{ts,tsx}`).

Back header → `/dbvn` (`'thien-tai'` thuộc `ACTIVITY_CHILD`) — `HubCards.tsx:72`–`:80`, `:144`; bảng back shell `['/thien-tai', '/dbvn']` — `src/router/appBack.ts:62`.

## 3. Luồng dữ liệu
1. Mở `/thien-tai` → không gọi API riêng. Nhãn: `useFormOptions('web-rmms-activity')` + fallback `ACTIVITY_LOOKUP_STATIC` — `HubCards.tsx:67`–`:70` (endpoint của `useFormOptions` nằm trong thư viện common, chưa thấy trong code MFE).
2. Đọc `?focus=` → `resolveFocusTitleKey`: `stormDoc|doc` · `stormForecast|forecast` · `stormWork|work` · `stormResult|result` → `titleKey`; khác → không focus — `StormHubPage.tsx:5`–`:16`.
3. Dòng focus: `data-focus="1"` (nền xanh nhạt + viền) + gắn `ref` → `scrollIntoView({ block: 'nearest', behavior: 'smooth' })` — `HubCards.tsx:179`, `:223`–`:224`; `StormHubPage.tsx:19`–`:24`; CSS `src/pages/WebRmmsActivity/activity.module.css:293`. Link `?focus=` hiện chỉ có trong dev nav — `src/dev/devRoutes.ts:639`, `:653`, `:667`, `:681`.
4. Bấm dòng → không làm gì (phần tử `article data-placeholder="1"`, không phải link) — `HubCards.tsx:215`–`:227`.

State giữa màn: không — chỉ query param `focus`.

## 4. Quyền & luật nghiệp vụ
- Thấy màn: khách (không access token) → `Navigate` `/dang-nhap?next=/thien-tai…` (replace, giữ cả `?focus`) — `HubCards.tsx:62`–`:65`, `:145`–`:146`. FE **không** kiểm permission code / vai trên màn; mọi vai đã đăng nhập thấy giống nhau.
- Dòng không có `to` → hiện dòng phụ «Tính năng đang phát triển.» (`placeholder`) — `HubCards.tsx:173`, `:190`; nhãn `lookupStatic.ts:8`.
- Shell: `/thien-tai` thuộc `ACTIVITY_ROOTS` → layout hoạt động, tab Trang chủ sáng — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:65`–`:73`.
- Lưu ý từ code (chưa có trong LEARNINGS):
  - `icon="cloud"` truyền vào `ActivityScreen` nhưng component không dùng prop `icon` (chỉ khai trong type) — `StormHubPage.tsx:31`, `HubCards.tsx:123`–`:132`.
  - Comment `paths.ts` «Twin under `/hoat-dong/thien-tai`» là cũ — alias `/hoat-dong/*` đã xóa (LEARNINGS `[*]`) — `src/pages/WebRmmsPhStormDoc/paths.ts:4`.
  - Thêm màn đích: đặt `to` cho dòng ở `StormHubPage.tsx` và mount route dưới shell; khi đó dòng thành `InAppLink` và `ref` focus **không** còn được gắn (chỉ nhánh `article` gắn `ref`) — `HubCards.tsx:200`–`:213` vs `:224`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `StormHubPage`:
- Header (back → `/dbvn` · tiêu đề «Phòng chống thiên tai») → Ảnh banner `storm` (ẩn khi lỗi tải) → List chồng lên ảnh (Row ×4: icon · tiêu đề · mô tả · «Tính năng đang phát triển.» · chevron; trạng thái disabled/placeholder) · deep link `focus` → highlight + cuộn tới dòng

Native-only: không — màn điều hướng thuần, chưa có dữ liệu.

## 6. Bẫy đã biết
- [*] 2026-12-05 · Vai Cục (`cuc`), view v2 (`VITE_ENABLE_VIEW_V2`) và mọi route alias (`web-rmms-*`, `field/*`, `asset/*`, `incident/*`, `/hoat-dong/*`, `/quan-ly/*`, Retired…) **đã xóa khỏi code** MFE + BE (DB không đổi; view `cuc` cũ → `quan-ly`). Route memory = URL công khai: `/cuc/{x}` → `/{x}` (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/ke-hoach`…), `/cuc/{khu}` → `/khu/{khu}`, kho tài sản `/tai-san/kho`, phiếu nghiệm thu `/nghiem-thu/phieu`. Card không mô tả vai Cục / v2 / alias. Trang chủ `/trang-chu` và `/cuc` vẫn dùng.

(Chưa có dòng `[thien-tai]`.)

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/StormHubPage.tsx` | `6d443cd4d2ec0d68bd6031cd57c1fcc750eb09f6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhStormDoc/paths.ts` | `a653582eadee1621576208ebdcce160586281fef` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhStormForecast/paths.ts` | `b3f2a403705901a3ab5626e673205ca5e5b56d33` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhStormWork/paths.ts` | `78e37801a12ab5920602e512a4f5e5e16b44076d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhStormResult/paths.ts` | `8358e9e9d1919294c4675fd7a79172900dcb5719` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×1, 1 dòng) | `382e0af36fe5cdb87318fa3469c6edb087d2352c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/HubCards.tsx` (neo ×4, 72 dòng) | `46d1bb67918eb1e3bef5982576e614174658ad08` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/lookupStatic.ts` (neo ×3, 9 dòng) | `a9e3d63c2fe0c821c62561dec30ce8d6e56db4fd` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/activity.module.css` (neo ×1, 5 dòng) | `b7a3c1af564535dd88e306a5aeb1b5dc58b9d652` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/cellTargetMap.test.ts` (neo ×1, 3 dòng) | `b816dfa305ce7ac4ebbc29ec87454c05a67249bf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucHomePage.tsx` (neo ×1, 1 dòng) | `674ade25e8401e3617d1afe27bbbf523bd0a1b72` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×1, 9 dòng) | `bf30396d24b0fd6411d51c9260464fef1278d068` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×1, 1 dòng) | `8a1fb6e5eff940f82ea9190470f2c88689a6bdbf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/dev/devRoutes.ts` (neo ×4, 1 dòng) | `db24cd4e9e22f0ffad3a6e6ae5a54a07a3a23ce9` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `25b30a4522c921e402e614777b0d5322176010a9` (working tree có thay đổi chưa commit ở `index.tsx` · `HubCards.tsx` · `CucHomePage.tsx` · `WebRmmsShellLayout.tsx` · `appBack.ts` — hash theo working tree)
watchDirs: 4 thư mục màn đích hoãn `src/pages/WebRmmsPhStorm{Doc,Forecast,Work,Result}` (hiện mỗi thư mục chỉ `paths.ts`) — thêm file màn → card stale. `src/pages/WebRmmsActivity` dùng chung, không khai.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | không | — (hub chưa có context riêng; context từng dòng: xem «Tài liệu») |
| L2 Demo | không | — |
| L3 Specs | không | — (entry không có `specsDir`) |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsActivity/StormHubPage.tsx` + `HubCards.tsx` · stub `src/pages/WebRmmsPhStorm*/paths.ts` |
| L5 State | có | không STATUS · chỉ query param `focus` |
| L6 API | không | — (màn không gọi API) |

**Tài liệu:** context từng dòng `docs/context/features/web-rmms-ph-storm-doc.md` · `web-rmms-ph-storm-forecast.md` · `web-rmms-ph-storm-work.md` · `web-rmms-ph-storm-result.md` (status draft, `mfeStdRoute` cũ `/web-rmms-ph-storm-*`) · data-analy `specs/_data-analy/features/web-rmms-ph-storm-*-{control-hint,real-data}.md` · thư mục `docs/tinh-nang/pctt/` (không mã hạng mục → bỏ `hangMucCode`).
