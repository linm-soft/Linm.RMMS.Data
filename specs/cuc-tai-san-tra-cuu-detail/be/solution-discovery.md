# SA — Solution — cuc-tai-san-tra-cuu-detail (mobile sheet · Chi tiết tra cứu tài sản)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu-detail` |
| title | [Mobile] Cục · Tài sản · Tra cứu · Chi tiết |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_38299536`) |
| changeScope | `new_page` (native) · web `AssetSearchDetailPage` live RO |
| packKind | **`sheet`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **sheet RO** · LinmDetailField hide-null · empty/retry · PH-10 · pinMap CTA · **cấm** submit / Kind B / FAB / export / edit / embed map |
| formPattern | N/A (detail RO · no submit) |
| thisAction | **Chi tiết tra cứu tài sản** `#sc-cuc-tai-san-tra-cuu-detail` only · GET by id · **cấm** gộp list / twin (`GAP-MOB-ACT-01/02`) |
| domain | **Asset** · `RoadAssetsController` · **cấm ERP.*** |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` **approve** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **approve** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **approve** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController.GetById` |
| prior · design | **confirmed** · compact `handoff/design-compact.md` · dual `#sc-cuc-tai-san-tra-cuu-detail` · `real_view_parity: v1` · `task_5bcc5388` |
| prior · po | **confirmed** · compact `handoff/po-compact.md` · `task_abf2ac55` |
| prior · data_analy | **confirmed** · compact `handoff/data_analy-compact.md` · contentHash `sha256:road-assets-id+mobile-bff-getbyid` · `task_9bc547e6` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e / `start:std` / Step 4b / migration ở role SA |
| versionGate | `ok` |
| taskId | `task_38299536` |
| confirmedBy | agent autoApprove · `task_38299536` |
| updatedAt | `2026-11-19T05:50:00.000Z` |

**Cấm:** invent path / mobile-only DTO fork · invent controller slug trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` · parent JSON · bind list GET / POST/PUT/DELETE / export / embed map trên detail slug · Write MFE/native · re-scan demo · start twin `pending_confirm`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · GAP-SA-STORE-01 · typography-web-mobile · tab-index-analy-review.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `Linm.RMMS.WebService` · **cấm ERP.*** |
| Domain | Asset · `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` |
| API downstream | `GET api/v1/asset/road-assets/{id:guid}` |
| Models / DTO | existing road-asset detail DTO · **cấm** fork |
| Persistence | **không** bảng mới · **cấm** `/database-migration` |
| BFF mobile | `RoadAssetsMobileController` `[HttpGet("{id:guid}")]` → `ApiBase` forward `api/v1/asset/road-assets/{id}` |
| Web BFF (cite) | `RoadAssetsBffController` GET `{id}` · mobile = `mobile-bff` cùng resource |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Entry | list `cuc-tai-san-tra-cuu` row → detail path · `#sc-cuc-tai-san-tra-cuu-detail` |
| Offline | error + empty + retry · **cấm** hardcode demo detail / `demoItems` |
| GPS / Camera / Push | GPS **display-only** lat+lng · pin = **local nav** · Camera/Push **n/a** |
| Sibling | list `cuc-tai-san-tra-cuu` (owner list) · twin `hoat-dong-tai-san-tra-cuu-detail` · `ban-do`/`gis` pin · **pending_confirm** · **cấm** re-own / auto start |
| Out of pack | list GET/search/pager · init-data · summary-by-type · CRUD · export · embed map engine |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-tai-san-tra-cuu-detail` → sheet RO owner |
| App path | `GET asset/road-assets/{id}` |
| Downstream | same · JWT + tenant · `id` = Guid (URL decode + trim) |
| Dedicated Mobile.Bff | `RoadAssetsMobileController.GetById` (reuse · **không** invent slug) |
| Step 4b / migration | **N/A / Skip** — Signed endpoints live |
| Rationale | DA BFF + real-data §A/B PASS + URL-MAP `/cuc/tai-san/tra-cuu/:id` · web `AssetSearchDetailPage` |

---

## SSOT / anti-duplicate

| Concern | Rule |
|---------|------|
| HTTP | App → Mobile.Bff only · **cấm** service URL trực tiếp |
| OpenAPI / invent | **cấm** invent `GET cuc-tai-san-tra-cuu-detail` |
| DTO | reuse domain detail · **cấm** mobile-only fork |
| Persist | **cấm** parent `*Json` inventory (`GAP-SA-JSON-01`) |
| Tabs | `tabs: none` · **cấm** invent (`GAP-TAB-01`) |
| Store | no new privacy claim · **cấm** localhost/LAN in solution (`GAP-SA-STORE-01`) · family `1` **cấm** iPad listing claim |
| Map | pinMap → `/gis?focus={id}` local nav · **cấm** embed map / draw trên slug · disabled !coords |
| Labels | LOOKUP `assetSearch.*` · `assetTypeLabel` · status.* · `shownRouteName` · `chainageKmOnly` · `formatPinnedLatLong` · `formatIctDisplay` |

---

## Form data analysis

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import |
|-------------------|-------------|-------------|--------|-------------|
| Sheet RO `#sc-cuc-tai-san-tra-cuu-detail` | nav · 8 DetailField RO · pinMap · empty/retry/toast/loading | transaction (GET by id) | RoadAsset (existing) | **n/a** (API DB) |
| Create/Edit | — | — | — | **n/a** RO |

