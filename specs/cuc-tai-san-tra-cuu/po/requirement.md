# PO — Requirement — cuc-tai-san-tra-cuu (mobile list)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu` |
| title | [Mobile] Tra cứu, thống kê tài sản |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`list`** (PO confirm · data-analy đề xuất) |
| formPattern | **N/A** (list RO · **cấm** typed CRUD) |
| stack | `native_dual` |
| thisAction | **List RO road-assets** `#sc-cuc-tai-san-tra-cuu` only · search + pager · row → detail sibling · **cấm** gộp detail body / twin hub |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_73023e22` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · **cấm** e2e / `yarn start:std` / `mfeStdUrl` ở PO |
| prior | data-analy **confirmed** · task `task_6da9e80b` · compact `handoff/data_analy-compact.md` · control-hint + real-data `contentHash` `sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0` · **hash skip** — **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-19T04:30:00.000Z` |
| taskId | `task_73023e22` |

**Cấm:** gộp sibling detail/twin (`GAP-MOB-ACT-01`) · invent path ≠ `asset/road-assets` · typed CRUD / Lưu/submit trên slug (`GAP-MOB-ACT-07`) · Kind B type/zone filter / export · bind GET `{id}` trên list · ship `demoItems` SSOT · ERP.* · `mfeStdUrl` · WebView HTML · system alert · watermark Gói · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`).

## 1. Goal

Màn **Tra cứu, thống kê tài sản** native dual (iOS SwiftUI + Android Compose): auth gate · search mã/loại/tuyến · GET list cards · pager pageSize=20 · empty/error + retry · row tap → detail sibling. Persona: Cục QLĐB · tra cứu hiện trường / văn phòng. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · clone controller · WebView bọc HTML · `mfeStdUrl`.

**1 action = 1 feature.** Slug `cuc-tai-san-tra-cuu` = list `#sc-cuc-tai-san-tra-cuu` zones `PH-01..05`. Search / pager / empty / retry / auth = **cùng slug** (`GAP-MOB-ACT-07`). Row → `cuc-tai-san-tra-cuu-detail` = sibling enqueue **pending_confirm** (`GAP-MOB-ACT-06`) — **không** gộp detail body vào pack này.

Entry: hub `cuc-tai-san` row «Tra cứu, thống kê tài sản» (`data-field=assetSearch`) → push list. Back → pop hub `cuc-tai-san`. Twin route `/hoat-dong/tai-san/tra-cuu` = sibling `hoat-dong-tai-san-tra-cuu` **pending_confirm** · **cấm** start trong pack này.

## 2. changeScope `new_page`

Native **chưa** ship màn `#sc-cuc-tai-san-tra-cuu`. Không bảng Current vs New (`edit_page`). SSOT visual = web `AssetSearchListPage.tsx` `data-testid=cuc-tai-san-tra-cuu` + Design dual proto (role sau) iOS 390×844 · Android 412×915 · **parity copy** LOOKUP `ASSET_SEARCH_LOOKUP_STATIC`. Field + API khớp CTX + data-analy — **cấm** invent Kind B filter / DES-GRID CRUD.

| ID | Current | New (BY-URL + AssetSearchListPage) | Surface |
|----|---------|-------------------------------------|---------|
| GAP-MOB-CTS-LIST-01 | slug specs draft | Native route `/cuc/tai-san/tra-cuu` · same list RO | screen |
| GAP-MOB-CTS-DATA-01 | — | GET `asset/road-assets` · search/page/pageSize=20 | BFF |
| GAP-MOB-CTS-CRUD-01 | — | **cấm** typed CRUD new_page (list RO only) | pack |
| GAP-MOB-CTS-FILTER-01 | phone search form only | **cấm** invent Kind B filter / export | toolbar |

**OUT:** invent path · ERP.* · `mfeStdUrl` · `demoItems` · detail body · POST/PUT/DELETE · twin implement.

## 3. DoD (đo được)

