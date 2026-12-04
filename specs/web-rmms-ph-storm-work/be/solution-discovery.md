# SA — Solution — web-rmms-ph-storm-work

> Status: **confirmed** · autoApprove ON · task `task_4dc80685` · 2026-11-14T12:05:00.000Z  
> **Cấm** ERP.* · **cấm** invent StormWork* / StormWorkController · **cấm** bind disasters-as-storm-work · **cấm** cite `rpt-thien-tai` / Report* as Live ứng phó · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / start:std @ SA · **cấm** Write MFE/native · **cấm** Web BFF client base · **cấm** Nav list từ placeholder · **cấm** đụng sibling doc/forecast/result.

| | |
|--|--|
| Feature | `web-rmms-ph-storm-work` |
| Title | Hoạt động — hub placeholder |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone ≤430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B |
| domain | **Report** (`report`) · peer cite `rpt-thien-tai` (**≠** storm-work Live) · hub surface Thiên tai · **cấm** invent StormWork domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-storm-work` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-work` |
| productRoute | hub `/cuc/thien-tai` · twin `/hoat-dong/thien-tai` · list `/cuc/thien-tai/ung-pho` **deferred** |
| hub | 1 nút row `work` / LOOKUP `stormWork`+`stormWorkSub`+`placeholder` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» · **cấm** Nav |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · no Excel) |
| peer | DOMAIN-MAP `report` / `rpt-thien-tai` cite ≠ storm-work · Auth `dang-nhap` · sibling doc/forecast/result **Out** · peer `web-rmms-ph-storm-doc` · `web-rmms-ph-storm-forecast` |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Report / `report` · DOMAIN-MAP slug `web-rmms-ph-storm-work` |
| API host | `api/src/…/Domains/Report/` · **future** hoạt động ứng phó resource when API exists · **P1 no bind** · **cấm** invent |
| BFF | Mobile.Bff catch-all proxy · proxy only = **yes** · **no** new BFF controller P1 |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page hub placeholder meta |
| Response | future ApiResponse / StormWork* DTO — **none** P1 |
| Auth perm | P1 hub shell auth only · future Live when STORM-WORK-API |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · invent StormWork* · bind disasters-as-storm-work · sibling doc/forecast/result · ERP.* · web-bff · native |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | cite Report `rpt-thien-tai` ≠ storm-work · **cấm** invent StormWork* | GAP-PH-STORM-WORK-API open |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `stormWork`+`stormWorkSub`+`placeholder` | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live storm-work datetime |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep Report entity (cite) |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T12:05:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-storm-work` → **Report** / `report` |
| Rationale | Hub Thiên tai tile «Hoạt động» · nearest Report peer = `rpt-thien-tai` (**≠** storm-work Live) · **không** domain mới · **không** bind disasters / Maintenance work-orders as ứng phó · sibling doc/forecast/result Out |
| Cite peers | DOMAIN-MAP `report` · `rpt-thien-tai` · Auth · LOOKUP `web-rmms-activity` · peer `web-rmms-ph-storm-doc` · `web-rmms-ph-storm-forecast` |
| API folder | **reuse** Report when STORM-WORK API exists · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent StormWork* · bind disasters-as-storm-work · ERP.* · web-bff · Live/write P1 · Nav `/ung-pho` · đụng sibling |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred · STORM-WORK-API open):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-storm-work` | Report | `report` · P1 hub placeholder tile `work`/`stormWork` · Live list `/cuc/thien-tai/ung-pho` **deferred** · cite `rpt-thien-tai` **≠** storm-work · **cấm** invent StormWork* · **cấm** bind disasters-as-storm-work · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-storm-work` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred** · sourceFormReady=`no`.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone 430 |
| PH-HUB hub.work | Placeholder | — | — | **giữ** `data-placeholder=1` · LOOKUP stormWork · **cấm** Nav |
| PH-HUB hub.workSub | Text RO | — | — | stormWorkSub giữ |
| PH-HUB hub.placeholder | Text RO | — | — | «Chưa có màn hình.» giữ |
| PH-HUB-TWIN | same if row | — | — | twin hub · **cấm** sibling |
| PH-HUB hub.doc/forecast/result | — | — | — | **OUT** sibling |
| PH-LIST / twin | — | — | — | `/ung-pho` **deferred** · no fake |
| PH-STD | alias hub-focus | — | — | `/web-rmms-ph-storm-work` = hub stub · Design CLOSED |
| PH-AUTH auth.gate | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | stormWork Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | stormWorkSub Text RO | LOOKUP_STATIC | — | giữ sub |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List | — | — | — | N/A P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

**none** — FormMode↔API = Placeholder hub only · **GAP-PH-STORM-WORK-API** open.

### Cite only (Out P1 this slug · nearest — **cấm** bind as storm-work)

| Method | Path | Note |
|--------|------|------|
| — | Report peer `rpt-thien-tai` | ownership cite only · **≠** storm-work Live · **cấm** bind P1 |
| — | GET `api/v1/report/disasters` · mobile-bff proxy | **cấm** cite-as-storm-work / bind P1 |
| — | Maintenance `work-orders` | **cấm** map as ứng phó thiên tai |
| POST/PUT/DELETE | any StormWork* | **Out** P1 · **cấm** invent |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy Report when Live · auth rewrite · **no** new BFF surface P1 |
| RMMS.Service.Api | existing Report — **no new** StormWork controller P1 |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · future reuse/extend Report when STORM-WORK-API — **cấm** invent |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no parent *Json — placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub `stormWork`+`stormWorkSub`+`placeholder` |
| FIELD | N/A Live bind P1 |
| PROD | **cấm** Dev note / stub / GAP text on UI (giữ product placeholder copy) |
| UX | phone 430 · hub placeholder |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · **cấm** fake list · **cấm** disasters-as-storm-work |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** tile `work`/`stormWork` placeholder · `data-placeholder=1` · **cấm** Nav `/ung-pho` · sibling Out |
| PH-STD | alias hub-focus stub · **cấm** list mount P1 |
| PH-LIST | **deferred** — Dev **không** mở `/ung-pho` P1 |
| Auth | no token → dang-nhap `next=` khi cần |
| Out | invent API · Live bind · write · ERP · web-bff · native · disasters-as-storm-work · sibling doc/forecast/result |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (ownership Report) · Live still deferred |
| GAP-PH-STORM-WORK-API | **open** → BE trước Live · **cấm** invent · **cấm** bind disasters-as-storm-work @ Dev P1 |
| GAP-PH-ROUTE-ALIAS | **CLOSED Design** — hub-focus stub · Dev mount alias |
| NOTE-NEAR-DISASTERS / NOTE-LABEL-SHEET / NOTE-MFE-FEATURE-ATTR | carry / Dev optional |
| NOTE-PEER-SIBLING / NOTE-OLD-ROUTE / NOTE-SCOPE | **CLOSED Design** |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-storm-work` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Placeholder hub · open = STORM-WORK-API (non-blocking placeholder DoD) |
| Screens / Pattern | PH-* · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-storm-work` · prototype reviewUrl |
| APIs / FormMode↔API | none Live · cite rpt-thien-tai ≠ storm-work |
| TZ/XCO/SHARE | n/a / n/a / n/a |
| entity/migration | none |
| BFF vs API | Mobile proxy · reuse Report (future) |
| Open questions | GAP-PH-STORM-WORK-API (non-blocking P1 placeholder) |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | 2026.09.05.03 |
| contentHash | sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631 |
| writtenAt | 2026-11-14T12:05:00.000Z |
| solution_confirm | approve |