### controlHint → API

| controlHint | SA |
|-------------|-----|
| Text pageTitle | LOOKUP `detailTitle` · local chrome |
| DetailField RO `code` | DTO `code` · empty → hide-null |
| DetailField RO `name` | DTO `name` · hide nếu = `code` |
| DetailField RO `type` | DTO `type` + `assetTypeLabel` |
| DetailField RO `route` | `routeName` / `route` via `shownRouteName` |
| DetailField RO `km` | derived `kmFrom`/`kmTo` → `chainageKmOnly` |
| DetailField RO `status` | DTO `status` + LOOKUP status.* |
| DetailField RO `gps` | `lat`/`lng` → `formatPinnedLatLong` · hide-null |
| DetailField RO `updatedAt` | DTO `updatedAt` → `formatIctDisplay` |
| PrimaryButton pinMap | **không** API · nav `/gis?focus={id}` khi có coords · else disabled |
| EmptyChrome / Button retry | 404/null → detailMiss · error → toast + retry · re-GET same id |
| Progress loading | local chrome · **không** API |
| UNCLEAR | **none** |

---

## API catalog

Base app: `{BffBase}/mobile-bff/api/v1` · downstream `api/v1/`.

### API-01: GET /api/v1/asset/road-assets/{id}

| | |
|--|--|
| Purpose | Chi tiết tài sản RO cho màn tra cứu detail |
| Permission | JWT authenticated · tenant company · reuse web AssetSearch detail |
| Tenant | `X-Company-Id` / companyCode qua BFF |
| Request | path: `id` (Guid, required) · **không** query P1 |
| Response | `id` · `code` · `name` · `type` · `route`/`routeName` · `kmFrom`/`kmTo` · `status` · `lat`/`lng` · `updatedAt` (+ labels via LOOKUP/local map) |
| Errors | 401 → login · 404/null → detailMiss + retry · 4xx/5xx/network → toast + empty + retry · **cấm** demo detail fallback |
| Form surfaces | detail load · retry · appear refresh |
| Field map | §B real-data · § controlHint → API |
| **gates.tz** | get_only — `updatedAt` display ICT · no write |
| **gates.xco** | get_only — current-company detail |
| **gates.shared** | tenant_keep — existing Asset road-assets |

### Non-API surfaces (local)

| Surface | Behavior |
|---------|----------|
| pinMap | local nav `/gis?focus={id}` khi lat+lng · disabled !coords · **không** API slug này |
| navBack | → list `cuc-tai-san-tra-cuu` |
| Auth gate | `hasAccessToken` · guest → login · **không** GET |

### OUT of pack (live domain · **không** bind P1 detail)

| Method | Path | Owner |
|--------|------|-------|
| GET | `asset/road-assets` (+ search/pager) | `cuc-tai-san-tra-cuu` |
| GET | `asset/road-assets/init-data` | other |
| GET | `asset/road-assets/summary-by-type` | other |
| POST/PUT/DELETE | `asset/road-assets*` | collect/AI/adjust / other |

---

## BFF / API contract (cite data_analy · hash skip)

