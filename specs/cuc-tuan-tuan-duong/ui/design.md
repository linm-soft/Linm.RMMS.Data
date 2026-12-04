# Design — cuc-tuan-tuan-duong (mobile list · Tuần đường)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong` |
| title | [Design] [Mobile] [Cục tuần] -> Tuần đường |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_e5d7a856`) |
| packKind | **`list`** |
| changeScope | `new_page` |
| stack | `native_dual` |
| formPattern | **N/A** (read-only list · search + pager · no form write) |
| grid_standard | **`mobile_list_readonly`** · Kind B full **N/A** · **cấm** LinErpListFilterBar / export / FAB / DES-GRID CRUD |
| kit_missing_confirm | **N/A** — reuse kit dual (`LinmTopBar` · `LinmSearchField` · `LinmList` / `LinmListRow` · Chip · `EmptyChrome` · `LinmSecondaryButton`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web SSOT `PatrolRoadListPage.tsx` · URL `/cuc/tuan/tuan-duong` · twin `/hoat-dong/tuan/tuan-duong` reuse |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · hash skip `contentHash` control-hint-20261118 / real-data-20261118 · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| updatedAt | `2026-11-19T00:00:00.000Z` |
| taskId | `task_e5d7a856` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-tuan-tuan-duong.md` |
| DEM | `specs/cuc-tuan-tuan-duong/ui/prototype/{ios,android}/index.html` |
| MAP | `ui/html-to-native-map.md` |
| DA | `_data-analy/cuc-tuan-tuan-duong-control-hint.md` · `cuc-tuan-tuan-duong-real-data.md` · `cuc-tuan-tuan-duong-bff-endpoints.md` · `cuc-tuan-tuan-duong-action-tree.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / invent Kind B / invent `api/v1/cuc-tuan-tuan-duong` / typed CRUD / export CTA.  
**Hash skip:** inventory + controlHint + real-data §A+§B từ DA — **cấm** re-scan demo HTML / crawl CTX (`GAP-DES-DEMO-RESCAN-01`).

## 1. Pattern

| Surface | Push list `#sc-cuc-tuan-tuan-duong` · **không** Modal/Sheet embed detail · **không** segment · **không** FAB |
| Action this slug | GET `patrol/sessions?patrolType=Tuần đường` · search · pager · empty/error/retry · row tap → sibling detail nav-only |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **chỉ** `GET patrol/sessions` · pageSize **20** · prefix `mobile-bff/api/v1` · **cấm** invent path |
| Filter | 1 search row PH-02 · **cấm** multi-chip filter · **cấm** export |
| Row tap | navigate `cuc-tuan-tuan-duong-detail` · **không** CRUD / embed sheet trên list |
| Twin | `hoat-dong-tuan-tuan-duong` = **shared_action** same surface · **cấm** fork |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi | PH |
|------------|--------|---------------|-----|
| `DES-MOB-CTTD` `#sc-cuc-tuan-tuan-duong` | Tuần đường | TopBar · search · list · pager · empty/error | PH-01 |
| `DES-MOB-CTTD-SEARCH` | Tìm | SearchField + **Tìm** · submit → `search` · page=1 | PH-02 |
| `DES-MOB-CTTD-ROW` | Phiên tuần đường | code · route · status Chip · date · user · KM · tap → detail | PH-03 |
| `DES-MOB-CTTD-EMPTY` | Empty | copy empty · Thử lại | PH-04 |
| `DES-MOB-CTTD-ERROR` | Error | copy error + toast · Thử lại | PH-04 |
| `DES-MOB-CTTD-PAGER` | Pager | Trước · Trang {page}/{total} · Sau · size 20 | PH-05 |

### IA lock

```
(auth) … → cuc-tuan → tile «Tuần đường»
  → push #sc-cuc-tuan-tuan-duong DES-MOB-CTTD  ← this pack
     twin entry: hoat-dong-tuan → same surface (shared_action)
  → Appear = GET patrol/sessions?patrolType=Tuần đường&page=1&pageSize=20
  → Search submit = search query · page=1 · GET
  → Pager = page±1 · GET
  → 0 items = empty copy
  → fail/offline = error + toast + Thử lại · cấm fake 200 / mock rows
  → Tap row = nav cuc-tuan-tuan-duong-detail (sibling · không implement trong pack)
  → Back = pop cuc-tuan / hoat-dong-tuan
```

**Cấm** invent tab / FAB / export / filter sheet / CRUD CTA · watermark Gói · device label · «Có mạng».

## 3. Field inventory (kit dual · cite control-hint CTTD-*)

