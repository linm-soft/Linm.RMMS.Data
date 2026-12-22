# Harness — An toàn giao thông (`atgt`)

> schemaVersion 2 · updatedAt 2026-12-05T05:05:50Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`, đọc working tree). Path `src/…` tương đối MFE. Không có BE riêng — màn không gọi API.
> Entry `features.json` chưa có `slug` / `specsDir` / `hangMucCode`: hub không có context riêng; 2 context `web-rmms-ph-safety-*` là của **từng dòng** (xem «Tài liệu» cuối card), không phải của hub.
> Phạm vi card: màn hub `/atgt` (2 dòng, **cả 2 đều placeholder** — chưa có màn đích). Nhóm `atgt` của tuần kiểm (báo tai nạn / điểm tiềm ẩn — card `tuan-kiem`) và ô «Hệ thống ATGT» của tài sản (`/tai-san?focus=assetAtgt`) là tính năng khác, ngoài card.

## 1. Tóm tắt
Hub «An toàn giao thông» cho người đã đăng nhập, mở từ ô `safety` trên `/dbvn`: ảnh banner ATGT + 2 dòng — **Báo cáo An toàn giao thông** · **Kết quả xử lý**. Hiện mọi dòng là placeholder («Tính năng đang phát triển.»), không bấm được, không gọi API. `?focus=<key>` làm nổi + cuộn tới một dòng.

## 2. Màn & route
Route `atgt` dưới `WebRmmsShellLayout` — `src/index.tsx:824` (shell cha `:774`, lazy import `:192`–`:193`). Lối vào: ô `safety` «An toàn giao thông» trên `/dbvn` (`CucHomePage`) — `src/pages/WebRmmsCuc/CucHomePage.tsx:19`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/atgt{,?focus=…}` | `SafetyHubPage` — `src/pages/WebRmmsActivity/SafetyHubPage.tsx:11` | khung `ActivityScreen` (tiêu đề `safetyTitle` · back · ảnh `safety` · cổng khách) — `src/pages/WebRmmsActivity/HubCards.tsx:123`–`:159`, ảnh `:13`, `:43` · `RowList overlap` 2 dòng — `SafetyHubPage.tsx:32`–`:61`, `HubCards.tsx:161`–`:232` |

Dòng (nhãn `src/pages/WebRmmsActivity/lookupStatic.ts:78`–`:82`):

| Dòng | `titleKey` / `feature` | Đích | Evidence |
|------|------------------------|------|----------|
| Báo cáo An toàn giao thông | `safetyReport` / `web-rmms-ph-safety-report` | không có `to` → placeholder | `SafetyHubPage.tsx:37`–`:48` |
| Kết quả xử lý | `safetyResult` / `web-rmms-ph-safety-result` | placeholder | `SafetyHubPage.tsx:49`–`:59` |

Màn đích dự kiến **chưa mount**: `src/pages/WebRmmsPhSafetyResult/paths.ts` chỉ có hằng `SAFETY_HUB = '/atgt'` · `SAFETY_RESULT_HUB_FOCUS` · `listDeferred: '/atgt/ket-qua'` ghi «Deferred P1 — do not mount» — `:5`, `:8`, `:13`–`:14`; không file nào import (grep `src/**`). Dòng Báo cáo **chưa có** thư mục stub `WebRmmsPhSafetyReport` (chưa thấy trong code).

Back header → `/dbvn` (`'atgt'` thuộc `ACTIVITY_CHILD`) — `HubCards.tsx:72`–`:80`, `:144`; bảng back shell `['/atgt', '/dbvn']` — `src/router/appBack.ts:63`.

## 3. Luồng dữ liệu
1. Mở `/atgt` → không gọi API riêng. Nhãn: `useFormOptions('web-rmms-activity')` + fallback `ACTIVITY_LOOKUP_STATIC` — `HubCards.tsx:67`–`:70` (endpoint của `useFormOptions` nằm trong thư viện common, chưa thấy trong code MFE).
2. Đọc `?focus=` → `resolveFocusTitleKey`: `safetyReport|report` · `safetyResult|result` → `titleKey`; khác → không focus — `SafetyHubPage.tsx:5`–`:14`.
3. Dòng focus: `data-focus="1"` (nền xanh nhạt + viền) + gắn `ref` → `scrollIntoView({ block: 'nearest', behavior: 'smooth' })` — `HubCards.tsx:179`, `:223`–`:224`; `SafetyHubPage.tsx:17`–`:22`; CSS `src/pages/WebRmmsActivity/activity.module.css:293`. Link `?focus=` hiện chỉ có trong dev nav — `src/dev/devRoutes.ts:695`, `:709`.
4. Bấm dòng → không làm gì (phần tử `article data-placeholder="1"`, không phải link) — `HubCards.tsx:215`–`:227`.

State giữa màn: không — chỉ query param `focus`.