1. Dual native: iOS SwiftUI + Android Compose — **cùng** zone `#sc-cuc-tai-san-tra-cuu` `PH-01..05`: TopBar title · back · search form · list cards · empty/error/retry · pager. Frame proto iOS 390×844 · Android 412×915 · **parity copy VN**.
2. Guest → Navigate login `next=/cuc/tai-san/tra-cuu` · **không** GET list.
3. Appear signed-in → GET `asset/road-assets` page=1 pageSize=20 · bind cards từ DTO — **cấm** `demoItems` SSOT.
4. Search submit (PH-02): trim query · page=1 · GET `search` · **cấm** invent type/zone Kind B chips P1.
5. Card row: `code` · `name||code` · `assetTypeLabel(type)` chip · `shownRouteName(routeName, route)` — khớp real-data §B.
6. Row tap → push sibling `cuc-tai-san-tra-cuu-detail` / `{id}` — **không** bind GET `{id}` trên list · Dev stub toast nếu detail chưa ship · **cấm** start sibling task (`GAP-MOB-ACT-06`).
7. Empty (0 rows): LOOKUP `assetSearch.empty` + retry · Error/4xx/offline: LOOKUP `loadError` + retry · **cấm** fake 200 / fallback demo list.
8. Pager PH-05: «Trang {page}/{total}» prev/next · pageSize **20** · re-GET.
9. Back → pop `cuc-tai-san` · Leave dirty **N/A** (không form write).
10. Kit reuse: `LinmTopBar` · SearchText · `LinmList`/LazyColumn cards · EmptyChrome · Pagination · Button retry · Toast. **Cấm** raw alert / invent FAB.
11. App chỉ `{BffPrefix}` · token Keychain / Encrypted · **cấm** biết RMMS `:5101`.
12. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
13. QA (role sau): Maestro slug `cuc-tai-san-tra-cuu` only · live sim 6.9" + emulator · store PNG `qa/store/cuc-tai-san-tra-cuu` · **cấm** `yarn e2e-qa` web.
14. BE align: **không** endpoint mới — reuse `RoadAssetsMobileController` proxy `asset/road-assets`. Step 4b `/new-endpoint` **N/A**. **Cấm** invent list controller / ERP.*.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-tai-san-tra-cuu.md` | list · UI · API · GAP |
| CTX-02 | hub parent `cuc-tai-san` | entry `data-field=assetSearch` |
| DEM-01 | Design next · `specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html` `#sc-cuc-tai-san-tra-cuu` | iOS 390×844 |
| DEM-02 | Design next · `…/android/index.html` `#sc-cuc-tai-san-tra-cuu` | Android 412×915 |
| WEB | `AssetSearchListPage.tsx` · `data-testid=cuc-tai-san-tra-cuu` · PH-01..05 | SSOT zones + copy |
| LOOKUP | `ASSET_SEARCH_LOOKUP_STATIC` · `assetTypeLabel` · `shownRouteName` | labels |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/cuc-tai-san-tra-cuu-control-hint.md` | controlHint · hash skip |
| DA-02 | `specs/_data-analy/cuc-tai-san-tra-cuu-bff-endpoints.md` | BFF |
| DA-03 | `specs/_data-analy/cuc-tai-san-tra-cuu-action-tree.md` | 1 list + sibling enqueue |
| DA-04 | `specs/_data-analy/cuc-tai-san-tra-cuu-real-data.md` | §A+§B bind |
| COMPACT | `handoff/data_analy-compact.md` | prior · status done |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `RoadAssetsMobileController` | `mobile-bff/api/v1` |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `RoadAssetsController` | DOMAIN-MAP Asset — **cấm ERP.*** |

**Cấm** cite `mfeStdUrl` / re-scan demo HTML — inventory từ DA-* (hash skip).

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §B. UNCLEAR = **none**.

| Field | VN | controlHint | Required | Kit (iOS+Android cùng turn) | Notes |
|-------|----|-------------|----------|------------------------------|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | * | `LinmTopBar` title | LOOKUP `assetSearch.title` · PH-01 |
| navBack | (chrome) | BackButton | * | `LinmTopBar` / shell | → hub `cuc-tai-san` |
| search | Tìm mã / loại / tuyến | SearchText + submit | | phone search form | PH-02 · LOOKUP `searchPh`/`searchBtn` · **cấm** Kind B bar |
| list | danh sách tài sản | List | * | `LinmList` / LazyColumn | PH-03 · GET road-assets |
| row.code | Mã | Text | * | card primary | DTO `code` |
| row.name | Tên | Text | * | card title | `name` \|\| `code` |
| row.type | Loại | Chip | * | chip | `assetTypeLabel(type)` |
| row.route | Tuyến | Text | * | meta | `shownRouteName` · LOOKUP `field.route` |
| empty | Không có tài sản phù hợp. | EmptyChrome | | empty | PH-04 · LOOKUP `empty` + retry |
| errorMsg | Không tải được danh sách tài sản. | Text | | error | LOOKUP `loadError` + retry |
| btnRetry | Thử lại | Button | * | secondary | re-GET |
| loading | Đang tải… | Progress | | chrome | LOOKUP `loading` |
| pager | Trang {page}/{total} | Pagination | * | prev/next | PH-05 · pageSize **20** |

Toast / banner → `LinmToast`. **Cấm** AC invent FAB / export / row-menu CRUD.

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | Query / body | In slug? |
|---------------|--------|------|--------------|----------|
| List | GET | `asset/road-assets` | `search` · `page` · `pageSize=20` | yes |
| Search submit | GET | same | trim `search` · page=1 | yes |
| Pager | GET | same | page±1 · size 20 | yes |
| Retry | GET | same | last query | yes |
| Auth | — | login next | guest → login | chrome |
| Row detail | — | sibling route | `{id}` | **out** · pending_confirm |
| Detail GET `{id}` | GET | — | — | **cấm** trên list |

**write field = —** toàn bộ (read-only). Step 4b **N/A** · **cấm** invent POST/PUT/DELETE / summary-by-type UI P1.

## 7. Open questions — PO chốt (autoApprove=ON)

| ID | Question | Decision (PO) |
|----|----------|----------------|
| GAP-MOB-CTS-LIST-01 | Native list parity web? | **Must:** dual `#sc-cuc-tai-san-tra-cuu` PH-01..05 · route `/cuc/tai-san/tra-cuu` |
| GAP-MOB-CTS-DATA-01 | Data source? | **Must:** GET BFF `asset/road-assets` · pageSize 20 · **cấm** demoItems |
| GAP-MOB-CTS-CRUD-01 | CRUD on list? | **Cấm** typed CRUD / Lưu trên slug |
| GAP-MOB-CTS-FILTER-01 | Kind B type/zone? | **Cấm** invent P1 — phone search only |
| GAP-MOB-ACT-01 | Gộp detail/twin? | **Cấm** — 1 slug owner list |
| GAP-MOB-ACT-06 | Auto-start sibling? | **Cấm** — detail + twin = `pending_confirm` |
| GAP-MOB-ACT-07 | Enqueue search/pager? | **Cấm** — chrome cùng slug |
| GAP-PO-DEMO-RESCAN-01 | Re-scan demo? | **Cấm** — hash skip · reuse DA-* |
| UNCLEAR | — | **none** on live `asset/road-assets` |

