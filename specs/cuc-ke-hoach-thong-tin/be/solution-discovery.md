# SA — Solution — cuc-ke-hoach-thong-tin (mobile list · Thông tin chung)

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin` |
| title | [Mobile] Cục · Kế hoạch · Thông tin chung |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_74761f97`) |
| changeScope | `new_page` (native) · web `PlanInfoListPage` live |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list RO** · phone search PH-02 · cards · pager · **cấm** Kind B / LinErpListFilterBar / export / FAB |
| thisAction | **Thông tin chung** `#sc-cuc-ke-hoach-thong-tin` only · GET list · **cấm** gộp detail / twin (`GAP-MOB-ACT-01/02`) |
| domain | **Maintenance** · `WorkOrdersController` · **cấm ERP.*** |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` **approve** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **approve** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **approve** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy |
| prior · design | **confirmed** · compact `handoff/design-compact.md` · dual `#sc-cuc-ke-hoach-thong-tin` · `real_view_parity: v1` |
| prior · po | **confirmed** · compact `handoff/po-compact.md` |
| prior · data_analy | **confirmed** · compact `handoff/data_analy-compact.md` · contentHash `sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e / `start:std` / Step 4b / migration ở role SA |
| versionGate | `rechecked` |
| taskId | `task_74761f97` |
| confirmedBy | agent autoApprove · `task_74761f97` |
| updatedAt | `2026-11-19T02:15:00.000Z` |

**Cấm:** invent path / mobile-only DTO fork · invent `WorkOrdersController` trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` · parent JSON · bind GET `{id}` / POST/PUT/DELETE / progress trên list slug · `workType=` query P1 · Write MFE/native · re-scan demo · start sibling `pending_confirm`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · GAP-SA-STORE-01 · typography-web-mobile · tab-index-analy-review.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `Linm.RMMS.WebService` · **cấm ERP.*** |
| Domain | Maintenance · `WorkOrdersController` `[Route("api/v1/maintenance/work-orders")]` |
| API downstream | `GET api/v1/maintenance/work-orders` |
| Models / DTO | existing work-order list DTO · **cấm** fork |
| Persistence | **không** bảng mới · **cấm** `/database-migration` |
| BFF mobile | `MobileApiProxyController` catch-all → `ApiBase` · **không** dedicated controller |
| Web BFF (cite) | `WorkOrdersBffController` forwards same resource · mobile = `mobile-bff` proxy |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Entry | hub `cuc-ke-hoach` planInfo → push `#sc-cuc-ke-hoach-thong-tin` |
| Offline | error + retry · **cấm** hardcode `demoItems` SSOT |
| GPS / Camera / Push | **n/a** list RO |
| Sibling | detail `cuc-ke-hoach-thong-tin-detail` · twin `hoat-dong-ke-hoach-thong-tin` · **pending_confirm** · **cấm** re-own |
| Out of pack | CRUD · progress PATCH · init-data · export · Kind B filter |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-ke-hoach-thong-tin` → list RO owner |
| App path | `GET maintenance/work-orders` (?search&page&pageSize=20) |
| Downstream | same · JWT + tenant |
| Dedicated Mobile.Bff controller | **không** |
| Step 4b / migration | **N/A / Skip** — Signed endpoints live |
| Rationale | DA BFF + real-data §B + URL-MAP `/cuc/ke-hoach/thong-tin` · web `PlanInfoListPage` |

---

## SSOT / anti-duplicate

| Concern | Rule |
|---------|------|
| HTTP | App → Mobile.Bff only · **cấm** service URL trực tiếp |
| OpenAPI / invent | **cấm** invent `GET cuc-ke-hoach-thong-tin` |
| DTO | reuse domain list item · **cấm** mobile-only fork |
| Persist | **cấm** parent `*Json` inventory (`GAP-SA-JSON-01`) |
| Tabs | `tabs: none` · **cấm** invent (`GAP-TAB-01`) |
| Store | no new privacy claim · **cấm** localhost/LAN in solution (`GAP-SA-STORE-01`) · family `1` **cấm** iPad listing claim |

---

## Form data analysis

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import |
|-------------------|-------------|-------------|--------|-------------|
| List RO `#sc-cuc-ke-hoach-thong-tin` | title · search · card fields · pager · empty/error/retry | transaction (GET) | WorkOrder (existing) | **n/a** (API DB) |
| Create/Edit | — | — | — | **n/a** RO |

### controlHint → API

| controlHint | SA |
|-------------|-----|
| SearchText | query `search` on GET list · **cấm** only local filter |
| Text / Chip / DateText | scalar DTO fields · Chip labels LOOKUP static (`PLAN_INFO_LOOKUP_STATIC`) · **không** init-data trên list |
| Pagination | `page` · `pageSize=20` |
| EmptyChrome / retry | 0 items / error → LOOKUP + re-GET |
| UNCLEAR | **none** |

---

## API catalog

Base app: `{BffBase}/mobile-bff/api/v1` · downstream `api/v1/`.

### API-01: GET /api/v1/maintenance/work-orders

