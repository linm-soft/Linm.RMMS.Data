# Harness — Hoạt động Tuần đường và Tuần kiểm đường bộ (`tuan`)

> schemaVersion 2 · updatedAt 2026-12-05T04:33:10Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> Entry `features.json` chưa có `slug` / `specsDir` / `hangMucCode` (không có context / specs riêng).
> Phạm vi card: **chỉ** màn hub `/tuan` (3 ô). Màn đích → card [`tuan-duong`](tuan-duong.md) (`/tuan-duong`, `/tuan/tuan-duong`) · [`tuan-kiem`](tuan-kiem.md) (`/tuan-kiem`, `/tuan/tuan-kiem`) · [`van-de`](van-de.md) (`/tuan/van-de-cong-viec`).

## 1. Tóm tắt
Hub «Hoạt động Tuần đường và Tuần kiểm đường bộ» cho người đã đăng nhập, mở từ ô thứ 3 của `/dbvn`: 3 ô ảnh — **Tuần đường** · **Tuần kiểm** · **Vấn đề và công việc**. Đích hai ô đầu đổi theo vai đang xem (hub hiện trường hoặc hub giám sát chỉ xem); ô Vấn đề luôn về một hub chung. Màn không gọi API riêng.

## 2. Màn & route
Route `tuan` dưới `WebRmmsShellLayout` — `src/index.tsx:819` (shell cha `:780`). Lối vào: ô `patrol` «Hoạt động Tuần đường và Tuần kiểm đường bộ» trên `/dbvn` (`CucHomePage`) — `src/pages/WebRmmsCuc/CucHomePage.tsx:16`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/tuan` | `PatrolActivityPage` — `src/pages/WebRmmsActivity/PatrolActivityPage.tsx:6` | khung `ActivityScreen` (tiêu đề · back · cổng khách) — `src/pages/WebRmmsActivity/HubCards.tsx:123`–`:159` · `ShotList` 3 ô ảnh — `HubCards.tsx:308`–`:344`; ô `road` / `inspect` / `issue` — `PatrolActivityPage.tsx:24`–`:62` |

Ô (nhãn `lookupStatic.ts:57`–`:63`, ảnh `SHOT_PIC` — `HubCards.tsx:33`–`:37`):

| Ô | Đích | Evidence |
|---|------|----------|
| Tuần đường (`road`, `web-rmms-ph-patrol-road`) | vai TĐ/TK → `/tuan-duong` · vai khác → `/tuan/tuan-duong` (`PatrolHubPage` chỉ xem) | `src/pages/WebRmmsActivity/cellTargetMap.ts:32` |
| Tuần kiểm (`inspect`, `web-rmms-ph-patrol-inspect`) | vai TĐ/TK → `/tuan-kiem` · vai khác → `/tuan/tuan-kiem` (`InspectHubPage`) | `cellTargetMap.ts:34` |
| Vấn đề và công việc (`issue`, `web-rmms-issue-hub`) | luôn `/tuan/van-de-cong-viec` (`IssueHubPage`) | `cellTargetMap.ts:52` |

Back header → `/dbvn` (`'tuan'` thuộc `ACTIVITY_CHILD`) — `HubCards.tsx:72`–`:79`, `:144`.

## 3. Luồng dữ liệu
1. Mở `/tuan` (có token) → `useCellTarget()` đọc hồ sơ vai qua `useRoleGateProfile` — `src/pages/WebRmmsActivity/cellTargets.ts:8`–`:12` → `GET api/v1/auth/profile` (BFF Mobile, base `…/mobile-bff/api/v1`) — `src/services/auth/roleGate.ts:263`–`:267`; một request dùng chung cho shell và trang con (cache). BE làm giàu hồ sơ vai ở `GET api/v1/integration/users/me` — `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppUsersController.cs:15`, `:35`–`:40`.
2. `resolveMenuMode(profile)` → `cellAudience` (`field` | `supervise`) → `cellTarget(cell, audience)` — `cellTargetMap.ts:57`–`:64`; `src/services/auth/viewRoleRules.ts:103`–`:118`.
3. Bấm ô → `InAppLink` tới đích, không gọi API — `HubCards.tsx:329`–`:333`.

Nhãn: `useFormOptions('web-rmms-activity')` + fallback `ACTIVITY_LOOKUP_STATIC` — `HubCards.tsx:67`–`:70`.
State giữa màn: không — không store / query param riêng; chỉ hồ sơ vai dùng chung.

## 4. Quyền & luật nghiệp vụ
- Thấy màn: khách (không access token) → `Navigate` `/dang-nhap?next=/tuan` (replace) — `HubCards.tsx:62`–`:65`, `:145`–`:146`. FE **không** kiểm permission code trên màn.
- Ô Vấn đề luôn hiện: `showIssue = true` (comment v2 «theo mã quyền» là code cũ) — `PatrolActivityPage.tsx:12`–`:13`. `profile` lấy ở `:11` nhưng không dùng.
- Đích ô Tuần đường / Tuần kiểm: mode `tuan-duong` | `tuan-kiem` → `field`; mọi mode khác (`quan-ly`, `default`, `pick`) → `supervise` (hub `/tuan/*`) — `cellTargetMap.ts:57`–`:59`.
- Mode: không được chọn vai → `menuModeFromCaps(roleCaps)`; phiên admin (`canPickRole`) → `viewRole` đã chọn, mặc định `tuan-duong` — `viewRoleRules.ts:103`–`:118`.
- Shell: `/tuan` và `/tuan/*` thuộc `ACTIVITY_ROOTS` → layout hoạt động, tab Trang chủ sáng — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:65`–`:73`.
- Lưu ý từ code (chưa có trong LEARNINGS):
  - Khi hồ sơ vai chưa tải xong, `profile` = `EMPTY` (roleCaps rỗng) → mode `default` → ô trỏ **hub giám sát** `/tuan/*`; người vai hiện trường bấm quá nhanh sẽ vào hub chỉ xem — `src/services/auth/useRoleGateProfile.ts:27`–`:51`, `viewRoleRules.ts:108`.
  - `ACTIVITY_CHILD` khớp segment đầu `tuan` nên mọi `/tuan/*` dùng `ActivityScreen` mà không truyền `backTo` cũng back về `/dbvn` — `HubCards.tsx:72`–`:79`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `PatrolActivityPage`:
- Header (back → `/dbvn` · tiêu đề «Hoạt động Tuần đường và Tuần kiểm đường bộ») → List(ShotRow ×3: ảnh 276×216 · tiêu đề · mô tả · chevron)

Native-only: không — màn điều hướng thuần; chỉ cần đích ô theo vai giống web (field / supervise).

## 6. Bẫy đã biết
- [*] 2026-12-05 · Vai Cục (`cuc`), view v2 (`VITE_ENABLE_VIEW_V2`) và mọi route alias (`web-rmms-*`, `field/*`, `asset/*`, `incident/*`, `/hoat-dong/*`, `/quan-ly/*`, Retired…) **đã xóa khỏi code** MFE + BE (DB không đổi; view `cuc` cũ → `quan-ly`). Route memory = URL công khai: `/cuc/{x}` → `/{x}` (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/ke-hoach`…), `/cuc/{khu}` → `/khu/{khu}`, kho tài sản `/tai-san/kho`, phiếu nghiệm thu `/nghiem-thu/phieu`. Card không mô tả vai Cục / v2 / alias. Trang chủ `/trang-chu` và `/cuc` vẫn dùng.

(Chưa có dòng `[tuan]`.)

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/PatrolActivityPage.tsx` | `8bd7df30be6d2e4eba8436fb646e077bccaa3b80` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×1, 1 dòng) | `b9971e2b9daa850ffd45146772018a0a88a1016c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/HubCards.tsx` (neo ×4, 37 dòng) | `60c7cd9a3b4397c57c90ec167e6ea84f66110201` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/cellTargetMap.ts` (neo ×4, 8 dòng) | `885de63dd4fc035a3baccf911905681484d448f2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/cellTargets.ts` (neo ×1, 5 dòng) | `fe1d7d8924c1425d2f103af91722759e598a7e49` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/lookupStatic.ts` (neo ×1, 7 dòng) | `3a22a6d51f5d24e5be3dbb89cc5637faedab92a6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/viewRoleRules.ts` (neo ×1, 16 dòng) | `1635605e062dea9eb44582cbdfa64911be059b00` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/useRoleGateProfile.ts` (neo ×1, 25 dòng) | `b8172264d03b39ac4027f9f3e5c8a9e3c54f0c15` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/roleGate.ts` (neo ×1, 5 dòng) | `d05900f3157b9c31d2c23d41b5671d99806c241c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucHomePage.tsx` (neo ×1, 1 dòng) | `2a3ad5afb0b7db53b6f3ddd22ff0634bddf85e1b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×1, 9 dòng) | `bf30396d24b0fd6411d51c9260464fef1278d068` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppUsersController.cs` (neo ×1, 11 dòng) | `57dda538665bddfb60bebfd2ac405ca5b8e5b77f` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`
watchDirs: không — `src/pages/WebRmmsActivity` dùng chung nhiều màn hoạt động (không khai thư mục dùng chung).

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | không | — (chưa có `docs/context/features/*` riêng) |
| L2 Demo | không | — |
| L3 Specs | không | — (entry không có `specsDir`) |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsActivity/PatrolActivityPage.tsx` + `HubCards.tsx` · `cellTargets.ts` / `cellTargetMap.ts` |
| L5 State | có | không STATUS · hồ sơ vai dùng chung `src/services/auth/useRoleGateProfile.ts` |
| L6 API | có | BFF `auth/profile` · `Linm.RMMS.WebService` `Domains/Integration/Controllers/AppUsersController.cs` (`GET integration/users/me`) |

**Tài liệu:** chưa có (không `slug` / `hangMucCode`).
