# SA — Solution — web-rmms-ph-report-stat

> Status: **confirmed** · autoApprove ON · task `task_9e43ab35` · 2026-11-14T14:50:00.000Z  
> **Cấm** ERP.* · **cấm** invent ReportStat* / ReportStatController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** mock list · **cấm** POST/PUT/DELETE P1 · **cấm** sibling period/sudden/chart/journal/inspect · **cấm** bind worklogs-as-stat.

| | |
|--|--|
| Feature | `web-rmms-ph-report-stat` |
| Title | Thống kê, tổng hợp |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+KPI RO + assets RO) · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B |
| domain | **Report** (`report`) · reuse `ReportQueryController` · Live GET `report/maintenance-summary` + `report/assets` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-report-stat` → product list |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-stat` |
| productRoute | hub `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` · list `/cuc/bao-cao/thong-ke` (+ twin) |
| hub | 1 nút row `stat` / LOOKUP `reportStat` · **bỏ** `data-placeholder` + «Chưa có màn hình.» · Nav → list Live |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · proxy only |
| contentHash | `sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `yes` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Report / `report` · DOMAIN-MAP slug `web-rmms-ph-report-stat` |
| API host | `api/src/…/Domains/Report/Controllers/ReportQueryController` · DTOs `ReportMaintenanceSummary*` · `ReportAssetRowDto` |
| BFF | Mobile.Bff catch-all proxy `report/maintenance-summary*` · `report/assets*` · **no** new BFF controller |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page hub wire + Live list |
| Response | `ApiResponse<ReportMaintenanceSummaryPagedResult>` · `ApiResponse<ReportPagedResult<ReportAssetRowDto>>` |
| Auth perm | report read via session · dang-nhap `next=` list · keep public `/cuc`+hotline |
| Persist | none P1 · no write · no-parent-json-field N/A |
| Out of pack | invent ReportStat* · write · ERP.* · web-bff client · native · sibling Out · mock · worklogs-as-stat |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse ReportQueryController | **cấm** invent ReportStat* |
| Auth | shell / dang-nhap `next=/cuc/bao-cao/thong-ke` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `web-rmms-activity` · `reportStat` | **cấm** hardcode VN · **cấm** invent reportStatSub |
| Persist | no write P1 | RO list+KPI+assets |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_display** | `Day` (string) · assets `UpdatedAt` DateTimeOffset · query `from`/`to` | /review-timezone-implement | CommonLib display · **cấm** invent TZ util |
| XCO | **xco_na** | list-only · no GET `{id}` detail P1 | /implement-view-cross-company | re-open get_only nếu mở detail |
| SHARE | **share_na** | no entity write P1 | /implement-shared-table | read reuse Report · no new table |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_display` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T14:50:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-report-stat` → **Report** / `report` |
| Rationale | Hub Báo cáo tile «Thống kê, tổng hợp» · Live đã có `ReportQueryController` maintenance-summary + assets · **không** domain mới |
| Cite peers | ReportQuery · Report.Bff web cite · Mobile.Bff catch-all · peers period/sudden = placeholder **≠** this Live slug |
| API folder | **reuse** Report · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent ReportStat* · ERP.* · web-bff client · write P1 · sibling Out · worklogs-as-stat |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-report-stat` | Report | `report` · P1 Live hub wire tile `stat`/`reportStat` · list `/cuc/bao-cao/thong-ke` (+ twin) · GET `report/maintenance-summary` (+Kpis/Items) · GET `report/assets` · **cấm** invent ReportStat* · **cấm** mock · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-report-stat` → product list · sibling period/sudden/chart/journal/inspect Out |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile List(+KPI RO + assets RO) · filterBar **N/A**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Tile `stat` / `reportStat` | — | — | **bỏ** placeholder · Nav → `/cuc/bao-cao/thong-ke` (+ twin) |
| PH-01 | title/back | — | — | back hub · title LOOKUP `reportStat` |
| PH-02 | KPI strip RO | GET maintenance-summary → `Kpis.*` | — | Total/New/InProgress/Done/Cancelled/Emergency |
| PH-03 | search + optional from/to/workType | query on summary GET | — | reload list |
| PH-04 | list rows + pager | GET maintenance-summary Items | — | Code/Title/Day/Route/WorkTypeLabel/StatusLabel/TeamName/ProgressPercent |
| PH-05 | assets section RO | GET report/assets | — | Route/Item/Qty/Unit/Condition/UpdatedAt |
| PH-06 | empty/error | — | — | toast retry · **cấm** alert |
| PH-STD | alias | — | — | `/web-rmms-ph-report-stat` → product list |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=/cuc/bao-cao/thong-ke` |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | reportStat Button/Nav | LOOKUP_STATIC | — | drop placeholder · Nav list |
| List KPI | Kpis.*Count Text RO | GET summary | — | RO |
| List search | search/q · from/to/workType | query | — | optional |
| List rows | Code/Title/Day/… | GET summary Items | — | pager page/pageSize |
| Assets | Route/Item/Qty/… | GET assets | — | RO section |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

