# SA — Solution — web-rmms-ph-safety-report

> Status: **confirmed** · autoApprove ON · task `task_e99e0a9a` · 2026-11-14T13:00:00.000Z  
> **Cấm** ERP.* · **cấm** invent SafetyReport* / SafetyReportController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** Live list / write P1 · **cấm** Nav list từ placeholder · **cấm** bind `report/traffic-accidents` as ATGT tờ · **cấm** nhầm Asset hub `/cuc/tai-san` tile ATGT (`web-rmms-ph-asset-atgt`).

| | |
|--|--|
| Feature | `web-rmms-ph-safety-report` |
| Title | Báo cáo An toàn giao thông |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B filter |
| domain | **Report** (`report`) · cite peer `rpt-tngt` + GET `report/traffic-accidents` (**≠** ATGT đủ tờ) · **≠** Asset `web-rmms-ph-asset-atgt` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-safety-report` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-report` |
| productRoute | hub `/cuc/atgt` · twin `/hoat-dong/atgt` · list `/cuc/atgt/bao-cao` (+ twin) **deferred** |
| hub | 1 nút row `report` / LOOKUP `safetyReport`+`safetyReportSub`+`placeholder` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» · **cấm** Nav · sibling `result` **Out** |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-report/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Report / `report` · DOMAIN-MAP slug `web-rmms-ph-safety-report` |
| API host | `api/src/…/Domains/Report/` · cite ReportQuery / traffic-accidents · **P1 no bind** |
| BFF | Mobile.Bff catch-all proxy `report/traffic-accidents*` cite · proxy only = **yes** · **no** new BFF controller |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page Safety hub placeholder meta |
| Response | ApiResponse / Report* (future Live) · CommonLib shape |
| Auth perm | future Live report read (cite peer `rpt-tngt`) · P1 hub shell auth only |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · invent controller · sibling result · Asset ATGT · ERP.* · web-bff · native |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse Report when Live ATGT API exists | **cấm** invent SafetyReport* · **cấm** traffic-accidents-as-ATGT |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `web-rmms-activity` · `safetyReport`/`safetyReportSub`/`placeholder` | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live list datetime |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep Report (cite peer) |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T13:00:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-safety-report` → **Report** / `report` |
| Rationale | Hub An toàn GT tile «Báo cáo» · nearest Live cite = peer `rpt-tngt` + GET `report/traffic-accidents` (**TNGT ≠ ATGT đủ tờ**) · **không** domain mới · **≠** Asset `web-rmms-ph-asset-atgt` |
| Cite peers | `rpt-tngt` · ReportQuery traffic-accidents · Mobile.Bff proxy · **cấm** bind as ATGT tờ P1 |
| API folder | **reuse** Report · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent SafetyReport* · ERP.* · web-bff · Live/write P1 · Nav `/bao-cao` · traffic-accidents-as-ATGT · confuse Asset ATGT |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-safety-report` | Report | `report` · P1 hub placeholder tile `report`/`safetyReport` · Live list `/cuc/atgt/bao-cao` **deferred** · cite `rpt-tngt` + GET `report/traffic-accidents` **≠** ATGT tờ · **cấm** invent SafetyReport* · **cấm** bind traffic-accidents-as-ATGT · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-safety-report` · **≠** Asset `web-rmms-ph-asset-atgt` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Placeholder tile `report` / `safetyReport`+`safetyReportSub` | — | — | **giữ** `data-placeholder=1` + dòng phụ · **cấm** Nav list P1 |
| PH-STD | alias hub-focus stub | — | — | `/web-rmms-ph-safety-report` = hub focus · no list mount |
| PH-LIST / twin | — | — | — | `/cuc/atgt/bao-cao` **deferred** · no fake |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | safetyReport Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | safetyReportSub Text RO | LOOKUP_STATIC | — | giữ sub tờ |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List | — | — | — | N/A P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

**none** — FormMode↔API = Placeholder hub only · **GAP-PH-SAFETY-REPORT-API** open.

### Cite only (Out P1 this slug · nearest — **cấm** bind as ATGT tờ)

| Method | Path | Note |
|--------|------|------|
| — | Report peer `rpt-tngt` | ownership cite only · **≠** ATGT báo cáo đủ tờ · **cấm** bind P1 |
| GET | `mobile-bff/api/v1/report/traffic-accidents` · export | **cấm** cite-as-ATGT / bind P1 · TNGT only |
| POST/PUT/DELETE | any SafetyReport* | **Out** P1 · **cấm** invent |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy Report when Live · auth rewrite · **no** new BFF surface P1 |
| RMMS.Service.Api | existing Report — **no new** SafetyReport controller P1 |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · future reuse/extend Report when SAFETY-REPORT-API — **cấm** invent |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no parent *Json — placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub `safetyReport`+`safetyReportSub`+`placeholder` |
| FIELD | N/A Live bind P1 |
| PROD | **cấm** Dev note / stub / GAP text on UI (giữ product placeholder copy) |
| UX | phone 430 · hub placeholder |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · **cấm** fake list · **cấm** traffic-accidents-as-ATGT |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** tile `report`/`safetyReport` placeholder · `data-placeholder=1` · **cấm** Nav `/bao-cao` · sibling `result` Out |
| PH-STD | alias hub-focus stub · **cấm** list mount P1 |
| PH-LIST | **deferred** — Dev **không** mở `/bao-cao` P1 |
| Auth | no token → dang-nhap `next=` khi cần |
| Out | invent API · Live bind · write · ERP · web-bff · native · traffic-accidents-as-ATGT · Asset ATGT · sibling result |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (ownership Report) · Live still deferred |
| GAP-PH-SAFETY-REPORT-API | **open** → BE trước Live · **cấm** invent · **cấm** bind traffic-accidents-as-ATGT @ Dev P1 |
| GAP-PH-ROUTE-ALIAS | **CLOSED Design** — hub-focus stub · Dev mount alias |
| NOTE-NEAR-TNGT / NOTE-MFE-FEATURE-ATTR | carry / Dev optional |
| NOTE-PEER-SIBLING / NOTE-OLD-ROUTE / NOTE-SCOPE / NOTE-PACKKIND | **CLOSED Design** |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-safety-report` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Placeholder hub · open = SAFETY-REPORT-API (non-blocking placeholder DoD) |
| Screens / Pattern | PH-* · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-safety-report` · prototype reviewUrl |
| APIs / FormMode↔API | none Live · cite rpt-tngt / traffic-accidents ≠ ATGT tờ |
| TZ/XCO/SHARE | n/a / n/a / n/a |
| entity/migration | none |
| BFF vs API | Mobile proxy · reuse Report (future) |
| Open questions | GAP-PH-SAFETY-REPORT-API (non-blocking P1 placeholder) |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | 2026.09.05.03 |
| contentHash | sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829 |
| workflowVersion | 2026.09.19.02 |
| rulesVersion | 2026.11.14.4 |