| Field | VN | Kit dual | SF ↔ Material | Notes |
|-------|----|----------|---------------|-------|
| navBack | (hub) | `LinmTopBar` leading | `chevron.left` ↔ `ArrowBack` | pop `cuc-tuan` / twin hub |
| title | Tuần đường | `LinmTopBar` title | — | fixed · ≥16/17 |
| searchInput | Tìm mã / tuyến / người tuần | `LinmSearchField` 16 | `magnifyingglass` ↔ `Search` | PH-02 |
| searchBtn | Tìm | TextButton / Button | — | submit → page=1 |
| listHost | Danh sách | `LinmList` | — | GET sessions |
| rowCode | (mã) | Text **13** | — | `code` |
| rowRoute | (tuyến) | Text **≥16** | — | `routeName` / `route` |
| rowStatus | (status) | Chip **13** | — | `status` |
| rowDate | Ngày tuần | Text **13** | — | `plannedDate` / `startedAt` ICT |
| rowUser | Người tuần | Text **13** | — | displayName / userName / assigneeCode |
| rowKm | KM | Text **13** | — | `fromKm`–`toKm` |
| emptyState | Không có phiên tuần đường phù hợp. | `EmptyChrome` ≥16 | — | PH-04 |
| errorState | Không tải được danh sách tuần đường. | Text ≥16 | — | + toast |
| retryBtn | Thử lại | `LinmSecondaryButton` 16 | — | re-GET |
| pagerPrev / Next | Trước / Sau | IconButton | chevron ↔ NavigateBefore/Next | PH-05 |
| pagerLabel | Trang {page}/{total} | Text **13** | — | |
| loading | Đang tải… | Progress | — | `aria-busy` |

### Demo sample rows (prototype only · **cấm** ship `demoItems` SSOT)

| code | route | status | date | user | km |
|------|-------|--------|------|------|-----|
| TD-2026-1101 | QL.1 | Đang tuần | 2026-11-10 | Nguyễn A | 12+000–18+500 |
| TD-2026-1102 | QL.14 | Hoàn thành | 2026-11-11 | Trần B | 0+000–8+200 |
| TD-2026-1103 | ĐT.179 | Chưa bắt đầu | 2026-11-12 | Lê C | 2+000–6+000 |

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| primary | `#0C84C0` | nav / search btn / accent |
| deep | `#086A9A` | pressed / chip text |
| info wash | `#E8F4FB` | status chip bg |
| surface iOS | `#F2F2F7` | page |
| surface Android | `#FFFBFE` | page |
| card | `#FFFFFF` | list cards |
| muted | `#8E8E93` | meta 13 |

**Cấm** skin đỏ CCCD · M3 tím indicator.

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact iOS | `ui/prototype/ios/index.html` · board **`ios/index.html`** |
| Artifact Android | `ui/prototype/android/index.html` · board **`android/index.html`** |
| List zones | mobile_list_readonly · PH-01..05 · **không** A–D Kind B |
| Form zones | N/A |
| SSOT | control-hint + real-data §B · filter-bar = 1 search row · export **none** |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |
| States | `?empty=1` · `?fail=1` · `?loading=1` · hash `#empty` / `#error` / `#loading` |

### Wire (list — mobile_list_readonly)

```
[TopBar] Back → cuc-tuan · title «Tuần đường»
[Search]  placeholder «Tìm mã / tuyến / người tuần» · btn «Tìm»
[List]    cards: code · route · status chip · Ngày tuần · Người tuần · KM
[Pager]   Trước · Trang {page}/{total} · Sau
[Empty]   Không có phiên tuần đường phù hợp. + Thử lại
[Error]   Không tải được danh sách tuần đường. + Thử lại
```

## 6. Device AC (from PO · AC-01..10)

| Factor | P1 |
|--------|----|
| GPS / camera / map / biometric / push | N/A |
| offline | error + toast + retry · **cấm** hardcode list |
| leave dirty | N/A |
| typography | label/meta **13** · title/field **≥16** |
| twin | same surface · same GET · **cấm** fork |
| detail | nav-only sibling · **không** embed |

## 7. Confirm

| Gate | Result |
|------|--------|
| design_confirm | **approve** (autoApprove=ON) |
| dual prototype | PASS |
| ux-analy §1–§9 | PASS |
| html-to-native-map | PASS |
| Kind B invent / export | **none** |
| hash skip | yes · `GAP-DES-DEMO-RESCAN-01` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T00:00:00.000Z |
| contentHash | sha256:cuc-tuan-tuan-duong-design-20261119 |
| taskId | `task_e5d7a856` |
| hashSkip | yes · control-hint-20261118 · `GAP-DES-DEMO-RESCAN-01` |
