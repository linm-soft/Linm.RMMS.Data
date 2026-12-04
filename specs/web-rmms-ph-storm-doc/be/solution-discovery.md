# SA — Solution — web-rmms-ph-storm-doc

> Status: **confirmed** · autoApprove ON · task `task_32aa64e9` · 2026-11-14T11:00:00.000Z  
> **Cấm** ERP.* · **cấm** invent StormDoc* / StormDocController · **cấm** bind `GET report/official-docs` as storm-doc · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / start:std @ SA · **cấm** Write MFE/native · **cấm** Web BFF client base · **cấm** Nav list từ placeholder · **cấm** đụng sibling forecast/work/result.

| | |
|--|--|
| Feature | `web-rmms-ph-storm-doc` |
| Title | Văn bản chỉ đạo — hub placeholder |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone ≤430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B |
| domain | **Report** (`report`) · cite `official-docs` (**≠** storm-doc) · hub surface Thiên tai · **cấm** invent StormDoc domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-storm-doc` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-doc` |
| productRoute | hub `/cuc/thien-tai` · twin `/hoat-dong/thien-tai` · list `/cuc/thien-tai/van-ban` **deferred** |
| hub | 1 nút row `doc` / LOOKUP `stormDoc`+`stormDocSub`+`placeholder` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» · **cấm** Nav |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · no Excel) |
| peer | DOMAIN-MAP `report` / `official-docs` cite ≠ storm-doc · Auth `dang-nhap` · sibling forecast/work/result **Out** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Report / `report` · DOMAIN-MAP slug `web-rmms-ph-storm-doc` |
| API host | `api/src/…/Domains/Report/` · **future** VB chỉ đạo TT resource when API exists · **P1 no bind** · **cấm** invent |
| BFF | Mobile.Bff catch-all proxy · proxy only = **yes** · **no** new BFF controller P1 |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page hub placeholder meta |
| Response | future ApiResponse / Report* storm-doc DTO — **none** P1 |
| Auth perm | P1 hub shell auth only · future Live when STORM-DOC-API |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · invent StormDoc* · bind official-docs-as-storm-doc · sibling forecast/work/result · ERP.* · web-bff · native |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | cite Report `official-docs` ≠ storm-doc · **cấm** invent StormDoc* | GAP-PH-STORM-DOC-API open |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `stormDoc`+`stormDocSub`+`placeholder` | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live storm-doc datetime |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep Report entity (cite) |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T11:00:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-storm-doc` → **Report** / `report` |
| Rationale | Hub Thiên tai tile «Văn bản chỉ đạo» · nearest cite = `report/official-docs` (**≠** storm-doc surface) · **không** domain mới · **không** reuse official-docs as VB chỉ đạo TT · sibling forecast/work/result Out |
| Cite peers | DOMAIN-MAP `report` · `official-docs` · Auth · LOOKUP `web-rmms-activity` · peer `rpt-thien-tai` (report cite only) |
| API folder | **reuse** Report when STORM-DOC API exists · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent StormDoc* · bind official-docs as storm-doc · ERP.* · web-bff · Live/write P1 · Nav `/van-ban` · đụng sibling |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred · STORM-DOC-API open):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-storm-doc` | Report | `report` · P1 hub placeholder tile `doc`/`stormDoc` · Live list `/cuc/thien-tai/van-ban` **deferred** · cite `official-docs` **≠** storm-doc · **cấm** invent StormDoc* · **cấm** bind official-docs-as-storm-doc · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-storm-doc` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred** · sourceFormReady=`no`.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone 430 |
| PH-HUB hub.doc | Placeholder | — | — | **giữ** `data-placeholder=1` · LOOKUP stormDoc · **cấm** Nav |
| PH-HUB hub.docSub | Text RO | — | — | stormDocSub giữ |
| PH-HUB hub.placeholder | Text RO | — | — | «Chưa có màn hình.» giữ |
| PH-HUB-TWIN | same if row | — | — | twin hub · **cấm** sibling |
| PH-HUB hub.forecast/work/result | — | — | — | **OUT** sibling |
| PH-LIST / twin | — | — | — | `/van-ban` **deferred** · no fake |
| PH-STD | alias hub-focus | — | — | `/web-rmms-ph-storm-doc` = hub stub · Design CLOSED |
| PH-AUTH auth.gate | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | stormDoc Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | stormDocSub Text RO | LOOKUP_STATIC | — | giữ sub |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List | — | — | — | N/A P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

**none** — FormMode↔API = Placeholder hub only · **GAP-PH-STORM-DOC-API** open.

### Cite only (Out P1 this slug · nearest — **cấm** bind as storm-doc)

| Method | Path | Note |
|--------|------|------|
| GET | `mobile-bff/api/v1/report/official-docs` | nearest Report cite · **≠** storm-doc · **cấm** bind P1 |
| GET | `web-bff/api/v1/report/official-docs` | cite only · **not** Mobile client |
| POST/PUT/DELETE | any StormDoc* / official-docs* | **Out** P1 · **cấm** invent |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy Report when Live · auth rewrite · **no** new BFF surface P1 |
| RMMS.Service.Api | existing Report — **no new** StormDoc controller P1 |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · future reuse/extend Report when STORM-DOC-API — **cấm** invent |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no parent *Json — placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub `stormDoc`+`stormDocSub`+`placeholder` |
| FIELD | N/A Live bind P1 |
| PROD | **cấm** Dev note / stub / GAP text on UI (giữ product placeholder copy) |
| UX | phone 430 · hub placeholder |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · **cấm** fake list · **cấm** official-docs-as-storm-doc |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** tile `doc`/`stormDoc` placeholder · `data-placeholder=1` · **cấm** Nav `/van-ban` · sibling Out |
| PH-STD | alias hub-focus stub · **cấm** list mount P1 |
| PH-LIST | **deferred** — Dev **không** mở `/van-ban` P1 |
| Auth | no token → dang-nhap `next=` khi cần |
| Out | invent API · Live bind · write · ERP · web-bff · native · official-docs-as-storm-doc · sibling forecast/work/result |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (ownership Report) · Live still deferred |
| GAP-PH-STORM-DOC-API | **open** → BE trước Live · **cấm** invent · **cấm** bind official-docs-as-storm-doc @ Dev P1 |
| GAP-PH-ROUTE-ALIAS | **CLOSED Design** — hub-focus stub · Dev mount alias |
| NOTE-PEER-SIBLING / NOTE-NEAR-OFFICIAL / NOTE-OLD-ROUTE / NOTE-SCOPE | **CLOSED Design** |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-storm-doc` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Placeholder hub · open = STORM-DOC-API (non-blocking placeholder DoD) |
| Screens / Pattern | PH-* · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-storm-doc` · prototype reviewUrl |
| APIs / FormMode↔API | none Live · cite official-docs ≠ storm-doc |
| TZ/XCO/SHARE | n/a / n/a / n/a |
| entity/migration | none |
| BFF vs API | Mobile proxy · reuse Report (future) |
| Open questions | GAP-PH-STORM-DOC-API (non-blocking P1 placeholder) |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | 2026.09.05.03 |
| contentHash | sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de |
| writtenAt | 2026-11-14T11:00:00.000Z |
| solution_confirm | approve |
