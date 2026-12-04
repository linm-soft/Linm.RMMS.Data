# SA — Solution — cuc-ke-hoach-thong-tin-detail (mobile sheet · Chi tiết kế hoạch)

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| title | [Mobile] Cục · Kế hoạch · Thông tin · Chi tiết |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_f63670bf`) |
| changeScope | `new_page` (native) · web `PlanInfoDetailPage` live RO |
| packKind | **`sheet`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **sheet RO** · LinmDetailField · empty/retry · PH-10 · **cấm** submit / Kind B / FAB / export / edit |
| thisAction | **Chi tiết kế hoạch** `#sc-cuc-ke-hoach-thong-tin-detail` only · GET by id · **cấm** gộp list / twin (`GAP-MOB-ACT-01/02`) |
| domain | **Maintenance** · `WorkOrdersController` · **cấm ERP.*** |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` **approve** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **approve** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **approve** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy |
| prior · design | **confirmed** · compact `handoff/design-compact.md` · dual `#sc-cuc-ke-hoach-thong-tin-detail` · `real_view_parity: v1` |
| prior · po | **confirmed** · compact `handoff/po-compact.md` |
| prior · data_analy | **confirmed** · compact `handoff/data_analy-compact.md` · contentHash `sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e / `start:std` / Step 4b / migration ở role SA |
| versionGate | `rechecked` |
| taskId | `task_f63670bf` |
| confirmedBy | agent autoApprove · `task_f63670bf` |
| updatedAt | `2026-11-19T03:20:00.000Z` |

**Cấm:** invent path / mobile-only DTO fork · invent `WorkOrdersController` trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` · parent JSON · bind list GET / POST/PUT/DELETE / PATCH progress trên detail slug · Write MFE/native · re-scan demo · start twin `pending_confirm`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · GAP-SA-STORE-01 · typography-web-mobile · tab-index-analy-review.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `Linm.RMMS.WebService` · **cấm ERP.*** |
| Domain | Maintenance · `WorkOrdersController` `[Route("api/v1/maintenance/work-orders")]` |
| API downstream | `GET api/v1/maintenance/work-orders/{id}` |
| Models / DTO | existing work-order detail DTO · **cấm** fork |
| Persistence | **không** bảng mới · **cấm** `/database-migration` |
| BFF mobile | `MobileApiProxyController` catch-all → `ApiBase` · **không** dedicated controller |
| Web BFF (cite) | `WorkOrdersBffController.GetById` `work-orders/{id:guid}` · mobile = `mobile-bff` proxy cùng resource |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Entry | list `cuc-ke-hoach-thong-tin` row → `planInfoDetailPath` · `#sc-cuc-ke-hoach-thong-tin-detail` |
| Offline | error + empty + retry · **cấm** hardcode demo detail SSOT |
| GPS / Camera / Push | **n/a** sheet RO |
| Sibling | list `cuc-ke-hoach-thong-tin` (owner list) · twin `hoat-dong-ke-hoach-thong-tin-detail` · **pending_confirm** · **cấm** re-own / auto start |
| Out of pack | list GET · CRUD · progress PATCH · complete · messages · init-data · export |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-ke-hoach-thong-tin-detail` → sheet RO owner |
| App path | `GET maintenance/work-orders/{id}` |
| Downstream | same · JWT + tenant · `id` = Guid (URL decode + trim) |
| Dedicated Mobile.Bff controller | **không** |
| Step 4b / migration | **N/A / Skip** — Signed endpoints live |
| Rationale | DA BFF + real-data §A/B PASS + URL-MAP `/cuc/ke-hoach/thong-tin/:id` · web `PlanInfoDetailPage` |

---

## SSOT / anti-duplicate

| Concern | Rule |
|---------|------|
| HTTP | App → Mobile.Bff only · **cấm** service URL trực tiếp |
| OpenAPI / invent | **cấm** invent `GET cuc-ke-hoach-thong-tin-detail` |
| DTO | reuse domain detail · **cấm** mobile-only fork |
| Persist | **cấm** parent `*Json` inventory (`GAP-SA-JSON-01`) |
| Tabs | `tabs: none` · **cấm** invent (`GAP-TAB-01`) |
| Store | no new privacy claim · **cấm** localhost/LAN in solution (`GAP-SA-STORE-01`) · family `1` **cấm** iPad listing claim |
| Progress | `progressPercent` **display-only** `{n}%` · **cấm** PATCH trên slug |

---

## Form data analysis

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import |
|-------------------|-------------|-------------|--------|-------------|
| Sheet RO `#sc-cuc-ke-hoach-thong-tin-detail` | nav · 10 LinmDetailField · empty/retry/toast/loading | transaction (GET by id) | WorkOrder (existing) | **n/a** (API DB) |
| Create/Edit | — | — | — | **n/a** RO |

### controlHint → API

| controlHint | SA |
|-------------|-----|
| Text (RO) | scalar DTO · empty → `—` · LOOKUP labels cho `workType` / `status` |
| DateText (RO) | `dueAt` · display ICT ymd |
| Text progress | `progressPercent` → `{n}%` · **no PATCH** |
| note \|\| description | coalesce display · single field `note` |
| EmptyChrome / Button retry | 404/null → emptyMiss · error → toast + retry · re-GET same id |
| Progress loading | local chrome · **không** API |
| UNCLEAR | **none** |

---

## API catalog

