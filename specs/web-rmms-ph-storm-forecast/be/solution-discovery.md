# SA — Solution — web-rmms-ph-storm-forecast

> Status: **confirmed** · autoApprove ON · task `task_cb629785` · 2026-11-14T11:30:00.000Z  
> **Cấm** ERP.* · **cấm** invent Forecast* / StormForecast* / ForecastController · **cấm** bind disasters-as-forecast · **cấm** cite `rpt-thien-tai` / Report* as Live dự báo · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / start:std @ SA · **cấm** Write MFE/native · **cấm** Web BFF client base · **cấm** Nav list từ placeholder · **cấm** đụng sibling doc/work/result.

| | |
|--|--|
| Feature | `web-rmms-ph-storm-forecast` |
| Title | Dự báo — hub placeholder |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone ≤430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B |
| domain | **Report** (`report`) · peer cite `rpt-thien-tai` (**≠** forecast Live) · hub surface Thiên tai · **cấm** invent Forecast domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-storm-forecast` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-forecast` |
| productRoute | hub `/cuc/thien-tai` · twin `/hoat-dong/thien-tai` · list `/cuc/thien-tai/du-bao` **deferred** |
| hub | 1 nút row `forecast` / LOOKUP `stormForecast`+`stormForecastSub`+`placeholder` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» · **cấm** Nav |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · no Excel) |
| peer | DOMAIN-MAP `report` / `rpt-thien-tai` cite ≠ forecast · Auth `dang-nhap` · sibling doc/work/result **Out** · peer `web-rmms-ph-storm-doc` |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Report / `report` · DOMAIN-MAP slug `web-rmms-ph-storm-forecast` |
| API host | `api/src/…/Domains/Report/` · **future** dự báo TT resource when API exists · **P1 no bind** · **cấm** invent |
| BFF | Mobile.Bff catch-all proxy · proxy only = **yes** · **no** new BFF controller P1 |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page hub placeholder meta |
| Response | future ApiResponse / Forecast* DTO — **none** P1 |
| Auth perm | P1 hub shell auth only · future Live when STORM-FORECAST-API |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · invent Forecast* · bind disasters-as-forecast · sibling doc/work/result · ERP.* · web-bff · native |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | cite Report `rpt-thien-tai` ≠ forecast · **cấm** invent Forecast* | GAP-PH-STORM-FORECAST-API open |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `stormForecast`+`stormForecastSub`+`placeholder` | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live forecast datetime |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep Report entity (cite) |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T11:30:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-storm-forecast` → **Report** / `report` |
| Rationale | Hub Thiên tai tile «Dự báo» · nearest Report peer = `rpt-thien-tai` (**≠** forecast Live) · **không** domain mới · **không** bind disasters / AiVision `predict` as dự báo · sibling doc/work/result Out |
| Cite peers | DOMAIN-MAP `report` · `rpt-thien-tai` · Auth · LOOKUP `web-rmms-activity` · peer `web-rmms-ph-storm-doc` |
| API folder | **reuse** Report when STORM-FORECAST API exists · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent Forecast* · bind disasters-as-forecast · ERP.* · web-bff · Live/write P1 · Nav `/du-bao` · đụng sibling |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred · STORM-FORECAST-API open):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-storm-forecast` | Report | `report` · P1 hub placeholder tile `forecast`/`stormForecast` · Live list `/cuc/thien-tai/du-bao` **deferred** · cite `rpt-thien-tai` **≠** forecast · **cấm** invent Forecast* · **cấm** bind disasters-as-forecast · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-storm-forecast` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred** · sourceFormReady=`no`.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone 430 |
| PH-HUB hub.forecast | Placeholder | — | — | **giữ** `data-placeholder=1` · LOOKUP stormForecast · **cấm** Nav |
| PH-HUB hub.forecastSub | Text RO | — | — | stormForecastSub giữ |
| PH-HUB hub.placeholder | Text RO | — | — | «Chưa có màn hình.» giữ |
| PH-HUB-TWIN | same if row | — | — | twin hub · **cấm** sibling |
| PH-HUB hub.doc/work/result | — | — | — | **OUT** sibling |
| PH-LIST / twin | — | — | — | `/du-bao` **deferred** · no fake |
| PH-STD | alias hub-focus | — | — | `/web-rmms-ph-storm-forecast` = hub stub · Design CLOSED |
| PH-AUTH auth.gate | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | stormForecast Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | stormForecastSub Text RO | LOOKUP_STATIC | — | giữ sub |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List | — | — | — | N/A P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

**none** — FormMode↔API = Placeholder hub only · **GAP-PH-STORM-FORECAST-API** open.

### Cite only (Out P1 this slug · nearest — **cấm** bind as forecast)

| Method | Path | Note |
|--------|------|------|
| — | Report peer `rpt-thien-tai` | ownership cite only · **≠** forecast Live · **cấm** bind P1 |
| — | disasters* / AiVision `predict` | **cấm** cite-as-forecast |
| POST/PUT/DELETE | any Forecast* | **Out** P1 · **cấm** invent |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy Report when Live · auth rewrite · **no** new BFF surface P1 |
| RMMS.Service.Api | existing Report — **no new** Forecast controller P1 |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · future reuse/extend Report when STORM-FORECAST-API — **cấm** invent |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no parent *Json — placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub `stormForecast`+`stormForecastSub`+`placeholder` |
| FIELD | N/A Live bind P1 |
| PROD | **cấm** Dev note / stub / GAP text on UI (giữ product placeholder copy) |
| UX | phone 430 · hub placeholder |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · **cấm** fake list · **cấm** disasters-as-forecast |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** tile `forecast`/`stormForecast` placeholder · `data-placeholder=1` · **cấm** Nav `/du-bao` · sibling Out |
| PH-STD | alias hub-focus stub · **cấm** list mount P1 |
| PH-LIST | **deferred** — Dev **không** mở `/du-bao` P1 |
| Auth | no token → dang-nhap `next=` khi cần |
| Out | invent API · Live bind · write · ERP · web-bff · native · disasters-as-forecast · sibling doc/work/result |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (ownership Report) · Live still deferred |
| GAP-PH-STORM-FORECAST-API | **open** → BE trước Live · **cấm** invent · **cấm** bind disasters-as-forecast @ Dev P1 |
| GAP-PH-ROUTE-ALIAS | **CLOSED Design** — hub-focus stub · Dev mount alias |
| NOTE-PEER-SIBLING / NOTE-OLD-ROUTE / NOTE-SCOPE | **CLOSED Design** |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-storm-forecast` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Placeholder hub · open = STORM-FORECAST-API (non-blocking placeholder DoD) |
| Screens / Pattern | PH-* · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-storm-forecast` · prototype reviewUrl |
| APIs / FormMode↔API | none Live · cite rpt-thien-tai ≠ forecast |
| TZ/XCO/SHARE | n/a / n/a / n/a |
| entity/migration | none |
| BFF vs API | Mobile proxy · reuse Report (future) |
| Open questions | GAP-PH-STORM-FORECAST-API (non-blocking P1 placeholder) |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | 2026.09.05.03 |
| contentHash | sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032 |
| writtenAt | 2026-11-14T11:30:00.000Z |
| solution_confirm | approve |
