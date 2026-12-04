# Design — tai-san-danh-sach (mobile list · Danh sách tài sản)

| Field | Value |
|-------|-------|
| feature | `tai-san-danh-sach` |
| title | [Design] [Mobile] Danh sách tài sản |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_61479428`) |
| packKind | **`list`** (PO confirm · phone search AL-03 debounce) |
| changeScope | `new_page` (native) · web `AssetListPage` live · list+detail RO same-slug |
| formPattern | **N/A** (list+detail RO · Leave dirty N/A) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmSearchField` · card list · Chip · Pagination · EmptyChrome · ReadonlyField · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · web peer `AssetListPage` `/tai-san/danh-sach` cite only |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| Grid Kind B / Report AC | **N/A** · **cấm** LinErpListFilterBar / export / FAB / DES-GRID CRUD / type·zone chips UI |
| updatedAt | `2026-11-19T14:00:00.000Z` |
| taskId | `task_61479428` |
| contentHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/tai-san-danh-sach.md` |
| DA | `_data-analy/tai-san-danh-sach-control-hint.md` · `tai-san-danh-sach-real-data.md` · `tai-san-danh-sach-action-tree.md` · `tai-san-danh-sach-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `AssetListPage.tsx` · `ASSET_LIST_LOOKUP_STATIC` · zones `AL-03`…`AL-13` · route `/tai-san/danh-sach` (cite · **không** crawl) |
| DEM | `specs/tai-san-danh-sach/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent Kind B filter / export / FAB / PUT / ERP.* / re-scan demo / `demoItems` SSOT.

## 1. Pattern

| Surface | Full-screen stack list · detail **same-slug** `?id=` · **không** Modal/Sheet · tabs **none** |
| Action this slug | Auth gate · search debounce 320ms · GET list cards · pager 50 · row → `?id=` detail RO · pin → `ban-do?focus=` · empty/error+retry |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **chỉ** `GET asset/road-assets` (?search&page&pageSize=50&type&zoneOrgCode) · `GET asset/road-assets/{id}` · Mobile.Bff `RoadAssetsMobileController` · DOMAIN Asset |
| Offline | error + retry · **cấm** ship hardcode list SSOT |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-ASSET-LIST` `#sc-tai-san-danh-sach` | Danh sách tài sản | AL-03…AL-13 · `data-testid=tai-san-danh-sach` |
| `DES-MOB-ASSET-LIST-SEARCH` | Search AL-03 | debounce 320ms · reset page=1 · **không** nút Tìm riêng |
| `DES-MOB-ASSET-LIST-CARD` | Asset row AL-06 | name/type/code·route·km · tap → `?id=` |
| `DES-MOB-ASSET-LIST-PAGER` | Pager | prev/next · pageSize=**50** |
| `DES-MOB-ASSET-DETAIL` | Chi tiết RO AL-11 | ReadonlyField · back clear `id` |
| `DES-MOB-ASSET-PIN` | Xem trên bản đồ AL-12 | → `/ban-do?focus=` · disable !coords |
| chrome | TopBar | list Back → `tai-san` · detail Back → clear `?id=` · title LOOKUP / `detail.title` |

### IA lock

```
(entry hub tai-san tileList / deep-link /tai-san/danh-sach · optional ?type= ?zone=)
  → guest → Empty + Đăng nhập → /trang-chu · no GET
  → signed-in → #sc-tai-san-danh-sach DES-MOB-ASSET-LIST AL-03..AL-13  ← this pack
  → search debounce → GET search page=1 pageSize=50
  → row tap → same-slug ?id= · GET /{id} · DES-MOB-ASSET-DETAIL
  → pin map → /ban-do?focus={id} (reuse · cấm map engine trên slug)
  → detail back → clear id · list
  → pager → GET page±1
  → Back (list) → pop tai-san
  → tabs: none · không sheet CRUD / FAB / export (GAP-MOB-ACT-02)
```

**Cấm** invent FAB · export · Kind B FilterBar · type/zone chip UI · PUT · enqueue detail sibling.

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Danh sách tài sản | Text | `LinmTopBar` title | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| guestGate | Đăng nhập để xem danh sách tài sản. | EmptyChrome | empty | — | ≥16 |
| guestLogin | Đăng nhập | PrimaryButton | CTA | — | ≥16 → `/trang-chu` |
| search AL-03 | Tìm mã / loại / tuyến… | SearchText | `LinmSearchField` debounce | `magnifyingglass` ↔ `Search` | label 13 / field ≥16 |
| list AL-04 | danh sách | List | `LazyVStack` / `LazyColumn` | — | — |
| row.name | Tên (fallback mã) | Text | card title | — | ≥16 |
| row.type | Loại | Chip | Chip | — | 13 · `assetTypeLabel` |
| row.meta | Mã · Tuyến · KM | Text | meta | — | 13 |
| empty AL-05 | Không có tài sản / Không tìm thấy… | EmptyChrome | empty | — | ≥16 |
| error AL-05 | Không tải được danh sách | Text | error + retry | — | ≥16 |
| btnRetry | Thử lại | Button | secondary/primary | — | 16 |
| loading | Đang tải… | Progress | chrome | — | — |
| pager | Trước / Sau | Pagination | prev/next | — | 13 · pageSize **50** |
| detail.* AL-11 | name/type/code/status/updated/km/gps/route | ReadonlyField | form RO | — | ≥16 |
| pinMap AL-12 | Xem trên bản đồ | PrimaryButton | CTA | `map` ↔ `Map` | ≥16 · disable !coords |
| detail empty AL-13 | Không tìm thấy / load error | EmptyChrome | empty + retry | — | ≥16 |

Toast → `LinmToast`. **Cấm** `UIAlert` / `AlertDialog` / `window.alert` · **cấm** LinErpListFilterBar.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · CTA pin · back |
| Deep | `#086A9A` | chip type text |
| Surface iOS | `#F2F2F7` | nền |
| Surface Android | `#FFFBFE` / `#F2F2F7` | M3 surface OK |
| Card | `#FFFFFF` / `#FFFBFE` | list cards · detail panel |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | meta 13 |

**Cấm** skin đỏ CCCD · watermark Gói / «gen realapp» · invent tab pill.

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| AL-03…AL-13 zones | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Search chrome | rounded 10 | M3 pill 28 — chrome OK |
| Card chrome | radius 14 | radius 20 — chrome OK |
| Top bar | HIG inline | TopAppBar M3 — **cùng** title + back |
| Detail same-slug | `?id=` clear on back | same |
| pageSize | **50** | **50** |

## Prototype (REQUIRED)

| | |
|--|--|
| iOS | `ui/prototype/ios/index.html` · `#sc-tai-san-danh-sach` · modes: default / `#guest` / `#empty` / `#error` / `#detail` |
| Android | `ui/prototype/android/index.html` · cùng zone ids · frame 412×915 |
| Annotate | `data-des-id` · `data-zone=AL-*` · `data-field=detail.*` · **cấm** paste HTML vào compact |

## OUT / cấm

- invent API ngoài `GET asset/road-assets` (+ `/{id}`)
- ERP.* · mfeStdUrl · demoItems SSOT · PUT/POST/DELETE
- Kind B FilterBar · type/zone chips UI · export · FAB
- re-scan demo · e2e / start:std ở role design
- enqueue detail sibling (same-slug) · map engine trên slug

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T14:00:00.000Z |
| contentHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| versionGate | ok |
| taskId | `task_61479428` |
| status | confirmed |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
