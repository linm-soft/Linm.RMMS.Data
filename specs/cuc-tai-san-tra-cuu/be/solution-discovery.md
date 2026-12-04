# SA — Solution — cuc-tai-san-tra-cuu (mobile list · Tra cứu tài sản)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu` |
| title | [Mobile] Tra cứu, thống kê tài sản |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_c21ab350`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list RO** `#sc-cuc-tai-san-tra-cuu` · phone search · cards · pager · **cấm** Kind B filter / Grid / Report / typed CRUD |
| formPattern | N/A (list RO · FormMode none) |
| domain | **Asset** · `RoadAssetsController` · **cấm** invent `api/v1/cuc-tai-san-tra-cuu` / ERP.* |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController` |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-tai-san-tra-cuu` · `handoff/design-compact.md` · `task_48f9f8f4` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_73023e22` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tai-san-tra-cuu-*.md` · contentHash `sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / build ở SA |
| versionGate | `ok` |
| taskId | `task_c21ab350` |
| confirmedBy | agent autoApprove · `task_c21ab350` |
| updatedAt | `2026-11-19T05:10:00.000Z` |
| thisAction | **List RO** `#sc-cuc-tai-san-tra-cuu` · PH-01..05 · GET `asset/road-assets` (?search&page&pageSize=20) · cards code/name/type/route · empty/error/retry · pager · **cấm** Kind B / export / FAB / GET `{id}` on list |

**Cấm:** invent path · typed CRUD · GET `{id}` / summary-by-type / init-data trên list · Kind B type/zone filter · export · ERP.* · `mfeStdUrl` / `yarn start:std` · app `:5101` trực tiếp · DbContext trên BFF · `demoItems` SSOT · Step 4b / migration / e2e / build ở SA · Write MFE/native.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync (list = error+retry · **cấm** fake 200 / hardcode list).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Asset `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` |
| API downstream | `GET api/v1/asset/road-assets` · query `search` · `page` · `pageSize` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `RoadAssetsMobileController` → `ApiBase` forward `asset/road-assets/**` |
| App | iOS/Android · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix · `GET asset/road-assets` |
| Persist BE | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | GET `{id}` · init-data · summary-by-type · POST/PUT/DELETE · Kind B filters · map pin |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-tai-san-tra-cuu` **owns** `/cuc/tai-san/tra-cuu` · list RO · 1 màn `#sc-cuc-tai-san-tra-cuu` |
| Peer web | `AssetSearchListPage` · same resource · mobile = `mobile-bff` |
| App prefix | `mobile-bff/api/v1` |
| App paths P1 | `GET asset/road-assets?search&page&pageSize=20` |
| Step 4b | **N/A** — Signed live · không BE align delta · **cấm** `/new-endpoint` |
| Rationale | Live Asset list đủ bind search + cards + pager · **cấm** invent list API |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `RoadAssetsMobileController` | **cấm** clone `CucTaiSanTraCuuController` local |
| BE HTTP | `RoadAssetsController` GET list | live path per bff table |
| Response DTO | road-asset list item · `code` · `name` · `type` · `routeName`/`route` | reuse · **cấm** fork mobile DTO |
| Labels | LOOKUP `assetSearch.*` · `assetTypeLabel` · `shownRouteName` | **cấm** invent per-type API |
| HTTP app | repository / use-case via BFF | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers · guest → login |
| Demo fallback | **không** re-scan demo · fail → error+retry · **cấm** `demoItems` |
| Kit chrome | TopBar · Search · List cards · Chip · EmptyChrome · Pagination · Back | Design dual PH-01..05 |

---

## BFF / API contract (cite data_analy · hash skip)

