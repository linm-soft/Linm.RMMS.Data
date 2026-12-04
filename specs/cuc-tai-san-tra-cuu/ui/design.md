# Design — cuc-tai-san-tra-cuu (mobile list · Tra cứu tài sản)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu` |
| title | [Design] [Mobile] Tra cứu, thống kê tài sản |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_48f9f8f4`) |
| packKind | **`list`** (PO confirm · phone search PH-02) |
| changeScope | `new_page` (native) · web AssetSearchListPage live |
| formPattern | **N/A** (list RO) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmSearchField` · card list · Chip · Pagination · EmptyChrome · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · web peer `AssetSearchListPage` `/cuc/tai-san/tra-cuu` cite only |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| html-to-native | `ui/html-to-native-map.md` |
| Grid Kind B / Report AC | **N/A** · **cấm** LinErpListFilterBar / export / FAB / DES-GRID CRUD |
| updatedAt | `2026-11-19T04:45:00.000Z` |
| taskId | `task_48f9f8f4` |
| contentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-tai-san-tra-cuu.md` |
| DA | `_data-analy/cuc-tai-san-tra-cuu-control-hint.md` · `cuc-tai-san-tra-cuu-real-data.md` · `cuc-tai-san-tra-cuu-action-tree.md` · `cuc-tai-san-tra-cuu-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `AssetSearchListPage.tsx` · `ASSET_SEARCH_LOOKUP_STATIC` · zones `PH-01..05` · `data-testid=cuc-tai-san-tra-cuu` (cite · **không** crawl) |
| DEM | `specs/cuc-tai-san-tra-cuu/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent Kind B type/zone filter / ERP.* / gộp detail body / re-scan demo.

## 1. Pattern

| Surface | Full-screen stack list · **không** Modal/Sheet · in-screen tabs **none** |
| Action this slug | Auth gate · search submit · GET list cards · pager · row → detail sibling · empty/error+retry |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **chỉ** `GET asset/road-assets` (?search&page&pageSize=20) · Mobile.Bff `RoadAssetsMobileController` · DOMAIN Asset |
| Offline | error + retry · **cấm** ship hardcode list SSOT |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-ASSET-SEARCH-LIST` `#sc-cuc-tai-san-tra-cuu` | Tra cứu, thống kê tài sản | PH-01..05 · `data-testid=cuc-tai-san-tra-cuu` |
| `DES-MOB-ASSET-SEARCH-SEARCH` | Search PH-02 | draft + submit **Tìm** · reset page=1 |
| `DES-MOB-ASSET-SEARCH-CARD` | Asset card | code · name · type chip · route |
| `DES-MOB-ASSET-SEARCH-PAGER` | Pager PH-05 | prev/next · pageSize=20 |
| chrome | TopBar | Back → `cuc-tai-san` · title LOOKUP `assetSearch.title` |

### IA lock

```
(entry hub cuc-tai-san assetSearch / deep-link /cuc/tai-san/tra-cuu)
  → guest → login next=/cuc/tai-san/tra-cuu
  → signed-in → #sc-cuc-tai-san-tra-cuu DES-MOB-ASSET-SEARCH-LIST PH-01..05  ← this pack
  → search submit → GET search page=1
  → row tap → push cuc-tai-san-tra-cuu-detail /{id} (pending_confirm)
  → pager → GET page±1
  → Back → pop cuc-tai-san
  → twin /hoat-dong/tai-san/tra-cuu share page (pending_confirm)
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
```

**Cấm** invent FAB · export · Kind B filter bar · type/zone chip filter · invent tab.

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Tra cứu, thống kê tài sản | Text | `LinmTopBar` title | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| search | Tìm mã / loại / tuyến | SearchText | `LinmSearchField` + submit | `#i-search` | label 13 / field ≥16 |
| searchBtn | Tìm | Button | primary compact | — | 15–16 |
| items[].code | Mã | Text | card caption | — | 13 |
| items[].name | Tên | Text | card title | — | ≥16 · fallback code |
| items[].type | Loại | Chip | Chip | — | 13 · `assetTypeLabel` |
| items[].route | Tuyến | Text | meta | — | 13 · `shownRouteName` |
| pager | Trang {page}/{total} | Pagination | prev/next | — | 13 |
| empty | Không có tài sản phù hợp. | EmptyChrome | empty + retry | — | ≥16 |
| errorMsg | Không tải được danh sách tài sản. | Text | error + retry | — | ≥16 |
| btnRetry | Thử lại | Button | secondary/primary | — | 16 |
| loading | Đang tải… | Progress | chrome | — | — |

Toast → `LinmToast`. **Cấm** `UIAlert` / `AlertDialog` / `window.alert` · **cấm** LinErpListFilterBar.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · search btn · back |
| Deep | `#086A9A` | chip type text |
| Surface iOS | `#F2F2F7` | nền |
| Surface Android | `#FFFBFE` / `#F2F2F7` | M3 surface OK |
| Card | `#FFFFFF` / `#FFFBFE` | list cards |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | meta 13 |

**Cấm** skin đỏ CCCD · watermark Gói / «gen realapp» · invent tab pill.

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| PH-01..05 zones | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Search chrome | rounded 10 | M3 pill 28 — chrome OK |
| Card chrome | radius 14 | radius 20 — chrome OK |
| Top bar | HIG inline | TopAppBar M3 — **cùng** title + back |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| List zones | **PH-01** TopBar · **PH-02** phone search · **PH-03** cards · **PH-04** empty/error · **PH-05** pager |
| Form zones | N/A (list RO) |
| Grid standard | **N/A** (không Kind B) |
| SSOT | control-hint · real-data §A+§B · PO Screens |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (list phone)

```
[PH-01] Back → cuc-tai-san · title «Tra cứu, thống kê tài sản» ≥16
[PH-02] SearchText placeholder «Tìm mã / loại / tuyến» ≥16 + nút Tìm
[PH-03] cards: code 13 · name ≥16 · type chip 13 · route 13
[PH-04] empty / error + Thử lại · loading «Đang tải…»
[PH-05] «Trang {page}/{total}» · prev/next · pageSize=20
[CTA]   row → detail sibling · **cấm** FAB / export / Kind B filter
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role design
- Invent Kind B LinErpListFilterBar · export · FAB · type/zone filter chips P1
- Invent CRUD · bind GET `{id}` trên list
- `UIAlert` / `AlertDialog` / `window.alert`
- Device label «iPhone»/«Android» như product title · Signal tap cycle
- Board prototype không prefix `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- Re-scan DemoRoot khi hash skip (**GAP-DES-DEMO-RESCAN-01**)

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| API | `GET asset/road-assets` · query passthrough · **không** migration list |
| FormMode↔API | N/A (RO) |
| Siblings | `cuc-tai-san-tra-cuu-detail` · `hoat-dong-tai-san-tra-cuu` = pending_confirm |
| reviewUrl | dual `ios/` · `android/` above |
| Dev later | `/agent-dev-ios` + `/agent-dev-android` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:45:00.000Z |
| contentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| taskId | task_48f9f8f4 |
