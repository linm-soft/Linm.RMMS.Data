# SA — Solution — web-rmms-ph-report-inspect

> Status: **confirmed** · autoApprove ON · task `task_35941197` · 2026-11-14T16:10:00.000Z  
> **Cấm** ERP.* · **cấm** invent PhReportInspect* / PhReportInspectController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** mock list · **cấm** POST/PUT/DELETE P1 · **cấm** sibling period/sudden/stat/chart/journal · **cấm** bare `/nhat-ky` `/tuan-kiem` từ hub · **cấm** seed empty.

| | |
|--|--|
| Feature | `web-rmms-ph-report-inspect` |
| Title | Nhật ký Tuần kiểm |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B |
| domain | **Report** (`report`) · reuse `ReportQueryController` · Live GET `report/patrol-log-inspect` (+ optional `/export`) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-report-inspect` → product list |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-inspect` |
| productRoute | hub `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` · list `/cuc/bao-cao/nhat-ky-tuan-kiem` (+ twin) · detail `/:id` opt |
| hub | 1 nút row `inspect` / LOOKUP `reportInspect`+`reportInspectSub` · **bỏ** placeholder · Nav → list Live |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · proxy only |
| contentHash | `sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `yes` |
| report_export | **optional** (P1 phone không bắt buộc) |
| report_chart | **none** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-inspect/ui/prototype/index.html` |
| demo | **N/A** |
| peer desktop | `rpt-nhat-ky-tuan-kiem` · same GET `patrol-log-inspect` · **≠** this Mobile pack (web-bff / Report MFE) |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Report / `report` · DOMAIN-MAP slug `web-rmms-ph-report-inspect` |
| API host | `Domains/Report/` · `ReportQueryController` · `api/v1/report/patrol-log-inspect` (+ `/export`) · DTO `ReportPatrolLogInspectRowDto` |
| BFF | Mobile.Bff catch-all proxy `report/patrol-log-inspect*` · **no** new BFF controller · Web BFF cite-only |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page hub wire + Live list(+detail RO) |
| Response | `ApiResponse` paged `ReportPatrolLogInspectRowDto` · export CSV optional |
| Auth perm | report read via session · dang-nhap `next=` list · keep public `/cuc`+hotline |
| Persist | none P1 · no write · no-parent-json-field N/A · migration **skip** |
| Source cite | InspectionLogBook / InspectionEntry · peer `rpt-nhat-ky-tuan-kiem` · Mobile consume same GET · **cấm** seed |
| Out of pack | invent PhReportInspect* · write · ERP.* · web-bff client · native · sibling Out · mock · GPS/map · chart |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse ReportQueryController | **cấm** invent PhReportInspect* · **cấm** new path |
| Auth | shell / dang-nhap `next=/cuc/bao-cao/nhat-ky-tuan-kiem` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `web-rmms-activity` · `reportInspect`+`reportInspectSub` | **cấm** hardcode VN · NOTE-SUBKEY → Dev wire Sub |
| Persist | no write P1 | RO list(+detail) · export opt P1 |
| Filter | filterBar **N/A** (phone list RO · Design DES-RPT) | **cấm** invent LinErpListFilterBar / Kind B |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_day** | query `from`/`to` inclusive · row `Day`/`InspectedAt`/`DueAt`/`DoneAt` | /review-timezone-implement | day filter · CommonLib display · **cấm** invent TZ util |
| XCO | **xco_na** | list(+optional detail from same DTO) · no cross-company GetById warehouse | /implement-view-cross-company | re-open get_only nếu detail API tách |
| SHARE | **share_na** | no entity write P1 | /implement-shared-table | read reuse Report / InspectionLogBook · no new table |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_day` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `report_export=optional` · `report_chart=none` · 2026-11-14T16:10:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-report-inspect` → **Report** / `report` |
| Rationale | Hub Báo cáo tile «Nhật ký Tuần kiểm» · Live đã có `ReportQueryController` `patrol-log-inspect` · **không** domain mới |
| Cite peers | `rpt-nhat-ky-tuan-kiem` (desktop Report MFE + web-bff) · Mobile.Bff catch-all · sibling road Live peer · period/sudden/stat/chart = placeholder **≠** this Live slug |
| API folder | **reuse** Report · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent PhReportInspect* · ERP.* · web-bff client · write P1 · sibling Out · seed empty |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-report-inspect` | Report | `report` · P1 Live hub wire tile `inspect`/`reportInspect`(+`reportInspectSub`) · list `/cuc/bao-cao/nhat-ky-tuan-kiem` (+ twin) · GET `report/patrol-log-inspect` (+ optional `/export`) · DTO `ReportPatrolLogInspectRowDto` · **cấm** invent PhReportInspect* · **cấm** mock · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-report-inspect` → product list · sibling period/sudden/stat/chart/journal Out · peer desktop `rpt-nhat-ky-tuan-kiem` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile List(+Detail RO) · filterBar **N/A** · chart **none**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Tile `inspect` / `reportInspect`+Sub | — | — | **bỏ** placeholder · Nav → `/cuc/bao-cao/nhat-ky-tuan-kiem` (+ twin) |
| PH-01 | title/back | — | — | back hub · title LOOKUP |
| PH-02 | search + from/to + routeId opt | query on list GET | — | reload list |
| PH-03 | list rows + pager | GET `…/patrol-log-inspect` | — | day/route/staff/km/workItem/condition/status · RO |
| PH-04 | detail RO opt | same DTO / `:id` | — | optional · no invent detail API |
| PH-05 | empty/error | — | — | toast retry · **cấm** alert · **cấm** seed |
| PH-10 | export opt | GET `…/patrol-log-inspect/export` | — | P1 optional · NOTE-EXPORT |
| PH-STD | alias | — | — | `/web-rmms-ph-report-inspect` → product (Design CLOSED) |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-kiem` |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| id | controlHint | API field / query | Mode |
|----|-------------|-------------------|------|
| hub.inspect | Button/Nav | route product list | hub |
| list.search | Text/Search | `search` / `q` | list |
| list.from/to | Date | `from` / `to` | list |
| list.routeId | Search/Select RO | `routeId` | list |
| list.day | Text RO | `Day` / `InspectedAt` | list |
| list.route | Text RO | `Route` / `RouteName` | list |
| list.staff | Text RO | `InspectorStaff` | list |
| list.kmFrom/kmTo | Text RO | `KmFrom` / `KmTo` | list |
| list.chainage | Text RO | `ChainageLabel` | list |
| list.position | Text RO | `Position` | list |
| list.workItem | Text RO | `WorkItemProposal` | list |
| list.condition | Text RO | `ConditionDetail` / `Content` | list |
| list.estimatedQty | Text RO | `EstimatedQty` | list |
| list.opinion | Text RO | `InspectorOpinion` | list |
| list.receiver | Text RO | `ReceiverNote` | list |
| list.action | Text RO | `RequiredAction` | list |
| list.dueAt | Text RO | `DueAt` | list |
| list.doneQty | Text RO | `DoneQty` | list |
| list.doneQuality | Text RO | `DoneQuality` | list |
| list.doneAt | Text RO | `DoneAt` | list |
| list.status | Text RO | `Status` / `StatusLabel` | list |
| list.entryKind | Text RO | `EntryKind` | list |
| list.pager | Pager | `page` / `pageSize` | list |
| detail.* | Text RO | `ReportPatrolLogInspectRowDto` | detail opt |
| export | Button opt | GET `…/export` | list |
| auth.gate | Navigate | session / dang-nhap | auth |

### API-01: GET /api/v1/report/patrol-log-inspect

| | |
|--|--|
| Purpose | Paged nhật ký tuần kiểm RO |
| Permission | report read / session |
| Tenant | X-Company-Id via Mobile.Bff |
| Request | query: `type` · `staffId` · `routeId` · `zoneOrgCode` · `vpOrgCode` · `assigneeCode` · `from` · `to` · `search` · `q` · `page` · `pageSize` |
| Response | `ApiResponse<ReportPagedResult<ReportPatrolLogInspectRowDto>>` |
| Errors | 401 → login · 503 toast retry · empty = empty state (**cấm** seed) |
| Form surfaces | PH-02 filter · PH-03 list · PH-04 detail opt |
| Field map | see inventory · DTO cite real-data §B |
| Context | `docs/context/features/web-rmms-ph-report-inspect.md` |
| Demo | **N/A** |
| data-import | N/A (Live Report read-model) |
| Migration | **none** / skip |

### API-02: GET /api/v1/report/patrol-log-inspect/export (optional)

| | |
|--|--|
| Purpose | CSV export cùng filter list |
| Permission | report read / session |
| Request | same filter query (no page) |
| Response | `text/csv` file `patrol-log-inspect.csv` |
| Form surfaces | PH-10 optional |
| Migration | **none** |

## 3. BFF vs API (closes GAP-PH-MOBILE-BFF)

| Concern | Decision |
|---------|----------|
| Client base | Mobile only `http://localhost:5202/mobile-bff/api/v1` · **cấm** `web-bff` |
| Proxy | catch-all `MobileApiProxyController` forwards `report/patrol-log-inspect*` → API `api/v1/report/…` · Web BFF `ReportBffController` cite-only |
| New BFF surface | **none** P1 |
| Verify (Dev) | GET list 200/empty · export opt · 401→login · 503 toast retry |
| GAP-PH-MOBILE-BFF | **closed** (proxy-only cite · Dev verify runtime) |

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Entity new | **none** |
| Migration / Step 4b | **skip** @ SA · **cấm** Schema_* báo cáo |
| Persist | read-model only · cite InspectionLogBook / InspectionEntry via ReportService |
| Seed | **cấm** khi empty |

## 5. Open → Dev / later

| ID | Owner | Note |
|----|-------|------|
| NOTE-SUBKEY | Dev | wire `reportInspectSub` on hub row |
| NOTE-EXPORT | Dev | export button P1 optional |
| GAP-PH-ROUTE-ALIAS | — | **RESOLVED** Design · alias → product |
| peer/journal/desktop/old | — | Out |

## Handoff

| Next | Artifact |
|------|----------|
| team-lead | `task/web-rmms-ph-report-inspect.md` · compact `handoff/sa-compact.md` |
| Dev | hub wire + Live GET · no invent · no Step4b |
| QA | scenarios · E2E queued `/agent-qa*` only |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| contentHash | `sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` |
| versionGate | `keep_current` |
| writtenAt | `2026-11-14T16:10:00.000Z` |
| taskId | `task_35941197` |
