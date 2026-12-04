# SA — Solution — web-rmms-ph-safety-result

> Status: **confirmed** · autoApprove ON · task `task_e2db90e2` · 2026-11-14T13:10:00.000Z  
> **Cấm** ERP.* · **cấm** invent SafetyResult* / SafetyResultController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** Live list / write P1 · **cấm** Nav list từ placeholder · **cấm** bind `incident/incidents` as ATGT-result · **cấm** nhầm Asset hub `/cuc/tai-san` tile ATGT (`web-rmms-ph-asset-atgt`) · sibling `report` **Out**.

| | |
|--|--|
| Feature | `web-rmms-ph-safety-result` |
| Title | Kết quả xử lý ATGT |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B filter |
| domain | **Incident** (`incident`) · cite peer `web-rmms-field-reflect` / `web-rmms-incident` + GET `incident/incidents` (**≠** kết quả xử lý ATGT) · **≠** Asset `web-rmms-ph-asset-atgt` · **≠** sibling Report `web-rmms-ph-safety-report` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-safety-result` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-result` |
| productRoute | hub `/cuc/atgt` · twin `/hoat-dong/atgt` · list `/cuc/atgt/ket-qua` (+ twin) **deferred** |
| hub | 1 nút row `result` / LOOKUP `safetyResult`+`safetyResultSub`+`placeholder` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» · **cấm** Nav · sibling `report` **Out** |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Incident / `incident` · DOMAIN-MAP slug `web-rmms-ph-safety-result` |
| API host | `api/src/…/Domains/Incident/` · cite incidents · **P1 no bind** |
| BFF | Mobile.Bff catch-all proxy `incident/incidents*` cite · proxy only = **yes** · **no** new BFF controller |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page Safety hub placeholder meta |
| Response | ApiResponse / Incident* (future Live) · CommonLib shape |
| Auth perm | future Live incident/ATGT-result read · P1 hub shell auth only |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · invent controller · sibling report · Asset ATGT · ERP.* · web-bff · native |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse Incident when Live ATGT-result API exists | **cấm** invent SafetyResult* · **cấm** incidents-as-ATGT-result |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `web-rmms-activity` · `safetyResult`/`safetyResultSub`/`placeholder` | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live list datetime |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep Incident (cite peer) |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T13:10:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-safety-result` → **Incident** / `incident` |
| Rationale | Hub An toàn GT tile «Kết quả xử lý» · nearest Live cite = Incident GET `incident/incidents` + peers field-reflect/incident (**≠** ATGT-result đủ tờ) · **không** domain mới · **≠** Asset `web-rmms-ph-asset-atgt` · **≠** sibling Report `web-rmms-ph-safety-report` |
| Cite peers | `web-rmms-field-reflect` · `web-rmms-incident` · GET `incident/incidents` · Mobile.Bff proxy · **cấm** bind as ATGT-result P1 |
| API folder | **reuse** Incident · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent SafetyResult* · ERP.* · web-bff · Live/write P1 · Nav `/ket-qua` · incidents-as-ATGT-result · confuse Asset ATGT · sibling report |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-safety-result` | Incident | `incident` · P1 hub placeholder tile `result`/`safetyResult` · Live list `/cuc/atgt/ket-qua` **deferred** · cite GET `incident/incidents` + peers field-reflect/incident **≠** ATGT-result · **cấm** invent SafetyResult* · **cấm** bind incidents-as-ATGT-result · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-safety-result` · **≠** Asset `web-rmms-ph-asset-atgt` · sibling report Out |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Placeholder tile `result` / `safetyResult`+`safetyResultSub` | — | — | **giữ** `data-placeholder=1` + dòng phụ · **cấm** Nav list P1 |
| PH-STD | alias hub-focus stub | — | — | `/web-rmms-ph-safety-result` = hub focus · no list mount |
| PH-LIST / twin | — | — | — | `/cuc/atgt/ket-qua` **deferred** · no fake |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | safetyResult Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | safetyResultSub Text RO | LOOKUP_STATIC | — | giữ sub tờ |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List | — | — | — | N/A P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

**none** — FormMode↔API = Placeholder hub only · **GAP-PH-SAFETY-RESULT-API** open.

### Cite only (Out P1 this slug · nearest — **cấm** bind as ATGT-result)

| Method | Path | Note |
|--------|------|------|
| GET | `mobile-bff/api/v1/incident/incidents` | ownership cite only · **≠** ATGT-result · **cấm** bind P1 |
| — | peers `web-rmms-field-reflect` / `web-rmms-incident` | cite only · **cấm** bind as kết quả ATGT |
| POST/PUT/DELETE | any SafetyResult* | **Out** P1 · **cấm** invent |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy Incident when Live · auth rewrite · **no** new BFF surface P1 |
| RMMS.Service.Api | existing Incident — **no new** SafetyResult controller P1 |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · future reuse/extend Incident when SAFETY-RESULT-API — **cấm** invent |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no parent *Json — placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub `safetyResult`+`safetyResultSub`+`placeholder` |
| FIELD | N/A Live bind P1 |
| PROD | **cấm** Dev note / stub / GAP text on UI (giữ product placeholder copy) |
| UX | phone 430 · hub placeholder |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · **cấm** fake list · **cấm** incidents-as-ATGT-result |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** tile `result`/`safetyResult` placeholder · `data-placeholder=1` · **cấm** Nav `/ket-qua` · sibling `report` Out · **NOTE-MFE-ROW-MISSING** → Dev add row if missing |
| PH-STD | alias hub-focus stub · **cấm** list mount P1 |
| PH-LIST | **deferred** — Dev **không** mở `/ket-qua` P1 |
| Auth | no token → dang-nhap `next=` khi cần |
| Out | invent API · Live bind · write · ERP · web-bff · native · incidents-as-ATGT-result · Asset ATGT · sibling report |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (ownership Incident) · Live still deferred |
| GAP-PH-SAFETY-RESULT-API | **open** → BE trước Live · **cấm** invent · **cấm** bind incidents-as-ATGT-result @ Dev P1 |
| GAP-PH-ROUTE-ALIAS | **CLOSED Design** — hub-focus stub · Dev mount alias |
| NOTE-MFE-ROW-MISSING | → Dev P1 add row `result` + optional focus map |
| NOTE-PEER-SIBLING / NOTE-NEAR-INCIDENT / NOTE-OLD-ROUTE / NOTE-SCOPE / NOTE-LABEL-SHEET | **CLOSED Design** |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-safety-result` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Placeholder hub · open = SAFETY-RESULT-API (non-blocking placeholder DoD) |
| Screens / Pattern | PH-* · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-safety-result` · prototype reviewUrl |
| APIs / FormMode↔API | none Live · cite incident/incidents ≠ ATGT-result |
| TZ/XCO/SHARE | n/a / n/a / n/a |
| entity/migration | none |
| BFF vs API | Mobile proxy · reuse Incident (future) |
| Open questions | GAP-PH-SAFETY-RESULT-API (non-blocking P1 placeholder) · NOTE-MFE-ROW-MISSING → Dev |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | 2026.09.05.03 |
| contentHash | sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c |
| workflowVersion | 2026.09.19.02 |
| rulesVersion | 2026.11.14.4 |