| Action / zone | App path | BFF | Downstream | P1 |
|---------------|----------|-----|------------|-----|
| Asset list | `GET asset/road-assets` | `RoadAssetsMobileController` | `RoadAssetsController` GET | **PASS** |
| Search submit | same | same | same · `search` + page=1 | **PASS** · PH-02 |
| Pager | same | same | same · `page` / `pageSize=20` | **PASS** · PH-05 |
| Retry | same | same | same | **PASS** · PH-04 |
| Auth gate | — | — | local `hasAccessToken` | **không** API |
| Nav back | — | — | local → hub `cuc-tai-san` | **không** API |
| Row → detail | — | — | nav sibling | GET `{id}` trên **detail** slug |
| GET `{id}` / summary / CRUD | — | — | live domain | **OUT** list P1 |

### Query params (P1 UI)

| Param | Value |
|-------|-------|
| `search` | trim draft · optional |
| `page` | 1..N |
| `pageSize` | **20** (web `PAGE_SIZE`) |

**Cấm bind P1 UI:** `type` · `zoneOrgCode` · `route` · km/date/orgUnit chips (BE optional — **không** phone Kind B).

### DTO bind

| Wire | UI |
|------|-----|
| `code` | card Mã |
| `name` \|\| `code` | card Tên |
| `type` + `assetTypeLabel` | Chip Loại |
| `routeName` / `route` via `shownRouteName` | Tuyến |
| `page` / `total` (pager meta) | `Trang {page}/{total}` |
| 0 items | EmptyChrome LOOKUP `empty` |
| network/4xx | error LOOKUP `loadError` + retry |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| Asset road-assets read | GET list | **reuse** |
| Asset write / detail GET by id | sibling / other | **không** gọi turn này |

**Cấm** thêm `[RequirePermission]` mới trên Mobile.Bff · **cấm** invent permission slug.

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **tz_na** | GET list — **không** form date | no date field P1 |
| XCO | **xco_na** | company filter BE | **cấm** client bypass |
| SHARE | **n/a** | **không** bảng RMMS mới | read-only list |
| Offline | **error + retry** | GET fail → PH-04 | **cấm** fake 200 · **cấm** hardcode list · **cấm** native alert |
| GPS | **n/a** | — | map/detail sibling |
| Camera | **n/a** | — | — |
| Push | **n/a** | — | — |
| Store | **n/a delta** | no new privacy claim | **cấm** localhost / LAN IP in solution |
| Step 4b | **N/A** | không endpoint mới | reuse Signed `asset/road-assets` |
| Migration | **none** | — | **cấm** Schema_* |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T05:10:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory (BE) | **none** |
| Child tables this pack (BE) | **n/a** — read existing Asset road-assets |
| Client store | search draft · page = local UI · **không** persist list BE |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET asset/road-assets` | BE + Mobile.Bff | **Giữ** · bind list + search + pager |
| Optional BE filters type/zone/… | domain optional | **Cấm** Kind B UI P1 |
| `GET …/{id}` · summary · CRUD | domain | **Cấm** trên list slug |
| Native `#sc-cuc-tai-san-tra-cuu` | Design dual prototype | **DELTA** dual list PH-01..05 |
| Web `AssetSearchListPage` | peer SSOT | same query · mobile via BFF |
| Siblings detail / hoạt động | pending_confirm | **không** implement turn này |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-cuc-tai-san-tra-cuu` list RO | title · search · cards · pager · empty/error/retry · back | GET `asset/road-assets` + LOOKUP | **không** form entity |

### Field map (ui → dto → store)

| uiField | Zone | dtoField | Wire | Notes |
|---------|------|----------|------|-------|
| pageTitle | PH-01 | — | LOOKUP `assetSearch.title` | TopBar ≥16 |
| navBack | PH-01 | — | local → `cuc-tai-san` | BackButton |
| search | PH-02 | query `search` | GET | SearchText · submit page=1 |
| searchBtn | PH-02 | — | local submit | Button Tìm |
| items[].code | PH-03 | `code` | GET | Text |
| items[].name | PH-03 | `name`\|\|`code` | GET | Text |
| items[].type | PH-03 | `type` | GET + `assetTypeLabel` | Chip |
| items[].route | PH-03 | `routeName`/`route` | GET + `shownRouteName` | Text |
| empty/error/retry | PH-04 | — | empty / fail / re-GET | EmptyChrome · Text · Button |
| pager | PH-05 | page/total | GET `page`/`pageSize=20` | Pagination |

**Cấm** invent DTO aggregate / list path · **cấm** bind GET `{id}` trên row list (detail = sibling).

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner |
|---------|-------------|--------|
| Entry hub `cuc-tai-san` → assetSearch | push `#sc-cuc-tai-san-tra-cuu` | owner slug |
| Back | pop hub | owner |
| Appear | GET list page=1 pageSize=20 | owner |
| Search submit | GET search + page=1 | owner |
| Pager | GET page ±1 · size 20 | owner |
| Retry | re-GET same query | owner |
| Guest | Navigate login · **không** GET | owner |
| Row tap → detail | nav sibling `cuc-tai-san-tra-cuu-detail` | **sibling** · **cấm** GET `{id}` trên list |

