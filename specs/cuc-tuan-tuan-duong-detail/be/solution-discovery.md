# SA — Solution — cuc-tuan-tuan-duong-detail (mobile sheet · Chi tiết tuần đường)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong-detail` |
| title | [Mobile] Cục · Tuần đường · Chi tiết |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_6db44fdc`) |
| changeScope | `new_page` (native) · web `PatrolRoadDetailPage` live RO |
| packKind | **`sheet`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **sheet RO** · LinmDetailField hide-null · empty/retry · PH-10 · **cấm** submit / Kind B / FAB / export / edit / map / check-in |
| formPattern | N/A (detail RO · no submit) |
| thisAction | **Chi tiết tuần đường** `#sc-cuc-tuan-tuan-duong-detail` only · GET by id · **cấm** gộp list / twin (`GAP-MOB-ACT-01/02`) |
| domain | **Patrol** · `PatrolSessionsController` · **cấm ERP.*** |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` **approve** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **approve** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **approve** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `MobileApiProxyController` catch-all |
| prior · design | **confirmed** · compact `handoff/design-compact.md` · dual `#sc-cuc-tuan-tuan-duong-detail` · `real_view_parity: v1` · `task_417dbc02` |
| prior · po | **confirmed** · compact `handoff/po-compact.md` · `task_97ef67b4` |
| prior · data_analy | **confirmed** · compact `handoff/data_analy-compact.md` · contentHash `sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149` · `task_c1659201` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e / `start:std` / Step 4b / migration ở role SA |
| versionGate | `ok` · skillVersion `2026.11.18.1` · rulesVersion `2026.11.15.2` |
| taskId | `task_6db44fdc` |
| confirmedBy | agent autoApprove · `task_6db44fdc` |
| updatedAt | `2026-11-19T07:55:00.000Z` |

**Cấm:** invent `api/v1/cuc-tuan-tuan-duong-detail` / mobile-only DTO fork · invent dedicated Mobile.Bff controller slug · app `:5101` · ERP.* · `mfeStdUrl` · parent JSON · bind list GET / POST/PUT/DELETE / check-ins / plan-points / journal / book-sign / map trên detail slug · Write MFE/native · re-scan demo · start twin `pending_confirm`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · GAP-SA-STORE-01 · typography-web-mobile · tab-index-analy-review.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `Linm.RMMS.WebService` · DOMAIN-MAP **Patrol** · **cấm ERP.*** |
| Domain | Patrol · `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]` |
| API downstream | `GET api/v1/patrol/sessions/{id}` · `GetById` |
| Models / DTO | existing `PatrolSessionDto` · **cấm** fork |
| Persistence | **không** bảng mới · **cấm** `/database-migration` |
| BFF mobile | `MobileApiProxyController` catch-all → `ApiBase` forward `api/v1/patrol/sessions/{id}` · **không** dedicated Mobile PatrolSessionsController |
| Web BFF (cite) | `web-bff/api/v1/patrol/**` · mobile = `mobile-bff` cùng resource |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Entry | list `cuc-tuan-tuan-duong` row → `patrolRoadDetailPath` · `#sc-cuc-tuan-tuan-duong-detail` |
| Offline | error + empty + retry · **cấm** hardcode demo detail / `demoItems` / fake 200 (`GAP-MOB-REAL-02`) |
| GPS / Camera / Push | **n/a** P1 (no lat/lng bind · no map · no camera) · checkInCount/coverage = display scalars only |
| Sibling | list `cuc-tuan-tuan-duong` (owner list) · twin `hoat-dong-tuan-tuan-duong-detail` **pending_confirm** · **cấm** re-own / auto start |
| Out of pack | list GET/search/pager · CRUD sessions · check-ins · plan-points · journal-lines · book-sign · export · map |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-tuan-tuan-duong-detail` → sheet RO owner |
| App path | `GET patrol/sessions/{id}` |
| Downstream | same · JWT + tenant · `id` = Guid (URL decode + trim) · thiếu id → **không** GET |
| Dedicated Mobile.Bff | **không** — reuse catch-all proxy (**cấm** invent controller) |
| Step 4b / migration | **N/A / Skip** — Signed endpoints live |
| Rationale | DA BFF + real-data §A/B PASS + URL-MAP `/cuc/tuan/tuan-duong/:id` · web `PatrolRoadDetailPage` PH-10 |

---

## SSOT / anti-duplicate

| Concern | Rule |
|---------|------|
| HTTP | App → Mobile.Bff only · **cấm** service URL trực tiếp |
| OpenAPI / invent | **cấm** invent `GET cuc-tuan-tuan-duong-detail` |
| DTO | reuse `PatrolSessionDto` · **cấm** mobile-only fork |
| Persist | **cấm** parent `*Json` inventory (`GAP-SA-JSON-01`) |
| Tabs | `tabs: none` · **cấm** invent (`GAP-TAB-01`) |
| Store | no new privacy claim · **cấm** localhost/LAN in solution (`GAP-SA-STORE-01`) · family `1` **cấm** iPad listing claim |
| Map / GIS | **OUT** P1 · **cấm** embed map / pin CTA trên slug này |
| Nested check-ins | **OUT** · UI = `checkInCount` scalar only · **cấm** bind `…/check-ins` |
| Labels | LOOKUP / local map status · `formatIctDisplay` · coverage `{n}%` · km `fromKm–toKm` |

---

## Form data analysis

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import |
|-------------------|-------------|-------------|--------|-------------|
| Sheet RO `#sc-cuc-tuan-tuan-duong-detail` | nav · DetailField RO (code…note) · empty/retry/toast/loading | transaction (GET by id) | PatrolSession (existing) | **n/a** (API DB) |
| Create/Edit | — | — | — | **n/a** RO |