## 4. Quyền & luật nghiệp vụ
- Thấy màn: khách (không access token) → `Navigate` `/dang-nhap?next=/atgt…` (replace, giữ cả `?focus`) — `HubCards.tsx:62`–`:65`, `:145`–`:146`. FE **không** kiểm permission code / vai trên màn; mọi vai đã đăng nhập thấy giống nhau.
- Dòng không có `to` → hiện dòng phụ «Tính năng đang phát triển.» (`placeholder`) — `HubCards.tsx:173`, `:190`; nhãn `lookupStatic.ts:8`.
- Shell: `/atgt` thuộc `ACTIVITY_ROOTS` → layout hoạt động, tab Trang chủ sáng — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:65`–`:73`.
- Lưu ý từ code (chưa có trong LEARNINGS):
  - `icon="shield"` truyền vào `ActivityScreen` nhưng component không dùng prop `icon` (chỉ khai trong type) — `SafetyHubPage.tsx:29`, `HubCards.tsx:123`–`:132`.
  - Comment `paths.ts` «Product hub (Cục). Twin under `/hoat-dong/atgt`» là cũ — vai Cục + alias `/hoat-dong/*` đã xóa (LEARNINGS `[*]`) — `src/pages/WebRmmsPhSafetyResult/paths.ts:4`.
  - Thêm màn đích: đặt `to` cho dòng ở `SafetyHubPage.tsx` và mount route dưới shell; khi đó dòng thành `InAppLink` và `ref` focus **không** còn được gắn (chỉ nhánh `article` gắn `ref`) — `HubCards.tsx:200`–`:213` vs `:224`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `SafetyHubPage`:
- Header (back → `/dbvn` · tiêu đề «An toàn giao thông») → Ảnh banner `safety` (ẩn khi lỗi tải) → List chồng lên ảnh (Row ×2: icon · tiêu đề · mô tả · «Tính năng đang phát triển.» · chevron; trạng thái disabled/placeholder) · deep link `focus` → highlight + cuộn tới dòng

Native-only: không — màn điều hướng thuần, chưa có dữ liệu.

## 6. Bẫy đã biết
- [*] 2026-12-05 · Vai Cục (`cuc`), view v2 (`VITE_ENABLE_VIEW_V2`) và mọi route alias (`web-rmms-*`, `field/*`, `asset/*`, `incident/*`, `/hoat-dong/*`, `/quan-ly/*`, Retired…) **đã xóa khỏi code** MFE + BE (DB không đổi; view `cuc` cũ → `quan-ly`). Route memory = URL công khai: `/cuc/{x}` → `/{x}` (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/ke-hoach`…), `/cuc/{khu}` → `/khu/{khu}`, kho tài sản `/tai-san/kho`, phiếu nghiệm thu `/nghiem-thu/phieu`. Card không mô tả vai Cục / v2 / alias. Trang chủ `/trang-chu` và `/cuc` vẫn dùng.

(Chưa có dòng `[atgt]`.)

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/SafetyHubPage.tsx` | `854fc0394fd4e19a60e2113a8c522acc14e66853` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhSafetyResult/paths.ts` | `a9e502ba25cfadcf09263be5435cdb203a3bb722` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×1, 1 dòng) | `7221bcd91358d4f7a33cc0bf1ff4b86212108980` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/HubCards.tsx` (neo ×4, 72 dòng) | `46d1bb67918eb1e3bef5982576e614174658ad08` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/lookupStatic.ts` (neo ×3, 5 dòng) | `43005e10bc8f12dd47cf72119418ae95678b7a11` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/activity.module.css` (neo ×1, 5 dòng) | `b7a3c1af564535dd88e306a5aeb1b5dc58b9d652` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucHomePage.tsx` (neo ×1, 1 dòng) | `1b8157d6beddaa557fdd1ff314ead6745a7b0cde` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×1, 9 dòng) | `bf30396d24b0fd6411d51c9260464fef1278d068` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×1, 1 dòng) | `cc6500ddd3601fbacc2f291c3ceb9b0f9005dfea` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/dev/devRoutes.ts` (neo ×2, 1 dòng) | `cd73a5474758752d5dba16e480c89ab5d42a5ab4` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `25b30a4522c921e402e614777b0d5322176010a9` (working tree có thay đổi chưa commit ở `index.tsx` · `HubCards.tsx` · `CucHomePage.tsx` · `WebRmmsShellLayout.tsx` · `appBack.ts` · `devRoutes.ts` · `WebRmmsPhSafetyResult/paths.ts` — hash theo working tree)
watchDirs: thư mục màn đích hoãn `src/pages/WebRmmsPhSafetyResult` (hiện chỉ `paths.ts`) — thêm file màn → card stale. `src/pages/WebRmmsActivity` dùng chung, không khai.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | không | — (hub chưa có context riêng; context từng dòng: xem «Tài liệu») |
| L2 Demo | không | — |
| L3 Specs | không | — (entry không có `specsDir`) |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsActivity/SafetyHubPage.tsx` + `HubCards.tsx` · stub `src/pages/WebRmmsPhSafetyResult/paths.ts` |
| L5 State | có | không STATUS · chỉ query param `focus` |
| L6 API | không | — (màn không gọi API) |

**Tài liệu:** context từng dòng `docs/context/features/web-rmms-ph-safety-report.md` · `web-rmms-ph-safety-result.md` (status draft, `mfeStdRoute` cũ `/web-rmms-ph-safety-*`) · data-analy `specs/_data-analy/features/web-rmms-ph-safety-{report,result}-{control-hint,real-data}.md` · không thư mục `docs/tinh-nang/` riêng cho ATGT (không mã hạng mục → bỏ `hangMucCode`).