**Cấm** FAB · export · Kind B chips · invent tab · `UIAlert` / `AlertDialog`.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-F-CTS-01 | Path = **only** `GET asset/road-assets` · query search/page/pageSize=20 |
| GAP-F-CTS-02 | **Cấm** Kind B type/zone · export · FAB · CRUD trên list |
| GAP-F-CTS-03 | GET `{id}` / summary-by-type / init-data = **OUT** list · detail sibling |
| GAP-F-CTS-04 | Offline/fail → empty/error + retry · **cấm** `demoItems` / fake 200 |
| GAP-MOB-ACT-01 | 1 action = 1 feature · list only · siblings pending_confirm |
| GAP-MOB-ALIGN-01 | iOS + Android **cùng** PH-01..05 · `#sc-cuc-tai-san-tra-cuu` |
| GAP-MOB-REAL-01 | Path = BFF table only · hash skip · **cấm** re-scan demo |
| Step 4b / T-BE-* | **N/A** · migration=none |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/CucTaiSanTraCuu/*` | `presentation/feature/cuctaisantracuu/*` |
| Use case | FetchRoadAssets(search,page,pageSize) | same |
| Repo | Asset road-assets via BFF | same |
| State | searchDraft · page · items · loading/error/empty | same |
| Shell | AppRouter push từ hub `cuc-tai-san` | nav host |
| DI | AppContainer | Hilt |

**Cấm** invent API · ERP.* · mfeStdUrl · mock array SSOT.

### Delta Dev (role sau — không implement turn SA)

1. Dual list `#sc-cuc-tai-san-tra-cuu` zones PH-01..05 · kit chrome.
2. Bind live GET `asset/road-assets` · search · pager pageSize=20.
3. Empty/error/retry · guest → login · **cấm** demoItems.
4. Row nav detail = sibling only · **cấm** GET `{id}` trên list.
5. Verify (Dev): xcodegen + xcodebuild · `assembleDebug` · BFF `dotnet build` — **không** ở SA.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-tai-san-tra-cuu` / **`list`** |
| solution_confirm | **approve** |
| BFF | `GET asset/road-assets` · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-CUC-TAI-SAN-TRA-CUU` · `T-AND-CUC-TAI-SAN-TRA-CUU` · `T-BE-*` **n/a** |
| Kit | TopBar · Search · cards · Chip · EmptyChrome · Pagination · dual Design |
| Delta Dev | live list bind · search+pager · empty/error · **cấm** Kind B/CRUD/`{id}` |
| Verify (Dev) | iOS xcodegen/xcodebuild · Android assembleDebug · BFF dotnet build |
| Next slash | `/agent-tl-mobile` |
| Chain this turn | **không** (roleOnly=`sa`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** mfeStdUrl |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T05:10:00.000Z` |
| versionGate | ok |
| contentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| bffContentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| realDataHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| taskId | `task_c21ab350` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
