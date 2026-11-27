# SA — Solution — web-rmms-ph-report-road

> Status: **confirmed** · autoApprove ON · task `task_b341de9a` · 2026-11-14T15:45:00.000Z  
> **Cấm** ERP.* · **cấm** invent PhReportRoad* / PhReportRoadController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** mock list · **cấm** POST/PUT/DELETE P1 · **cấm** sibling period/sudden/stat/chart/inspect · **cấm** bare `/nhat-ky` từ hub · **cấm** seed empty.

| | |
|--|--|
| Feature | `web-rmms-ph-report-road` |
| Title | Nhật ký Tuần đường |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B |
| domain | **Report** (`report`) · reuse `ReportQueryController` · Live GET `report/patrol-log-road` (+ optional `/export`) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-report-road` → product list |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-road` |
| productRoute | hub `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` · list `/cuc/bao-cao/nhat-ky-tuan-duong` (+ twin) · detail `/:id` opt |
| hub | 1 nút row `journal` / LOOKUP `reportJournal`+`reportJournalSub` · **bỏ** placeholder · Nav → list Live |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · proxy only |
| contentHash | `sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `yes` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-road/ui/prototype/index.html` |
| demo | **N/A** |
| peer desktop | `rpt-nhat-ky-tuan-duong` · same GET `patrol-log-road` · **≠** this Mobile pack (web-bff / Report MFE) |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Report / `report` · DOMAIN-MAP slug `web-rmms-ph-report-road` |
| API host | `Domains/Report/` · `ReportQueryController` · `api/v1/report/patrol-log-road` (+ `/export`) · DTO `ReportPatrolLogRoadRowDto` |
| BFF | Mobile.Bff catch-all proxy `report/patrol-log-road*` · **no** new BFF controller |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page hub wire + Live list(+detail RO) |
| Response | `ApiResponse` paged `ReportPatrolLogRoadRowDto` · export CSV optional |
| Auth perm | report read via session · dang-nhap `next=` list · keep public `/cuc`+hotline |
| Persist | none P1 · no write · no-parent-json-field N/A · migration **skip** |
| Source cite | peer `csdl-so-02` / `CsdlBookEntry` read-model (desktop Wave B) · Mobile consume same GET · **cấm** seed |
| Out of pack | invent PhReportRoad* · write · ERP.* · web-bff client · native · sibling Out · mock · GPS/map |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse ReportQueryController | **cấm** invent PhReportRoad* · **cấm** new path |
| Auth | shell / dang-nhap `next=/cuc/bao-cao/nhat-ky-tuan-duong` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `web-rmms-activity` · `reportJournal`+`reportJournalSub` | **cấm** hardcode VN · NOTE-SUBKEY → Dev wire Sub |
| Persist | no write P1 | RO list(+detail) · export opt P1 |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_day** | query `from`/`to` inclusive · row `Day`/`CheckedAt` | /review-timezone-implement | day filter on EventAt/day · CommonLib display · **cấm** invent TZ util |
| XCO | **xco_na** | list(+optional detail from same DTO) · no cross-company GetById warehouse | /implement-view-cross-company | re-open get_only nếu detail API tách |
| SHARE | **share_na** | no entity write P1 | /implement-shared-table | read reuse Report / book entries · no new table |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_day` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T15:45:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-report-road` → **Report** / `report` |
| Rationale | Hub Báo cáo tile «Nhật ký Tuần đường» · Live đã có `ReportQueryController` `patrol-log-road` · **không** domain mới |
| Cite peers | `rpt-nhat-ky-tuan-duong` (desktop Report MFE + web-bff) · Mobile.Bff catch-all · siblings period/sudden/stat/chart = placeholder **≠** this Live slug |
| API folder | **reuse** Report · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent PhReportRoad* · ERP.* · web-bff client · write P1 · sibling Out · seed empty |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-report-road` | Report | `report` · P1 Live hub wire tile `journal`/`reportJournal`(+`reportJournalSub`) · list `/cuc/bao-cao/nhat-ky-tuan-duong` (+ twin) · GET `report/patrol-log-road` (+ optional `/export`) · DTO `ReportPatrolLogRoadRowDto` · **cấm** invent PhReportRoad* · **cấm** mock · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-report-road` → product list · sibling period/sudden/stat/chart/inspect Out · peer desktop `rpt-nhat-ky-tuan-duong` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile List(+Detail RO) · filterBar **N/A**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Tile `journal` / `reportJournal`+Sub | — | — | **bỏ** placeholder · Nav → `/cuc/bao-cao/nhat-ky-tuan-duong` (+ twin) |
| PH-01 | title/back | — | — | back hub · title LOOKUP |
| PH-02 | search + from/to + routeId opt | query on list GET | — | reload list |
| PH-03 | list rows + pager | GET `…/patrol-log-road` | — | day/route/staff/km/content/status · RO |
| PH-04 | detail RO opt | same DTO / `:id` | — | optional · no invent detail API |
| PH-05 | empty/error | — | — | toast retry · **cấm** alert · **cấm** seed |
| PH-10 | export opt | GET `…/patrol-log-road/export` | — | P1 optional · NOTE-EXPORT |
| PH-STD | alias | — | — | `/web-rmms-ph-report-road` → product (Design CLOSED) |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-duong` |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| id | controlHint | API field / query | Mode |
|----|-------------|-------------------|------|
| hub.journal | Button/Nav | route product list | hub |
| list.search | Text/Search | `search` / `q` | list |
| list.from/to | Date | `from` / `to` | list |
| list.routeId | Search/Select RO | `routeId` | list |
| list.day | Text RO | `Day` / `CheckedAt` | list |
| list.route | Text RO | `Route` / `RouteName` | list |
| list.staff | Text RO | `PatrolStaff` | list |
| list.km | Text RO | `LocationKm` / `ChainageLabel` | list |
| list.location | Text RO | `LocationText` | list |
| list.content | Text RO | `WeatherAndEvent` / `Content` | list |
| list.action | Text RO | `OnSiteAction` | list |
| list.note | Text RO | `SupervisorNote` / `Note` | list |
| list.status | Text RO | `Status` / `StatusLabel` | list |
| list.pager | Pager | `page` / `pageSize` | list |
| detail.* | Text RO | `ReportPatrolLogRoadRowDto` | detail opt |
| export | Button opt | GET `…/export` | list |
| auth.gate | Navigate | session / dang-nhap | auth |

## 3. BFF vs API (closes GAP-PH-MOBILE-BFF)

| Concern | Decision |
|---------|----------|
| Client base | Mobile only `http://localhost:5202/mobile-bff/api/v1` · **cấm** `web-bff` |
| Proxy | catch-all `MobileApiProxyController` forwards `report/patrol-log-road*` → API `api/v1/report/…` |
| New BFF surface | **none** P1 |
| Verify (Dev) | GET list 200/empty · export opt · 401→login · 503 toast retry |
| GAP-PH-MOBILE-BFF | **closed** (proxy-only cite · Dev verify runtime) |

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Entity new | **none** |
| Migration / Step 4b | **skip** @ SA · **cấm** Schema_* báo cáo |
| Persist | read-model only · cite `CsdlCatalogRecord` / `CsdlBookEntry` via ReportService |
| Seed | **cấm** khi empty |

## 5. Open → Dev / later

| ID | Owner | Note |
|----|-------|------|
| NOTE-SUBKEY | Dev | wire `reportJournalSub` on hub row |
| NOTE-EXPORT | Dev | export button P1 optional |
| GAP-PH-ROUTE-ALIAS | — | **RESOLVED** Design · alias → product |
| peer/inspect/desktop/old | — | Out |

## Handoff

| Next | Artifact |
|------|----------|
| team-lead | `task/web-rmms-ph-report-road.md` · compact `handoff/sa-compact.md` |
| Dev | hub wire + Live GET · no invent · no Step4b |
| QA | scenarios · E2E queued `/agent-qa*` only |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| contentHash | `sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` |
| versionGate | `keep_current` |
| writtenAt | `2026-11-14T15:45:00.000Z` |
| taskId | `task_b341de9a` |