Base app: `{BffBase}/mobile-bff/api/v1` · downstream `api/v1/`.

### API-01: GET /api/v1/maintenance/work-orders/{id}

| | |
|--|--|
| Purpose | Chi tiết kế hoạch / work-order RO cho màn Thông tin detail |
| Permission | JWT authenticated · tenant company · reuse web PlanInfo detail |
| Tenant | `X-Company-Id` / companyCode qua BFF |
| Request | path: `id` (Guid, required) · **không** query P1 |
| Response | `id` · `code` · `title` · `routeName` · `workType` · `status` · `dueAt` · `progressPercent` · `teamName` · `assigneeName` · `note` · `description` |
| Errors | 401 → login · 404/null → emptyMiss · 4xx/5xx/network → toast + retry · **cấm** demo detail fallback |
| Form surfaces | detail load · retry |
| Field map | xem § Field map |
| **gates.tz** | get_only — `dueAt` display ICT · no write |
| **gates.xco** | get_only — current-company detail |
| **gates.shared** | tenant_keep — existing Maintenance work-orders |
| Context docs | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-ke-hoach-thong-tin-detail.md` |
| Demo HTML | **N/A** (native · hashSkip) · zone `#sc-cuc-ke-hoach-thong-tin-detail` |
| Demo JSON | **cấm** SSOT detail mock |
| data-import | **n/a** |
| Sample | 1 row: code/title/routeName/workType/status/dueAt/progressPercent/teamName/assigneeName/note |
| Migration | **none** |

### API-02+ (out of slug P1)

| Method | Path | Owner |
|--------|------|-------|
| GET | `maintenance/work-orders` | sibling list `cuc-ke-hoach-thong-tin` |
| GET | `…/init-data` | **không** detail RO |
| POST/PUT/DELETE · progress · complete · messages | `maintenance/work-orders*` | other / `cong-viec*` |

---

## FormMode ↔ API

| FormMode / surface | API |
|--------------------|-----|
| Detail load / retry | **API-01** GET `maintenance/work-orders/{id}` |
| Auth gate | local `hasAccessToken` · **không** API |
| Nav back | local → list `cuc-ke-hoach-thong-tin` |
| Empty / loading / toast | local chrome · retry = API-01 |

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
| Child tables | **n/a** sheet RO |
| API shape | scalar detail fields |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **get_only** | `dueAt` on fields | display ICT · no write |
| XCO | **get_only** | API-01 | current company |
| SHARE | **tenant_keep** | existing work-orders | **không** shared-table change |
| Offline | error+empty+retry | API-01 | **cấm** hardcode detail |
| GPS | **n/a** | — | |
| Camera | **n/a** | — | |
| Store | no new claim | PrivacyInfo / Play | **cấm** localhost |
| Step 4b | **N/A** | — | |

AskQuestion (autoApprove=ON): `solution_confirm=approve` · `2026-11-19T03:20:00.000Z` · `sa_tz_gate=get_only` · `sa_xco_gate=get_only` · `sa_shared_table=tenant_keep`.

---

## VERIFY GATE (`task_f63670bf` · roleOnly=sa)

| Check | Result |
|-------|--------|
| Artifact `be/solution-discovery.md` | **PASS** · confirmed |
| Compact `handoff/sa-compact.md` | **PASS** |
| STATUS sa | **PASS** → confirmed |
| yarn build / e2e / start:std | **SKIP** (cấm role SA) |
| Step 4b / migration | **N/A** |

---

## Field map

| UI id | Label | controlHint | API field | Notes |
|-------|-------|-------------|-----------|-------|
| title / navBack | Chi tiết kế hoạch / Thông tin chung | Text / BackButton | — | LinmTopBar · local nav |
| code | Mã | Text (RO) | `code` | empty→— |
| title | Tiêu đề | Text (RO) | `title` | empty→— |
| routeName | Tuyến | Text (RO) | `routeName` | empty→— |
| workType | Loại việc | Text (RO) | `workType` | LOOKUP `workType.*` |
| status | Trạng thái | Text (RO) | `status` | LOOKUP `status.*` |
| dueAt | Hạn | DateText (RO) | `dueAt` | ICT ymd |
| progressPercent | Tiến độ | Text (RO) | `progressPercent` | `{n}%` · display-only |
| teamName | Đơn vị | Text (RO) | `teamName` | empty→— |
| assigneeName | Người nhận | Text (RO) | `assigneeName` | empty→— |
| note | Ghi chú | Text (RO) | `note` \|\| `description` | coalesce |
| emptyMiss / btnRetry | Không tìm thấy… / Thử lại | EmptyChrome / Button | — | 404/null / re-GET |
| toast / loading | err / Đang tải… | Toast / Progress | — | catch / local |

---

## Native implement notes (TL → Dev)

| | |
|--|--|
| iOS | sheet VC · LinmDetailField · ApiClient GET by id · typography 13/≥16 |
| Android | sheet Fragment/Compose · same field ids · ApiClient |
| Offline | catch → toast + retry · 404 → emptyMiss |
| E2E | queued QA · Maestro dual · **cấm** chạy ở SA |
| Twin | `hoat-dong-ke-hoach-thong-tin-detail` share API · **pending_confirm** only |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:20:00.000Z |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
| solution_confirm | approve |
| next | `/agent-tl-mobile` · roleOnly stop (`GAP-PKT-ROLE-01`) |
