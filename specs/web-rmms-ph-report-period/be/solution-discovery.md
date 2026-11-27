# SA — Solution — web-rmms-ph-report-period

> Status: **confirmed** · autoApprove ON · task `task_d363bedc` · 2026-11-14T13:31:00.000Z  
> **Cấm** ERP.* · **cấm** invent PeriodReport* / PeriodReportController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** Live list / write P1 · **cấm** Nav `/dinh-ky` từ placeholder · **cấm** bind `report/worklogs` / `report/maintenance-work-logs` as định kỳ.

| | |
|--|--|
| Feature | `web-rmms-ph-report-period` |
| Title | Báo cáo định kỳ |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B filter |
| domain | **Report** (`report`) · cite peer GET `report/worklogs` + `report/maintenance-work-logs` (**≠** định kỳ đủ tờ) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-report-period` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-period` |
| productRoute | hub `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` · list `/cuc/bao-cao/dinh-ky` (+ twin) **deferred** |
| hub | 1 nút row `period` / LOOKUP `reportPeriod`+`placeholder` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» · **cấm** Nav · sibling sudden/stat/chart/journal/inspect **Out** |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Report / `report` · DOMAIN-MAP slug `web-rmms-ph-report-period` |
| API host | `api/src/…/Domains/Report/` · cite worklogs / maintenance-work-logs · **P1 no bind** |
| BFF | Mobile.Bff catch-all proxy `report/worklogs*` · `report/maintenance-work-logs*` cite · proxy only = **yes** · **no** new BFF controller |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page Report hub placeholder meta |
| Response | ApiResponse / Report* (future Live) · CommonLib shape |
| Auth perm | future Live report read · P1 hub shell auth only |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · invent controller · sibling sudden/stat/chart/journal/inspect · ERP.* · web-bff · native · worklogs-as-định-kỳ |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse Report when Live định kỳ API exists | **cấm** invent PeriodReport* · **cấm** worklogs-as-định-kỳ |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `web-rmms-activity` · `reportPeriod`/`placeholder` | **cấm** hardcode VN · **cấm** invent reportPeriodSub |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live list datetime |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep Report (cite peer) |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T13:31:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-report-period` → **Report** / `report` |
| Rationale | Hub Báo cáo tile «Định kỳ» · nearest Live cite = GET `report/worklogs` + `report/maintenance-work-logs` (**≠** định kỳ đủ tờ) · **không** domain mới |
| Cite peers | ReportQuery worklogs · maintenance-work-logs · Mobile.Bff proxy · **cấm** bind as định kỳ P1 |
| API folder | **reuse** Report · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent PeriodReport* · ERP.* · web-bff · Live/write P1 · Nav `/dinh-ky` · worklogs-as-định-kỳ |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-report-period` | Report | `report` · P1 hub placeholder tile `period`/`reportPeriod` · Live list `/cuc/bao-cao/dinh-ky` **deferred** · cite GET `report/worklogs` + `report/maintenance-work-logs` **≠** định kỳ · **cấm** invent PeriodReport* · **cấm** bind worklogs-as-định-kỳ · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-report-period` · sibling sudden/stat/chart/journal/inspect Out |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Placeholder tile `period` / `reportPeriod` | — | — | **giữ** `data-placeholder=1` + «Chưa có màn hình.» · **cấm** Nav list P1 |
| PH-STD | alias hub-focus stub | — | — | `/web-rmms-ph-report-period` = hub focus · no list mount |
| PH-LIST / twin | — | — | — | `/cuc/bao-cao/dinh-ky` **deferred** · no fake |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | reportPeriod Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List | — | — | — | N/A P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

**none** — FormMode↔API = Placeholder hub only · **GAP-PH-REPORT-PERIOD-API** open.

### Cite only (Out P1 this slug · nearest — **cấm** bind as định kỳ)

| Method | Path | Note |
|--------|------|------|
| GET | `mobile-bff/api/v1/report/worklogs` | **cấm** cite-as-định-kỳ / bind P1 |
| GET | `mobile-bff/api/v1/report/maintenance-work-logs` | **cấm** cite-as-định-kỳ / bind P1 |
| POST/PUT/DELETE | any PeriodReport* | **Out** P1 · **cấm** invent |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy Report when Live · auth rewrite · **no** new BFF surface P1 |
| RMMS.Service.Api | existing Report — **no new** PeriodReport controller P1 |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · future reuse/extend Report when REPORT-PERIOD-API — **cấm** invent |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no parent *Json — placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub `reportPeriod`+`placeholder` |
| FIELD | N/A Live bind P1 |
| PROD | **cấm** Dev note / stub / GAP text on UI (giữ product placeholder copy) |
| UX | phone 430 · hub placeholder |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · **cấm** fake list · **cấm** worklogs-as-định-kỳ |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** tile `period`/`reportPeriod` placeholder · `data-placeholder=1` · **cấm** Nav `/dinh-ky` · sibling sudden/stat/chart/journal/inspect Out |
| PH-STD | alias hub-focus stub · **cấm** list mount P1 |
| PH-LIST | **deferred** — Dev **không** mở `/dinh-ky` P1 |
| Auth | no token → dang-nhap `next=` khi cần |
| Out | invent API · Live bind · write · ERP · web-bff · native · worklogs-as-định-kỳ · sibling Out |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (ownership Report) · Live still deferred |
| GAP-PH-REPORT-PERIOD-API | **open** → BE trước Live · **cấm** invent · **cấm** bind worklogs-as-định-kỳ @ Dev P1 |
| GAP-PH-SOURCE-FORM | **open** carry · sourceFormReady=no · non-blocking placeholder DoD |
| GAP-PH-ROUTE-ALIAS | **CLOSED Design** — hub-focus stub · Dev mount alias |
| NOTE-PEER-SIBLING / NOTE-SUBKEY / NOTE-OLD-ROUTE / NOTE-SCOPE / NOTE-PACKKIND | **CLOSED Design** |
| NOTE-MFE-FEATURE-ATTR | Dev optional meta |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-report-period` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Placeholder hub · open = REPORT-PERIOD-API + SOURCE-FORM (non-blocking placeholder DoD) |
| Screens / Pattern | PH-* · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-report-period` · prototype reviewUrl |
| APIs / FormMode↔API | none Live · cite worklogs / maintenance-work-logs ≠ định kỳ |
| TZ/XCO/SHARE | n/a / n/a / n/a |
| entity/migration | none |
| BFF vs API | Mobile proxy · reuse Report (future) |
| Open questions | GAP-PH-REPORT-PERIOD-API · GAP-PH-SOURCE-FORM (non-blocking P1 placeholder) |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | 2026.09.05.03 |
| contentHash | sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b |
| workflowVersion | 2026.09.19.02 |
| rulesVersion | 2026.11.14.4 |
