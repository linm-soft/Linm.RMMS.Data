# Design — cuc-ke-hoach-thong-tin (mobile list · Thông tin chung)

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin` |
| title | [Design] [Mobile] Thông tin chung (Kế hoạch) |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_60de8938`) |
| packKind | **`list`** (PO confirm · phone search PH-02) |
| changeScope | `new_page` (native) · web PlanInfoListPage live |
| formPattern | **N/A** (list RO) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmSearchField` · card list · Chip · Pagination · EmptyChrome · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · web peer `PlanInfoListPage` `/cuc/ke-hoach/thong-tin` cite only |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| html-to-native | `ui/html-to-native-map.md` |
| Grid Kind B / Report AC | **N/A** · **cấm** LinErpListFilterBar / export / FAB / DES-GRID CRUD |
| updatedAt | `2026-11-19T02:05:00.000Z` |
| taskId | `task_60de8938` |
| contentHash | sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-ke-hoach-thong-tin.md` |
| DA | `_data-analy/cuc-ke-hoach-thong-tin-control-hint.md` · `cuc-ke-hoach-thong-tin-real-data.md` · `cuc-ke-hoach-thong-tin-action-tree.md` · `cuc-ke-hoach-thong-tin-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `PlanInfoListPage.tsx` · `PLAN_INFO_LOOKUP_STATIC` · zones `PH-01..05` · `data-testid=cuc-ke-hoach-thong-tin` (cite · **không** crawl) |
| DEM | `specs/cuc-ke-hoach-thong-tin/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent `workType=` / ERP.* / gộp detail body / re-scan demo.

## 1. Pattern

| Surface | Full-screen stack list · **không** Modal/Sheet · in-screen tabs **none** |
| Action this slug | Auth gate · search submit · GET list cards · pager · row → detail sibling · empty/error+retry |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **chỉ** `GET maintenance/work-orders` (?search&page&pageSize=20) · Mobile.Bff proxy · DOMAIN Maintenance |
| Offline | error + retry · **cấm** ship hardcode list SSOT |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-PLAN-INFO-LIST` `#sc-cuc-ke-hoach-thong-tin` | Thông tin chung | PH-01..05 · `data-testid=cuc-ke-hoach-thong-tin` |
| `DES-MOB-PLAN-INFO-SEARCH` | Search PH-02 | draft + submit **Tìm** · reset page=1 |
| `DES-MOB-PLAN-INFO-CARD` | WO card | code · title · workType · status · route · due · progress |
| `DES-MOB-PLAN-INFO-PAGER` | Pager PH-05 | prev/next · pageSize=20 |
| chrome | TopBar | Back → `cuc-ke-hoach` · title LOOKUP `planInfo.title` |

### IA lock

```
(entry hub cuc-ke-hoach planInfo / deep-link /cuc/ke-hoach/thong-tin)
  → guest → login next=/cuc/ke-hoach/thong-tin
  → signed-in → #sc-cuc-ke-hoach-thong-tin DES-MOB-PLAN-INFO-LIST PH-01..05  ← this pack
  → search submit → GET search page=1
  → row tap → push cuc-ke-hoach-thong-tin-detail /{id} (pending_confirm)
  → pager → GET page±1
  → Back → pop cuc-ke-hoach
  → twin /hoat-dong/ke-hoach/thong-tin share page (pending_confirm)
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
```

**Cấm** invent FAB · export · Kind B filter bar · `workType=` query · invent tab.

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Thông tin chung | Text | `LinmTopBar` title | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| search | Tìm mã / tiêu đề / tuyến | SearchText | `LinmSearchField` + submit | `#i-search` | label 13 / field ≥16 |
| searchBtn | Tìm | Button | primary compact | — | 15–16 |
| items[].code | Mã | Text | card caption | — | 13 |
| items[].title | Tiêu đề | Text | card title | — | ≥16 |
| items[].workType | Loại việc | Chip | Chip | — | 13 |
| items[].status | Trạng thái | Chip | Chip | — | 13 |
| items[].routeName | Tuyến | Text | meta | — | 13 |
| items[].dueAt | Hạn | DateText | meta ICT | — | 13 |
| items[].progressPercent | Tiến độ | Text | meta `{n}%` | — | 13 · **no PATCH** |
| pager | Trang {page}/{total} | Pagination | prev/next | — | 13 |
| empty | Không có kế hoạch phù hợp. | EmptyChrome | empty + retry | — | ≥16 |
| errorMsg | Không tải được danh sách kế hoạch. | Text | error + retry | — | ≥16 |
| btnRetry | Thử lại | Button | secondary/primary | — | 16 |
| loading | Đang tải… | Progress | chrome | — | — |

### Status / workType VN (LOOKUP)

| API | VN chip |
|-----|---------|
| workType `repair` | Sửa chữa |
| workType `inspect` | Kiểm tra |
| workType `emergency` | Khẩn cấp |
| status `new` | Mới |
| status `in_progress` | Đang thực hiện |
| status `done` | Hoàn thành |
| status `cancelled` | Đã hủy |

Toast → `LinmToast`. **Cấm** `UIAlert` / `AlertDialog` / `window.alert` · **cấm** LinErpListFilterBar.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · search btn · back |
| Deep | `#086A9A` | chip info text |
| Success | `#3CB448` | status done |
| Warn | `#FCB43C` | status new wash |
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
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (list phone)

```
[PH-01] Back → cuc-ke-hoach · title «Thông tin chung» ≥16
[PH-02] SearchText placeholder «Tìm mã / tiêu đề / tuyến» ≥16 + nút Tìm
[PH-03] cards: code 13 · title ≥16 · workType/status chip 13 · route/due/progress 13
[PH-04] empty / error + Thử lại · loading «Đang tải…»
[PH-05] «Trang {page}/{total}» · prev/next · pageSize=20
[CTA]   row → detail sibling · **cấm** FAB / export / workType filter
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role design
- Invent Kind B LinErpListFilterBar · export · FAB · `workType=` query
- PATCH progress trên list · invent CRUD
- `UIAlert` / `AlertDialog` / `window.alert`
- Device label «iPhone»/«Android» như product title · Signal tap cycle
- Board prototype không prefix `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- Re-scan DemoRoot khi hash skip (**GAP-DES-DEMO-RESCAN-01**)

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| API | `GET maintenance/work-orders` · query passthrough · **không** migration list |
| FormMode↔API | N/A (RO) |
| Siblings | `cuc-ke-hoach-thong-tin-detail` · `hoat-dong-ke-hoach-thong-tin` = pending_confirm |
| reviewUrl | dual `ios/` · `android/` above |
| Dev later | `/agent-dev-ios` + `/agent-dev-android` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:05:00.000Z |
| contentHash | sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd |
| taskId | task_60de8938 |