| Method | Path | DTO / note |
|--------|------|------------|
| GET | `mobile-bff/api/v1/report/maintenance-summary` | `ReportMaintenanceSummaryPagedResult` · query `type`/`workType`/`routeId`/`teamId`/`from`/`to`/`search`/`q`/`page`/`pageSize` |
| GET | `mobile-bff/api/v1/report/assets` | `ReportPagedResult<ReportAssetRowDto>` · query `type`/`routeId`/`status`/`from`/`to`/`search`/`period`/…/`page`/`pageSize` |

### Cite only (Out P1 bind)

| Method | Path | Note |
|--------|------|------|
| GET | `…/maintenance-summary/export` · `…/assets/export` | export P1 optional · **không** bắt buộc |
| GET | `web-bff/api/v1/report/*` | cite only · **cấm** Mobile client base |
| POST/PUT/DELETE | any ReportStat* | **Out** · **cấm** invent |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · catch-all `MobileApiProxyController` forwards `report/**` → `api/v1/report/**` · **no** new BFF surface · **closes GAP-PH-MOBILE-BFF** |
| RMMS.Service.Api | existing `ReportQueryController` — **no new** ReportStat controller |
| web-bff / Report.Bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** new · reuse Report service / WorkOrder + RoadAsset live maps |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no write · no parent *Json |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub `reportStat` · **cấm** reportStatSub / hardcode VN |
| FIELD | bind §B controlHint → DTO fields above |
| PROD | **cấm** Dev note / stub / GAP text / mock list on UI |
| UX | phone 430 · Live list+KPI+assets · empty/error toast |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · Live GET only |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | wire tile `stat`/`reportStat` · drop placeholder · Nav → thong-ke · sibling Out |
| PH-STD | alias → product list mount |
| PH-01..PH-06 | Live summary+KPI+assets · search/pager · empty/error toast |
| Auth | no token → dang-nhap `next=/cuc/bao-cao/thong-ke` · keep `/cuc`+hotline |
| Out | invent API · write · ERP · web-bff · native · mock · sibling Out |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (Report · Live paths) |
| GAP-PH-MOBILE-BFF | **closed** — catch-all proxy covers `report/**` · Dev **cấm** web-bff base |
| GAP-PH-ROUTE-ALIAS | **CLOSED Design** — alias → product list |
| NOTE-PEER-SIBLING / NOTE-SUBKEY / NOTE-OLD-ROUTE / NOTE-SCOPE / NOTE-PACKKIND | **CLOSED Design** |
| NOTE-MFE-FEATURE-ATTR | Dev optional meta |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-report-stat` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Live list+KPI+assets · open = none blocking |
| Screens / Pattern | PH-* · Mobile List(+KPI RO + assets RO) |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-report-stat` · prototype reviewUrl |
| APIs / FormMode↔API | GET maintenance-summary · GET assets · hub Nav wire |
| TZ/XCO/SHARE | tz_display / xco_na / share_na |
| entity/migration | none |
| BFF vs API | Mobile catch-all proxy · reuse ReportQuery |
| Open questions | none blocking |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | 2026.09.05.03 |
| contentHash | sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72 |
| workflowVersion | 2026.09.19.02 |
| rulesVersion | 2026.11.14.4 |