### controlHint → API

| controlHint | SA |
|-------------|-----|
| Text pageTitle / BackButton | LOOKUP `Chi tiết tuần đường` · local chrome · pop list |
| DetailField RO `code` | DTO `code` · hide-null |
| DetailField RO `patrolType` / type | DTO `patrolType` · hide-null |
| DetailField RO `route` | `routeName` / `route` derived · hide-null |
| DetailField RO `km` | `fromKm`–`toKm` derived · hide-null |
| DetailField RO `status` | DTO `status` raw · hide-null |
| DateText RO `plannedDate` | DTO `plannedDate` → ICT · hide-null |
| DateText RO `startedAt` | DTO `startedAt` → ICT · hide-null |
| DetailField RO `user` | `userDisplayName` / `userName` / `assigneeCode` fallback · hide-null |
| DetailField RO `zone` | `khuName` / `zoneOrgName` / `assigneeOrgName` fallback · hide-null |
| DetailField RO `checkInCount` | DTO `checkInCount` · count only · **cấm** nested |
| DetailField RO `coveragePercent` | DTO `coveragePercent` → `{n}%` · **cấm** PATCH |
| DetailField RO `note` | DTO `note` · hide-null |
| EmptyChrome / Button retry | 404/null → emptyMiss · error → toast + retry · re-GET same id |
| Progress loading | local chrome · **không** API |
| UNCLEAR | **none** |

---

## API catalog

Base app: `{BffBase}/mobile-bff/api/v1` · downstream `api/v1/`.

### API-01: GET /api/v1/patrol/sessions/{id}

| | |
|--|--|
| Purpose | Chi tiết phiên tuần đường RO |
| Permission | JWT authenticated · tenant company · reuse web PatrolRoad detail |
| Tenant | `X-Company-Id` / companyCode qua BFF |
| Request | path: `id` (Guid, required) · **không** query P1 |
| Response | `PatrolSessionDto`: `id` · `code` · `patrolType` · `routeName`/`route` · `fromKm`/`toKm` · `status` · `plannedDate` · `startedAt` · user* · zone* · `checkInCount` · `coveragePercent` · `note` |
| Errors | 401 → login · 404/null → emptyMiss + retry · 4xx/5xx/network → toast + empty + retry · **cấm** demo detail fallback |
| Form surfaces | detail load · retry · appear refresh |
| Field map | §B real-data · § controlHint → API · DA bff `bffContentHash=sha256:patrol-sessions-getbyid-20261119` |
| **gates.tz** | get_only — `plannedDate`/`startedAt` display ICT · no write |
| **gates.xco** | get_only — current-company detail |
| **gates.shared** | tenant_keep — existing Patrol sessions |

### Non-API surfaces (local)

