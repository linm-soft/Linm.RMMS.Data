# Design — cuc-phien (mobile list · Tuần kiểm)

| Field | Value |
|-------|-------|
| feature | `cuc-phien` |
| title | [Design] [Mobile] [Cục vận hành] -> Tuần kiểm |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_6d56c8c9`) |
| packKind | **`list`** |
| changeScope | `new_page` |
| stack | `native_dual` |
| formPattern | **N/A** (read-only list · no form) |
| grid_standard | **`mobile_list_readonly`** · Kind B full **N/A** · **cấm** LinErpListFilterBar / export / FAB / DES-GRID CRUD |
| kit_missing_confirm | **N/A** — reuse kit dual (`LinmTopBar` · `LinmList` / `LinmListRow` · `EmptyChrome` · `LinmSecondaryButton`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/prototype/ios/index.html#sc-cuc-phien` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/prototype/android/index.html#sc-cuc-phien` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web SSOT `CucInspectListPage.tsx` `data-testid=cuc-inspect` · URL `/cuc/phien` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| prior · po | `confirmed` · `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · hash skip `contentHash` sha256:5867d2ec… · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| updatedAt | `2026-11-18T15:50:44.000Z` |
| taskId | `task_6d56c8c9` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-phien.md` |
| DEM | `specs/cuc-phien/ui/prototype/{ios,android}/index.html` |
| MAP | `ui/html-to-native-map.md` |
| DA | `_data-analy/cuc-phien-control-hint.md` · `cuc-phien-real-data.md` · `cuc-phien-bff-endpoints.md` · `cuc-phien-action-tree.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / invent Kind B.  
**Hash skip:** inventory + controlHint + real-data §A+§B từ DA — **cấm** re-scan demo HTML / crawl CTX.

## 1. Pattern

| Surface | Push list `#sc-cuc-phien` · **không** Modal/Sheet · **không** segment · **không** FAB |
| Action this slug | GET `patrol/sessions` (patrolType=`Tuần kiểm`) · bind rows · empty/error/retry · query entry zone/from/to |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **chỉ** `GET patrol/sessions` · pageSize 500 · max 20 pages · **cấm** invent path |
| Filter | QueryParams **read-only** từ parent `cuc-van-hanh` · **cấm** `LinErpListFilterBar` |
| Row tap | **display only** · **cấm** invent detail route trên slug |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC-PHIEN` `#sc-cuc-phien` | Tuần kiểm | query strip · list rows · empty/error/retry |
| `DES-MOB-CUC-PHIEN-FILTER` | Khu · kỳ | read-only query (zone · from · to) · label **13** / value **≥16** |
| `DES-MOB-CUC-PHIEN-ROW` | Phiên | title `code\|\|route` ≥16 · meta `route · plannedDate` 13 |
| `DES-MOB-CUC-PHIEN-EMPTY` | Empty | LOOKUP `route.empty` |
| `DES-MOB-CUC-PHIEN-ERROR` | Error | LOOKUP `loadError` + `retry` |

### IA lock

```
(auth) … → cuc-van-hanh → tile «Tuần kiểm»
  → push #sc-cuc-phien DES-MOB-CUC-PHIEN  ← this pack
     query: zone · from · to (required)
  → Back = pop cuc-van-hanh
  → Appear (query đủ) = GET patrol/sessions
  → Missing query / 4xx/5xx / offline = error + Thử lại · không GET (missing) / re-GET (retry)
  → 0 items = empty copy
  → Tap row = no-op (display only)
```

**Cấm** invent tab / FAB / export / status chip / open-dot / sổ / findings trên slug · watermark Gói · device label · «Có mạng».

## 3. Field inventory (kit dual)

| Field | VN | Kit dual | SF ↔ Material | Notes |
|-------|----|----------|---------------|-------|
| navBack | (chevron) | `LinmTopBar` leading | `chevron.left` ↔ `ArrowBack` · `#i-chevron-left` | pop `cuc-van-hanh` |
| title | Tuần kiểm | `LinmTopBar` title | — | LOOKUP `dash.inspect` |
| filterZone | Khu · Từ · Đến | read-only strip | — | QueryParams · **cấm** editable filter bar |
| zoneOrgCode | (khu) | Text value ≥16 | — | URL `zone` → strip `khu:` |
| fromDate / toDate | (kỳ) | Text value ≥16 | — | URL `from` / `to` |
| list | danh sách phiên | `LinmList` | — | GET sessions |
| rowTitle | code \|\| route | `LinmListRow` title ≥16 | — | prefer `code` · fallback `route` |
| rowMeta | route · plannedDate | `LinmListRow` subtitle **13** | — | `route` + ` · ` + `plannedDate` |
| empty | Chưa có đoạn tuyến tuần kiểm trong khu này. | `EmptyChrome` ≥16 | — | LOOKUP `route.empty` |
| errorMsg | Không tải được số liệu. | Text ≥16 | — | LOOKUP `loadError` |
| btnRetry | Thử lại | `LinmSecondaryButton` 16 | — | LOOKUP `retry` · re-GET |
| loading | (busy) | Progress chrome | — | `aria-busy` |

### Demo sample rows (prototype only · **cấm** ship `demoItems` SSOT)

| code | route | plannedDate |
|------|-------|-------------|
| TK-2026-1101 | QL.1 Km 12+000–18+500 | 2026-11-10 |
| TK-2026-1102 | QL.1 Km 18+500–24+000 | 2026-11-11 |
| TK-2026-1103 | ĐT.179 Km 0+000–6+200 | 2026-11-12 |

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| primary | `#0C84C0` | nav / accent |
| deep | `#086A9A` | pressed |
| success | `#3CB448` | — (unused P1) |
| warn | `#FCB43C` | — (unused · **cấm** status chip) |
| surface iOS | `#F2F2F7` | page |
| surface Android | `#FFFBFE` | page |
| card | `#FFFFFF` | list group |

**Cấm** skin đỏ CCCD · M3 tím indicator.

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact iOS | `ui/prototype/ios/index.html` · board **`ios/index.html`** |
| Artifact Android | `ui/prototype/android/index.html` · board **`android/index.html`** |
| List zones | mobile_list_readonly · **không** A–D Kind B |
| Form zones | N/A |
| SSOT | control-hint + real-data §B · `po-design-grid-standard` **N/A Kind B** · `filter-bar-layout-hard` **N/A** (no filter bar) |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/prototype/ios/index.html#sc-cuc-phien` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/prototype/android/index.html#sc-cuc-phien` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (list — mobile_list_readonly)

```
[TopBar] Back → cuc-van-hanh · title «Tuần kiểm»
[Filter] read-only: Khu · Từ · Đến (query)
[List]   rows: title code||route · meta route · plannedDate
[Empty]  route.empty
[Error]  loadError + Thử lại
```

## 6. Device AC (from PO)

| Factor | P1 |
|--------|----|
| GPS / camera / map / biometric / push | N/A |
| offline | error + retry · **cấm** hardcode list |
| leave dirty | N/A |
| typography | label/meta **13** · title/field **≥16** |

## 7. Confirm

| Gate | Result |
|------|--------|
| design_confirm | **approve** (autoApprove=ON) |
| dual prototype | PASS |
| ux-analy §1–§9 | PASS |
| demo-parity Must | closed |
| Kind B invent | **none** |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T15:50:44.000Z |
| contentHash | sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d |
| taskId | `task_6d56c8c9` |
| hashSkip | yes · `GAP-DES-DEMO-RESCAN-01` |
