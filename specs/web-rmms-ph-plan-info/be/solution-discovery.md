# SA — Solution — web-rmms-ph-plan-info

> Status: **confirmed** · autoApprove ON · task `task_04179b6c` · 2026-11-14T00:32:00.000Z  
> **Cấm** ERP.* · **cấm** invent PlanInfo* / PlanInfoController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** `workType=` trên slug này · **cấm** write P1.

| | |
|--|--|
| Feature | `web-rmms-ph-plan-info` |
| Title | Thông tin chung (Kế hoạch) |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO opt) · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B filter |
| domain | **Maintenance** (`maintenance`) · resource `work-orders` · peer `web-rmms-work` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-plan-info` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| productRoute | `/cuc/ke-hoach/thong-tin` · twin list `/hoat-dong/ke-hoach/thong-tin` |
| hub | `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` · 1 nút `planInfo` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Maintenance / `maintenance` · DOMAIN-MAP slug `web-rmms-ph-plan-info` |
| API host | `api/src/…/Domains/Maintenance/` · **reuse** `WorkOrdersController` |
| BFF | Mobile.Bff catch-all proxy `maintenance/work-orders*` · proxy only = **yes** · **no** new BFF controller |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page PlanHub + list |
| Response | ApiResponse / WorkOrderPagedResult · CommonLib shape |
| Auth perm | `maintenance.work-orders.read` (TODO attr trên controller — cite peer) |
| Persist | none P1 (RO) · no-parent-json-field N/A inventory |
| Out of pack | map · import · media · POST/PUT/DELETE · siblings zone/routine/periodic/emergency |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse WorkOrdersController / WorkOrderDto | **cấm** invent PlanInfo* |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | `useFormOptions('web-rmms-activity')` LOOKUP_STATIC | **cấm** hardcode VN |
| Persist | no-parent-json-field | RO list — no parent *Json write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **required** | API-01 list `DueAt` · API-02 detail `DueAt`/`CreatedAt`/`UpdatedAt` · display RO | /review-timezone-implement | FE local display · BE UTC store; **không** client `fromDate`/`toDate` trên slug |
| XCO | **get_only** | API-02 GET `{id}` Detail RO | /implement-view-cross-company | AllowedCompanyIds · list stays tenant filter |
| SHARE | **tenant_keep** | Entity `WorkOrder` | /implement-shared-table | transaction tenant — không shared master |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_required` · `sa_xco_gate=xco_get_only` · `sa_shared_table=share_tenant` · 2026-11-14T00:32:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-plan-info` → **Maintenance** / `maintenance` |
| Rationale | Live = unfiltered `work-orders` list (+ opt detail) · hub Kế hoạch «Thông tin chung» · **không** domain mới |
| Cite peers | `web-rmms-work` (list Live) · `web-rmms-ph-net` (hub→list wire) · mnt-* write peers Out |
| API folder | **reuse** WorkOrders · Mobile.Bff proxy — **no new** controller/entity |
| **Cấm** | invent PlanInfo* · ERP.* · web-bff client · `workType=` query trên slug · write P1 |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-plan-info` | Maintenance | `maintenance` · Live `work-orders` GET(+`{id}` RO) **không** `workType=` · hub planInfo → `/cuc/ke-hoach/thong-tin` · alias `/web-rmms-ph-plan-info` · MFE `Linm.Web.RMMS.Mobile` · **cấm** invent PlanInfo* |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile List(+Detail RO) · filterBar **N/A** (phone AC-L1…L6 · **không** LinErpListFilterBar).

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | hub row `planInfo` | — | nav product list | 1 nút · remove `placeholder` hàng đó · siblings Out |
| PH-LIST search | Text/Search | API-01 `?search` | — | Live debounce |
| PH-LIST row | ListRow RO | API-01 items | — | Code/Title/RouteName/WorkType/Status/DueAt/ProgressPercent |
| PH-LIST pager | Pager | API-01 `page`/`pageSize` | — | |
| PH-10 detail | Text RO | API-02 GET `{id}` | — | opt |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=` |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | planInfo Button/Nav | LOOKUP_STATIC | — | route only |
| List filter | search Text/Search | query | — | `?search` — **cấm** workType/status filter P1 trên slug |
| List | Code/Title/RouteName/WorkType/Status/DueAt/ProgressPercent | transaction RO | WorkOrder | Text RO / Badge / Date |
| Detail | WorkOrderDto scalars | transaction RO | WorkOrder | GET `{id}` |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### API-01: GET /api/v1/maintenance/work-orders

| | |
|--|--|
| Purpose | Paged Live list work-orders **unfiltered by workType** cho PH-LIST |
| Permission | `maintenance.work-orders.read` |
| Tenant | X-Company-Id · companyCode (tenant filter) |
| Request | query: `search?` string · `page` int · `pageSize` int · **cấm client gửi `workType=`** trên slug này (BE vẫn hỗ trợ peer) |
| Response | `ApiResponse<WorkOrderPagedResult>` · `Items[]` WorkOrderDto · TotalCount/Page/PageSize |
| Errors | 401 → login · 503 BFF → toast retry · empty → empty state |
| Form surfaces | PH-LIST search · row · pager |
| Field map | `list.code`→`Code` · `list.title`→`Title` · `list.routeName`→`RouteName` · `list.workType`→`WorkType` · `list.status`→`Status` · `list.dueAt`→`DueAt` · `list.progress`→`ProgressPercent` |
| Context docs | `D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-plan-info.md` |
| Demo HTML | **N/A** |
| data-import | **N/A** (Live DB · không Excel P1) |
| Sample row | Code=`WO-…` · Title · RouteName · WorkType · Status · DueAt UTC · ProgressPercent |
| Migration | **none** |
| gates.tz | yes (DueAt display) |
| gates.xco | n/a (list) |
| gates.shared | tenant_keep |
| BFF client | `GET mobile-bff/api/v1/maintenance/work-orders` · host `:5202` |

### API-02: GET /api/v1/maintenance/work-orders/{id}

| | |
|--|--|
| Purpose | Detail RO opt (PH-10) |
| Permission | `maintenance.work-orders.read` |
| Tenant | X-Company-Id · XCO get_only |
| Request | path `id:guid` |
| Response | `ApiResponse<WorkOrderDto>` |
| Errors | 404 · 401 · 403 XCO |
| Form surfaces | PH-10 detail.* |
| Field map | DTO scalars RO (Code/Title/RouteName/WorkType/Status/DueAt/ProgressPercent/Assignee*/Km*/Incident*/Description/Note/…) |
| Context docs | same feature context |
| Demo HTML | **N/A** |
| data-import | **N/A** |
| Migration | **none** |
| gates.tz | yes |
| gates.xco | yes |
| gates.shared | tenant_keep |
| BFF client | `GET mobile-bff/api/v1/maintenance/work-orders/{id}` |

### Cite only (Out P1 this slug)

| Method | Path | Note |
|--------|------|------|
| GET | `…/work-orders/init-data` | peer labels — **không** bắt buộc P1 |
| POST/PUT/DELETE / progress / messages | `…/work-orders*` | peer mnt-* / work — **Out** |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy `maintenance/work-orders*` · auth rewrite |
| RMMS.Service.Api | existing Maintenance WorkOrders — **no new** PlanInfo controller |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **reuse** `WorkOrderEntity` / `WorkOrderDto` |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) · Dev only if Live gap (not expected) |
| Persist gate | no parent *Json inventory — RO only |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub only · list scalars Text RO — no new Dropdown P1 |
| FIELD | bind §B real-data · DueAt Date RO TZ |
| PROD | **cấm** Dev note / stub / GAP text on UI |
| UX | phone 430 · empty/loading/error |
| HIST | N/A RO list P1 |
| LEAVE | RO · toast/Modal · **cấm** alert (AC-LV) |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out — list empty-ok nếu DB empty (live empty ≠ mock) |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | wire `planInfo` → product list · remove placeholder row |
| PH-LIST (+ twin) | Live API-01 · alias mount `/web-rmms-ph-plan-info` → product (GAP-PH-ROUTE-ALIAS → Dev) |
| PH-10 | opt API-02 |
| Auth | no token → dang-nhap `next=` |
| Out | siblings · invent API · workType filter · write · ERP · web-bff · native |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied |
| GAP-PH-ROUTE-ALIAS | open → Dev mount alias→product |
| NOTE-SIBLING | Out (zone/routine/periodic/emergency) |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-plan-info` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | §B real-data · open = GAP-PH-ROUTE-ALIAS only |
| Screens / Pattern | PH-* · Mobile List(+Detail RO) |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-plan-info` · prototype reviewUrl |
| APIs / FormMode↔API | API-01 list · API-02 detail · hub nav |
| TZ/XCO/SHARE | required / get_only / tenant_keep |
| entity/migration | reuse WorkOrder · none |
| BFF vs API | Mobile proxy · reuse API |
| Open questions | none blocking |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T00:32:00.000Z` · `changeScope=edit_page` · `solution_confirm=approve`