| | |
|--|--|
| Purpose | List kế hoạch / work-orders cho màn Thông tin chung (RO) |
| Permission | JWT authenticated · tenant company · reuse web PlanInfo list |
| Tenant | `X-Company-Id` / companyCode qua BFF |
| Request | query: `search` (string, optional) · `page` (int ≥1) · `pageSize` (**20**) · **cấm** `workType=` P1 |
| Response | paged items: `id` · `code` · `title` · `workType` · `status` · `routeName` · `dueAt` · `progressPercent` · pager `page`/`total`/`pageSize` |
| Errors | 401 → login · 4xx/5xx/network → LOOKUP `loadError` + retry · **cấm** demoItems fallback |
| Form surfaces | list search · pager · retry |
| Field map | xem § Field map |
| **gates.tz** | list_only — `dueAt` display ICT |
| **gates.xco** | get_only — current-company list |
| **gates.shared** | tenant_keep — existing Maintenance work-orders |
| Context docs | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-ke-hoach-thong-tin.md` |
| Demo HTML | **N/A** (native · hashSkip) · zone `#sc-cuc-ke-hoach-thong-tin` |
| Demo JSON | **cấm** SSOT list mock |
| data-import | **n/a** |
| Sample | 1 row: code/title/workType/status/routeName/dueAt/progressPercent |
| Migration | **none** |

### API-02+ (out of slug P1)

| Method | Path | Owner |
|--------|------|-------|
| GET | `maintenance/work-orders/{id}` | sibling `cuc-ke-hoach-thong-tin-detail` |
| GET | `…/init-data` | **không** list RO |
| POST/PUT/DELETE · progress | `maintenance/work-orders*` | other / `cong-viec*` |

---

## FormMode ↔ API

| FormMode / surface | API |
|--------------------|-----|
| List load / search submit (page=1) / pager / retry | **API-01** GET `maintenance/work-orders` |
| Auth gate | local `hasAccessToken` · **không** API |
| Nav back | local → hub `cuc-ke-hoach` |
| Row tap | nav sibling detail · **cấm** GET `{id}` trên list |

---

## BFF vs API · tenant

- Decision: **reuse** Mobile.Bff catch-all proxy · same resource as web
- x-company-id: required passthrough
- App biết: `{BffPrefix}` only

---

## Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| WorkOrder (existing Maintenance) | reuse live schema | **none** |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | **n/a** list RO |
| API shape | scalar list item fields |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **list_only** | `dueAt` on cards | display ICT · no write |
| XCO | **get_only** | API-01 | current company |
| SHARE | **tenant_keep** | existing work-orders | **không** shared-table change |
| Offline | error+retry | API-01 | **cấm** hardcode list |
| GPS | **n/a** | — | |
| Camera | **n/a** | — | |
| Store | no new claim | PrivacyInfo / Play | **cấm** localhost |
| Step 4b | **N/A** | — | |

AskQuestion (autoApprove=ON): `solution_confirm=approve` · `2026-11-19T02:15:00.000Z` · `sa_tz_gate=list_only` · `sa_xco_gate=get_only` · `sa_shared_table=tenant_keep`.

---

## VERIFY GATE (`task_74761f97` · roleOnly=sa)

| Check | Result |
|-------|--------|
| Artifact `be/solution-discovery.md` | **PASS** · confirmed |
| Compact `handoff/sa-compact.md` | **PASS** |
| STATUS sa | **PASS** → confirmed |
| yarn build / e2e / start:std | **SKIP** (cấm role SA) |
| Step 4b / migration | **N/A** |

---

## Field map

| uiField | Label VN | controlHint | dtoField | Wire |
|---------|----------|-------------|----------|------|
| pageTitle | Thông tin chung | Text | — | LOOKUP `planInfo.title` |
| search | Tìm mã / tiêu đề / tuyến | SearchText | `search` | GET query |
| searchBtn | Tìm | Button | — | submit page=1 |
| items[].code | Mã | Text | `code` | GET |
| items[].title | Tiêu đề | Text | `title` | title \|\| code |
| items[].workType | Loại việc | Chip | `workType` | LOOKUP |
| items[].status | Trạng thái | Chip | `status` | LOOKUP |
| items[].routeName | Tuyến | Text | `routeName` | GET |
| items[].dueAt | Hạn | DateText | `dueAt` | ICT |
| items[].progressPercent | Tiến độ | Text | `progressPercent` | display `%` · **no PATCH** |
| pager | Trang {page}/{total} | Pagination | page/total | pageSize=20 |
| empty / error / retry | … | EmptyChrome/Text/Button | — | LOOKUP |
| navBack | Quay lại | BackButton | — | hub |

---

## Navigation

| Control | Behavior P1 |
|---------|-------------|
| Hub planInfo | push `#sc-cuc-ke-hoach-thong-tin` |
| Search / pager / retry | API-01 |
| Row | navigate sibling detail (**pending_confirm**) |
| Back | hub `cuc-ke-hoach` |
| Twin route | share page · **pending_confirm** |

---

## Client architecture (later Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/…/CucKeHoachThongTin` | `presentation/feature/…` |
| Repo | WorkOrders list via ApiClient | same |
| Path | `maintenance/work-orders` | same |
| Shell | hub `cuc-ke-hoach` | same |

**Cấm** Write native ở role SA.

---

## Risks / unknowns

- **none** · UNCLEAR prior = none · siblings remain `pending_confirm` (not this pack)

---

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-ke-hoach-thong-tin` / `list` |
| phase_from / phase_to | sa → team_lead |
| STATUS | solution **confirmed** |
| FormMode↔API | List RO → API-01 GET `maintenance/work-orders` |
| APIs | API-01 only P1 |
| entity / migration | existing · **none** |
| TZ / XCO / SHARE | list_only / get_only / tenant_keep |
| BFF | Mobile.Bff proxy · **cấm** invent controller |
| Step 4b | **N/A** |
| Tasks (gợi ý) | `T-IOS-LIST` · `T-AND-LIST` · `T-BE` **n/a** |
| Next slash | `/agent-tl-mobile` |
| Open questions | none |
| Chain | **không** (GAP-PKT-ROLE-01 · roleOnly=sa) |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:15:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd |
| solution_confirm | approve |
| autoApprove | ON |
| taskId | task_74761f97 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.15.2 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=rechecked contentHash=sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd -->
