# Design — tai-san-dieu-chinh (mobile list · Bớt hoặc sửa tài sản)

| Field | Value |
|-------|-------|
| feature | `tai-san-dieu-chinh` |
| title | [Design] [Mobile] Bớt hoặc sửa tài sản |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_dfe05c96`) |
| packKind | **`list`** (PO confirm · phone search AA-03 debounce · soft DELETE modal) |
| changeScope | `new_page` (native) · web `AssetAdjustPage` live · list + soft DELETE · Sửa→peer |
| formPattern | **N/A** (list + confirm modal · Leave dirty N/A) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmSearchField` · card list · Pagination · EmptyChrome · Dialog · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html#sc-tai-san-dieu-chinh` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html#sc-tai-san-dieu-chinh` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · web peer `AssetAdjustPage` `/tai-san/dieu-chinh` cite only |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| Grid Kind B / Report AC | **N/A** · **cấm** LinErpListFilterBar / export / FAB / DES-GRID CRUD / PUT |
| updatedAt | `2026-11-19T16:05:00.000Z` |
| taskId | `task_dfe05c96` |
| contentHash | sha256:tsdc-ch-20261119a |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/tai-san-dieu-chinh.md` |
| DA | `_data-analy/tai-san-dieu-chinh-control-hint.md` · `tai-san-dieu-chinh-real-data.md` · `tai-san-dieu-chinh-action-tree.md` · `tai-san-dieu-chinh-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `AssetAdjustPage.tsx` · `ASSET_ADJUST_LOOKUP_STATIC` · zones `AA-03`…`AA-08` · route `/tai-san/dieu-chinh` (cite · **không** crawl) |
| DEM | `specs/tai-san-dieu-chinh/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent Kind B filter / export / FAB / PUT typed CRUD / ERP.* / re-scan demo / `demoItems` SSOT / hard delete / system alert.

## 1. Pattern

| Surface | Full-screen stack list · soft-delete **Modal** AA-08 · **không** typed form · tabs **none** |
| Action this slug | Auth gate · search debounce 320ms · GET list cards · pager 50 · Sửa→peer · Bớt→modal DELETE soft · empty/error+retry |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **chỉ** `GET asset/road-assets` (?search&page&pageSize=50) · `DELETE asset/road-assets/{id}` · Mobile.Bff `RoadAssetsMobileController` · DOMAIN Asset |
| Offline | error + retry · DELETE fail → toastFail giữ row · **cấm** fake 200 / hardcode list |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-ASSET-ADJUST` `#sc-tai-san-dieu-chinh` | Bớt hoặc sửa tài sản | AA-03…AA-08 · `data-testid=tai-san-dieu-chinh` |
| `DES-MOB-ASSET-ADJUST-SEARCH` | Search AA-03 | debounce 320ms · reset page=1 · **không** nút Tìm riêng |
| `DES-MOB-ASSET-ADJUST-CARD` | Asset row AA-04 | code ≥16 · type/route 13 · Sửa AA-07 · Bớt AA-06 |
| `DES-MOB-ASSET-ADJUST-PAGER` | Pager | prev/next · pageSize=**50** |
| `DES-MOB-ASSET-ADJUST-CONFIRM` | Modal AA-08 | Hủy / Bớt → DELETE soft · toast |
| chrome | TopBar | Back → `tai-san` · title LOOKUP |

### IA lock

```
(entry hub tai-san tile adjust / deep-link /tai-san/dieu-chinh · alias /asset/adjust)
  → guest → Empty + Đăng nhập → /trang-chu · no GET
  → signed-in → #sc-tai-san-dieu-chinh DES-MOB-ASSET-ADJUST AA-03..AA-08  ← this pack
  → search debounce → GET search page=1 pageSize=50
  → Sửa AA-07 → /tai-san/danh-sach?id={id} (reuse peer · cấm PUT)
  → Bớt AA-06 → open AA-08 · confirm → DELETE soft · toast · refresh
  → Hủy modal → close · giữ list
  → pager → GET page±1
  → Back → pop tai-san
  → tabs: none · không sheet CRUD / FAB / export (GAP-MOB-ACT-02)
```