## 8. Screens (REQUIRED)

| Surface | Demo / zone | Pattern | FormMode | Actions this feature | `devSlash` |
|---------|-------------|---------|----------|----------------------|------------|
| Tra cứu, thống kê tài sản | `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · `data-testid=cuc-tai-san-tra-cuu` | **List RO** | none | auth · GET list · search · pager · empty/error/retry · row→detail sibling | `/agent-dev-ios` + `/agent-dev-android` |

Reuse: hub `cuc-tai-san` entry · login chrome. **Không** enqueue twin/detail trong pack này.

### Action-tree (1 action = 1 feature)

```
cuc-tai-san
└── cuc-tai-san-tra-cuu              ← owner · this pack (list RO)
    ├── (auth / search / pager / empty / retry)  ← cùng slug · cấm enqueue
    ├── cuc-tai-san-tra-cuu-detail   ← row tap · pending_confirm
    └── hoat-dong-tai-san-tra-cuu    ← twin · pending_confirm
```

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | error + retry · **cấm** fake list / demoItems |
| AC-D-02 | GPS | N/A list · GPS trên detail sibling |
| AC-D-03 | Leave dirty | N/A (không form write) · back OK |
| AC-D-04 | Native alert | **Cấm** · chỉ Toast / EmptyChrome |
| AC-D-05 | Keyboard | Search dismiss on submit / scroll |
| AC-D-06 | Safe area | TopBar + search + list + pager |
| AC-D-07 | Biometric | N/A |
| AC-D-08 | Signal | **Cấm** «Có mạng» chrome |
| AC-D-09 | Token | Bearer Keychain / Encrypted · `{BffPrefix}` only · guest → login |
| AC-D-10 | Tab | `tabs: none` · 1 surface list · **cấm** segment |
| AC-D-11 | Camera | N/A |
| AC-D-12 | Push | N/A |
| AC-F-01 | Appear signed-in | GET page=1 size=20 · bind cards |
| AC-F-02 | Guest | Navigate login `next=/cuc/tai-san/tra-cuu` · **không** GET |
| AC-F-03 | Search | trim · page=1 · GET `search` · **cấm** Kind B invent |
| AC-F-04 | Empty | empty copy + retry |
| AC-F-05 | Error | loadError + retry · **cấm** demoItems fallback |
| AC-F-06 | Pager | prev/next · pageSize 20 · re-GET |
| AC-F-07 | Row tap | push detail sibling / stub toast · **cấm** GET `{id}` trên list |
| AC-F-08 | Back | pop hub `cuc-tai-san` |

## 10. Handoff Design / SA / TL

| Role | Slash | Need from PO |
|------|-------|--------------|
| Design | `/agent-design-mobile` | zones PH-01..05 · dual proto · controlHint §5 · **cấm** FAB/CRUD/export/Kind B |
| SA | `/agent-sa-mobile` | path `asset/road-assets` · query passthrough · **không** migration · Step 4b N/A |
| Team-lead | `/agent-team-lead-mobile` | T-* DEFER · dual Dev · BFF reuse |
| Dev | `/agent-dev-ios` + `/agent-dev-android` | wire BFF · pageSize 20 · **cấm** mock SSOT |
| QA | `/agent-qa-mobile` | Maestro slug only · e2eQa queued |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:30:00.000Z |
| priorContentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| versionGate | ok |
| taskId | `task_73023e22` |
| status | confirmed |
| autoApprove | ON |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