| Action / zone | App path | BFF | Downstream | P1 |
|---------------|----------|-----|------------|-----|
| Detail load | `GET asset/road-assets/{id}` | `RoadAssetsMobileController.GetById` | `RoadAssetsController` GET `{id}` | **PASS** |
| Retry | same | same | same id | **PASS** |
| Pin map | — | — | local nav `/gis?focus={id}` | **không** API |
| Auth gate | — | — | local | **không** API |
| Nav back | — | — | local → list | **không** API |

### DTO bind

| Wire | UI |
|------|-----|
| `code` | Mã |
| `name` \|\| hide = code | Tên |
| `type` + `assetTypeLabel` | Loại |
| `routeName` / `route` | Tuyến |
| `kmFrom`/`kmTo` derived | KM |
| `status` + LOOKUP | Trạng thái |
| `lat`/`lng` | Định vị |
| `updatedAt` ICT | Cập nhật |
| coords present | pinMap enabled |
| null/404 | EmptyChrome `detailMiss` |
| network/4xx | toast + retry |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| Asset road-assets read by id | GET `{id}` | **reuse** |
| Asset list / write | sibling / other | **không** gọi turn này |

**Cấm** thêm `[RequirePermission]` mới trên Mobile.Bff · **cấm** invent permission slug.

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **get_only** | `updatedAt` display ICT | no write date |
| XCO | **get_only** | company filter BE | **cấm** client bypass |
| SHARE | **tenant_keep** | **không** bảng RMMS mới | read existing Asset |
| Offline | **error + empty + retry** | GET fail → PH-10 | **cấm** fake 200 · **cấm** hardcode detail · **cấm** native alert |
| GPS | **display-only** | lat+lng field + pin nav | **cấm** device GPS capture trên slug · **cấm** embed map |
| Camera | **n/a** | — | — |
| Push | **n/a** | — | — |
| Store | **n/a delta** | no new privacy claim | **cấm** localhost / LAN IP in solution |
| Step 4b | **N/A** | không endpoint mới | reuse Signed `asset/road-assets/{id}` |
| Migration | **none** | — | **cấm** Schema_* |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=get_only` · `sa_xco_gate=get_only` · `sa_shared_table=tenant_keep` · `solution_confirm=approve` · `2026-11-19T05:50:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory (BE) | **none** |
| Child tables this pack (BE) | **n/a** — read existing Asset road-assets |
| Client store | route `id` only · **không** persist detail BE |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Offline / sync / device

| Concern | Decision |
|---------|----------|
| Offline | fail → empty/error + retry · **cấm** demoItems SSOT |
| Sync queue | **n/a** (RO GET) |
| GPS | display lat+lng · pin nav gis · **không** capture |
| Camera / Push | **n/a** |
| Auth | guest → login trước GET |

---

## Dual native chrome (Design cite)

| Zone | id / testid |
|------|-------------|
| Screen | `#sc-cuc-tai-san-tra-cuu-detail` · `DES-MOB-ASSET-SEARCH-DETAIL` · `PH-10` · `data-testid=cuc-tai-san-tra-cuu-detail` |
| Zones | NAV · FIELDS · PIN · EMPTY · LOADING · tabs: none |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu-detail` |
| peerStdUrl | — · **cấm** mfeStdUrl |
| Kit | LinmTopBar · DetailField hide-null · PrimaryButton pin · EmptyChrome · Toast · Progress |

---

## Tasks (handoff TL)

| id | Owner | Scope |
|----|-------|-------|
| T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL | TL → Dev iOS | Sheet RO PH-10 · GET `{id}` · hide-null · pinMap nav · empty/retry · **cấm** CRUD/list/export/embed |
| T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL | TL → Dev Android | Same dual chrome |
| T-BE-API / T-BE-MIG | — | **n/a** · Step 4b Skip |

**nextRole:** `/agent-tl-mobile` · **devSlash:** `/agent-dev-ios` + `/agent-dev-android` · **roleOnly stop** (`GAP-PKT-ROLE-01`).

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:50:00.000Z |
| contentHash | sha256:road-assets-id+mobile-bff-getbyid+sa-sheet-ro |
| priorContentHash | sha256:9bbb10c0+cts-detail-design-20261119 |
| bffContentHash | sha256:road-assets-id+mobile-bff-getbyid |
| versionGate | ok |
| taskId | `task_38299536` |
| status | confirmed |
| solution_confirm | approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok solution_confirm=approve -->