**Cấm** invent FAB · export · Kind B FilterBar · PUT form · enqueue edit sibling · hard delete.

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Bớt hoặc sửa tài sản | Text | `LinmTopBar` title | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| guestGate | Đăng nhập để bớt hoặc sửa tài sản. | EmptyChrome | empty | — | ≥16 |
| guestLogin | Đăng nhập | PrimaryButton | CTA | — | ≥16 → `/trang-chu` |
| search AA-03 | Tìm mã / loại / tuyến… | SearchText | `LinmSearchField` debounce | `magnifyingglass` ↔ `Search` | label 13 / field ≥16 |
| list AA-04 | danh sách | List | `LazyVStack` / `LazyColumn` | — | — |
| row.code | Mã | Text | card title | — | ≥16 |
| row.type | Loại | Text | meta | — | 13 |
| row.route | Tuyến | Text | meta | — | 13 · `routeName` \|\| `route` |
| btnEdit AA-07 | Sửa | SecondaryButton | TextButton | — | 13–16 · → peer `?id=` |
| btnRemove AA-06 | Bớt | Danger TextButton | TextButton | — | 13–16 · open AA-08 |
| empty AA-05 | Không có tài sản đang hoạt động / Không tìm thấy… | EmptyChrome | empty | — | ≥16 |
| error AA-05 | Không tải được danh sách | Text | error + retry | — | ≥16 |
| btnRetry | Thử lại | Button | secondary/primary | — | 16 |
| loading | Đang tải… | Progress | chrome | — | — |
| pager | Trước / Sau | Pagination | prev/next | — | 13 · pageSize **50** |
| mdTitle AA-08 | Xác nhận bớt tài sản | ModalTitle | Dialog | — | 17 |
| mdBody | Bớt (soft-delete) tài sản {code}?… | ModalBody | Dialog | — | 13 |
| mdCancel | Hủy | SecondaryButton | Dialog | — | 16 · block while deleting |
| mdConfirm | Bớt | PrimaryButton (danger) | Dialog | — | 16 · DELETE `{id}` |
| toastOk | Đã bớt tài sản | Toast | `LinmToast` | — | 13–16 |
| toastFail | Không bớt được tài sản. Thử lại. | Toast | `LinmToast` | — | 13–16 · giữ row |

Toast → `LinmToast`. **Cấm** `UIAlert` / `AlertDialog` system / `window.alert` · **cấm** LinErpListFilterBar.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · CTA · back |
| Deep | `#086A9A` | secondary text |
| Danger | `#F03C30` | Bớt · mdConfirm |
| Surface iOS | `#F2F2F7` | nền |
| Surface Android | `#FFFBFE` / `#F2F2F7` | M3 surface OK |
| Card | `#FFFFFF` / `#FFFBFE` | list cards · dialog |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | meta 13 |

**Cấm** skin đỏ CCCD · watermark Gói / «gen realapp» · invent tab pill.

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| AA-03…AA-08 zones | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Search chrome | rounded 10 | M3 pill 28 — chrome OK |
| Card chrome | radius 14 | radius 20 — chrome OK |
| Top bar | HIG inline | TopAppBar M3 — **cùng** title + back |
| Confirm | sheet/dialog | M3 AlertDialog chrome OK — **cùng** copy + soft DELETE |
| pageSize | **50** | **50** |

## Prototype (REQUIRED)

| | |
|--|--|
| iOS | `ui/prototype/ios/index.html` · `#sc-tai-san-dieu-chinh` · modes: default / `#guest` / `#empty` / `#error` / `#confirm` |
| Android | `ui/prototype/android/index.html` · cùng zone ids · frame 412×915 |
| Annotate | `data-des-id` · `data-zone=AA-*` · **cấm** paste HTML vào compact |

## OUT / cấm

- invent API ngoài `GET|DELETE asset/road-assets`
- ERP.* · mfeStdUrl · demoItems SSOT · PUT/POST typed CRUD · hard delete
- Kind B FilterBar · export · FAB
- re-scan demo · e2e / start:std ở role design
- enqueue edit sibling (Sửa reuse `tai-san-danh-sach`)

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T16:05:00.000Z` |
| contentHash | sha256:tsdc-ch-20261119a |
| sources | control-hint · real-data · po-compact · AssetAdjustPage cite |
| versionGate | ok |
| taskId | `task_dfe05c96` |
| status | confirmed |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
