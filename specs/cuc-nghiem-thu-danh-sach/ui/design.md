# Design — cuc-nghiem-thu-danh-sach (mobile list · Nghiệm thu)

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach` |
| title | [Design] [Mobile] Nghiệm thu |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_ea4e7af0`) |
| packKind | **`list`** (PO confirm · phone search PH-02) |
| changeScope | `new_page` (native) · web AcceptListPage live |
| formPattern | **N/A** (list RO) |
| grid_standard | **`mobile_list_readonly`** · Kind B full **N/A** · **cấm** LinErpListFilterBar / export / FAB / DES-GRID CRUD |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmSearchField` · card list · Chip · Pagination · EmptyChrome · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · web peer `AcceptListPage` `/cuc/nghiem-thu/danh-sach` cite only |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · hash skip `contentHash` sha256:5a79ecf10d966ec2… · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| updatedAt | `2026-11-19T03:50:00.000Z` |
| taskId | `task_ea4e7af0` |
| contentHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-nghiem-thu-danh-sach.md` |
| DA | `_data-analy/cuc-nghiem-thu-danh-sach-control-hint.md` · `cuc-nghiem-thu-danh-sach-real-data.md` · `cuc-nghiem-thu-danh-sach-action-tree.md` · `cuc-nghiem-thu-danh-sach-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `AcceptListPage.tsx` · `ACCEPT_LOOKUP_STATIC` · zones `PH-01..05` · `data-testid=cuc-nghiem-thu-danh-sach` (cite · **không** crawl) |
| DEM | `specs/cuc-nghiem-thu-danh-sach/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent Kind B status/result filter / ERP.* / gộp detail body / re-scan demo / typed CRUD / FAB Tạo.

## 1. Pattern

| Surface | Full-screen stack list · **không** Modal/Sheet · in-screen tabs **none** |
| Action this slug | Auth gate · search submit · GET list cards · pager · row → detail sibling · empty/error+retry |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **chỉ** `GET patrol/nghiem-thu` (?search&page&pageSize=20) · Mobile.Bff catch-all · DOMAIN Patrol · **cấm** invent path |
| Offline | error + retry · **cấm** ship hardcode list / fake NT-* SSOT |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-ACCEPT-LIST` `#sc-cuc-nghiem-thu-danh-sach` | Nghiệm thu | PH-01..05 · `data-testid=cuc-nghiem-thu-danh-sach` |
| `DES-MOB-ACCEPT-SEARCH` | Search PH-02 | draft + submit **Tìm** · reset page=1 |
| `DES-MOB-ACCEPT-CARD` | NT card | code · route · status/result Chip · KM |
| `DES-MOB-ACCEPT-PAGER` | Pager PH-05 | prev/next · pageSize=20 |
| chrome | TopBar | Back → `cuc-nghiem-thu` · title LOOKUP `accept.title` |

### IA lock

```
(entry hub cuc-nghiem-thu acceptList / deep-link /cuc/nghiem-thu/danh-sach)
  → guest → login next=/cuc/nghiem-thu/danh-sach
  → signed-in → #sc-cuc-nghiem-thu-danh-sach DES-MOB-ACCEPT-LIST PH-01..05  ← this pack
  → Appear = GET patrol/nghiem-thu?page=1&pageSize=20
  → search submit → GET search page=1
  → row tap → push cuc-nghiem-thu-danh-sach-detail /{id} (pending_confirm)
  → pager → GET page±1
  → 0 items = empty copy · fail/offline = error + toast + Thử lại · cấm fake NT-*
  → Back → pop cuc-nghiem-thu
  → twin /hoat-dong/nghiem-thu/danh-sach share page (pending_confirm)
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
```

**Cấm** invent FAB · export · Kind B filter bar · status/result cluster filter · invent tab.

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Nghiệm thu | Text | `LinmTopBar` title | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| search | Tìm mã / tuyến / kết quả | SearchText | `LinmSearchField` + submit | `#i-search` | label 13 / field ≥16 |
| searchBtn | Tìm | Button | primary compact | — | 15–16 |
| items[].code | Mã | Text | card caption | — | 13 |
| items[].route | Tuyến | Text | card title | — | ≥16 · `route` \|\| `code` \|\| `—` |
| items[].status | Trạng thái | Chip | Chip | — | 13 · ẩn nếu empty |
| items[].resultCode | Kết quả | Chip | Chip | — | 13 · ẩn nếu empty |
| items[].km | KM: … | Text | meta | — | 13 · chainage helper · ẩn nếu không có |
| pager | Trang {page}/{total} | Pagination | prev/next | — | 13 |
| empty | Không có hồ sơ nghiệm thu phù hợp. | EmptyChrome | empty + retry | — | ≥16 |
| errorMsg | Không tải được danh sách nghiệm thu. | Text | error + retry | — | ≥16 |
| btnRetry | Thử lại | Button | secondary/primary | — | 16 |
| loading | Đang tải… | Progress | chrome | — | — |

Toast → `LinmToast`. **Cấm** `UIAlert` / `AlertDialog` / `window.alert` · **cấm** LinErpListFilterBar.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · search btn · back |
| Deep | `#086A9A` | chip text |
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
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |
| Proto states | `?empty=1` · `?fail=1` · `?loading=1` · `#guest` |

### Wire (list phone)

```
[PH-01] Back → cuc-nghiem-thu · title «Nghiệm thu» ≥16
[PH-02] SearchText placeholder «Tìm mã / tuyến / kết quả» ≥16 + nút Tìm
[PH-03] cards: code 13 · route ≥16 · status/result chip 13 · KM 13
[PH-04] empty / error + Thử lại · loading «Đang tải…»
[PH-05] «Trang {page}/{total}» · prev/next · pageSize=20
[CTA]   row → detail sibling · **cấm** FAB / export / Kind B filter
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role design
- Invent Kind B LinErpListFilterBar · export · FAB · status/result filter chips P1
- Invent CRUD · bind GET `{id}` trên list · invent path / ERP.*
- `UIAlert` / `AlertDialog` / `window.alert`
- Device label «iPhone»/«Android» như product title · Signal tap cycle
- Board prototype không prefix `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- Re-scan DemoRoot khi hash skip (**GAP-DES-DEMO-RESCAN-01**)

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| API | `GET patrol/nghiem-thu` · query passthrough · **không** migration list · **SKIP** Step 4b |
| FormMode↔API | N/A (RO) |
| Siblings | `cuc-nghiem-thu-danh-sach-detail` · `hoat-dong-nghiem-thu-danh-sach` = pending_confirm |
| reviewUrl | dual `ios/` · `android/` above |
| Dev later | `/agent-dev-ios` + `/agent-dev-android` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:50:00.000Z |
| contentHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| taskId | task_ea4e7af0 |
| status | confirmed |
| versionGate | ok |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