| Surface | Behavior |
|---------|----------|
| navBack | → list `cuc-tuan-tuan-duong` |
| Auth gate | `hasAccessToken` · guest → login (`PATROL_ROAD_LOGIN`) · **không** GET |
| hide-null | empty/null/whitespace → omit field row |

### OUT of pack (live domain · **không** bind P1 detail)

| Method | Path | Owner |
|--------|------|-------|
| GET | `patrol/sessions` (+ search/pager) | `cuc-tuan-tuan-duong` |
| POST/PUT/DELETE | `patrol/sessions*` | field / other · **cấm** |
| GET/POST | `patrol/sessions/{id}/check-ins` | GIS / field sibling |
| GET | `…/plan-points` · `…/journal-lines` | siblings |
| POST | `…/book-sign` | other |

---

## BFF / API contract (cite data_analy · hash skip)

Nguồn: `_data-analy/cuc-tuan-tuan-duong-detail-bff-endpoints.md` · real-data §A/B · contentHash `sha256:a3daad73…` · **cấm** invent.

| Action / zone | Method | App `{BffPrefix}` path | Downstream | P1 |
|---------------|--------|------------------------|------------|-----|
| Detail load | GET | `patrol/sessions/{id}` | `PatrolSessionsController.GetById` | **yes** |
| Retry | GET | `patrol/sessions/{id}` | same | **yes** |
| Auth / nav / chrome | — | — | local | **không** API |

---

## Offline / GPS / Store

| Topic | Decision |
|-------|----------|
| Offline sync | **no write queue** · GET fail → EmptyChrome + toast + retry · **cấm** fake 200 / demoItems (`GAP-MOB-REAL-02`) |
| Cache | optional last-good display **không** replace live miss · prefer re-GET on appear |
| GPS | **n/a** P1 · không bind lat/lng · không pinMap |
| Camera / Push | **n/a** |
| Store listing | **cấm** localhost/LAN · no new privacy claim (`GAP-SA-STORE-01`) |

---

## Dual native chrome

| | |
|--|--|
| Screen | `#sc-cuc-tuan-tuan-duong-detail` · `DES-MOB-CTTDD` · `PH-10` · `data-testid=cuc-tuan-tuan-duong-detail` |
| Zones | NAV · FIELDS · EMPTY · LOADING · tabs: **none** |
| iOS | LinmTopBar + DetailField RO hide-null · EmptyChrome · Progress |
| Android | same zones · Material TopAppBar parity |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong-detail` |
| peerStdUrl | — · **cấm** mfeStdUrl |
| formPattern | N/A · real_view_parity=v1 |

---

## Gates (SA confirm)

| Gate | Result |
|------|--------|
| solution_confirm | **approve** (autoApprove=ON) |
| be_repo_confirm | approve · `Linm.RMMS.WebService` Patrol |
| ios_repo_confirm | approve |
| android_repo_confirm | approve |
| bff_confirm | approve · mobile-bff proxy catch-all |
| tz | get_only |
| xco | get_only |
| shared | tenant_keep |
| Step 4b | **N/A** |
| migration / new-endpoint | **none** |
| open questions | **none** |

---

## Tasks for TL (ids only · TL expands)

| id | notes |
|----|-------|
| T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL | sheet PH-10 · GET `{id}` · hide-null · empty/retry · **cấm** CRUD/check-in/map |
| T-AND-CUC-TUAN-TUAN-DUONG-DETAIL | same dual |
| T-BE-* | **n/a** · reuse Signed · Step 4b skip |
| T-BFF-* | **n/a** · catch-all proxy |

Next role: `/agent-team-lead-mobile` · **cấm** start trong task SA (`GAP-PKT-ROLE-01`).

---

## Twin / siblings

| Sibling | Relation | Rule |
|---------|----------|------|
| `cuc-tuan-tuan-duong` | list owner · entry | nav-only · **không** embed list API |
| `hoat-dong-tuan-tuan-duong-detail` | twin · same GET resource | **pending_confirm** · **cấm** auto-start / fork DTO |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T07:55:00.000Z` |
| versionGate | ok |
| contentHash | sha256:a3daad73+cttd-detail-sa-20261119 |
| priorContentHash | sha256:a3daad73+cttd-detail-design-20261119 |
| bffContentHash | sha256:patrol-sessions-getbyid-20261119 |
| taskId | `task_6db44fdc` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
