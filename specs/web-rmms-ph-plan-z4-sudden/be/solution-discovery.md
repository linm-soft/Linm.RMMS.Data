# SA — Solution — web-rmms-ph-plan-z4-sudden

> Status: **confirmed** · autoApprove ON · task `task_7170ceda` · 2026-11-14T04:50:00.000Z  
> **Cấm** ERP.* · **cấm** invent Sudden*/DotXuat*/Zone4SuddenController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** map `workType=` literal `emergency` · **cấm** Live list / write P1 · **cấm** Nav list từ placeholder.

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z4-sudden` |
| Title | Khu Quản lý đường bộ 4 — Sửa chữa đột xuất |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B filter |
| domain | **Maintenance** (`maintenance`) · resource `work-orders` (cite only P1) · peer `web-rmms-work` / `web-rmms-ph-plan-info` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-plan-z4-sudden` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-sudden` |
| productRoute | hub `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` · list `/cuc/ke-hoach/khu-4/dot-xuat` **deferred** |
| hub | 1 nút `planZone4` × `planEmergency` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:3c044c9735c131f70c8183dab4567be3ec2211b102bbf40595b20e9d8e592b3e` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Maintenance / `maintenance` · DOMAIN-MAP slug `web-rmms-ph-plan-z4-sudden` |
| API host | `api/src/…/Domains/Maintenance/` · **reuse** `WorkOrdersController` when Live · **P1 no bind** |
| BFF | Mobile.Bff catch-all proxy `maintenance/work-orders*` · `integration/departments|org-units` cite · proxy only = **yes** · **no** new BFF controller |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page PlanHub placeholder meta |
| Response | ApiResponse / WorkOrderPagedResult (future Live) · CommonLib shape |
| Auth perm | `maintenance.work-orders.read` (future Live) · P1 hub shell auth only |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · map · invent controller · siblings zone1/2/3 / routine / periodic / planInfo · ERP.* · web-bff |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse WorkOrders / Integration when Live | **cấm** invent Sudden* / DotXuat* |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | `useFormOptions('web-rmms-activity')` LOOKUP_STATIC | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live DueAt |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep WorkOrder |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T04:50:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-plan-z4-sudden` → **Maintenance** / `maintenance` |
| Rationale | Hub Kế hoạch zone4×emergency · nearest Live (deferred) = work-orders + zone filter via Integration · **không** domain mới |
| Cite peers | `web-rmms-work` · `web-rmms-ph-plan-info` (Live list unfiltered) · Integration departments/org-units (zone) |
| API folder | **reuse** WorkOrders + Integration · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent Sudden*/DotXuat* · ERP.* · web-bff client · map literal `emergency` workType · Live/write P1 · Nav list từ placeholder |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-plan-z4-sudden` | Maintenance | `maintenance` · P1 hub placeholder planZone4×planEmergency · Live list `/khu-4/dot-xuat` **deferred** · cite `work-orders` + Integration zone · **cấm** invent Sudden* · **cấm** map literal `emergency` · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-plan-z4-sudden` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Accordion `planZone4` · Placeholder `planEmergency` | — | — | **giữ** `data-placeholder=1` + dòng phụ · **cấm** Nav list P1 |
| PH-STD | alias hub-focus stub | — | — | `/web-rmms-ph-plan-z4-sudden` = hub focus · no list mount |
| PH-LIST / twin | — | — | — | `/cuc/ke-hoach/khu-4/dot-xuat` **deferred** · no fake |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | planZone4 Accordion | LOOKUP_STATIC | — | expand only |
| Hub | planEmergency Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List / Write | — | — | — | **Out** P1 |
| Auth | login Navigate | session | — | next= |

## 3. API catalog

### Live P1: **none**

Không bind GET/POST. FormMode↔API = Placeholder hub only.

### Cite only (nearest — **không** bind P1 · **không** invent)

| Method | Path | Note |
|--------|------|------|
| GET | `mobile-bff/api/v1/maintenance/work-orders` | peer list · AllowedWorkTypes · **cấm** map literal `emergency` = tờ đột xuất |
| GET | `mobile-bff/api/v1/maintenance/work-orders/{id}` | peer detail RO |
| GET | `mobile-bff/api/v1/integration/departments` | zone code cite — GAP-PH-ZONE-CODE |
| GET | `mobile-bff/api/v1/integration/org-units` | zone code cite — GAP-PH-ZONE-CODE |
| POST/PUT/DELETE | `…/work-orders*` | write **Out** |

### Future Live (deferred — **không** mở P1 · GAP-PH-LIST-API / WORKTYPE / ZONE-CODE)

Khi mở list: reuse WorkOrders + documented workType enum (≠ literal emergency) + zone filter từ Integration mã Khu 4 — **SA re-pass** FormMode↔API trước Dev Live. **Cấm** invent DotXuatController.

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy maintenance* / integration* · auth rewrite |
| RMMS.Service.Api | existing Maintenance + Integration — **no new** Sudden controller |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **reuse** `WorkOrderEntity` / Integration dept|org (future) · P1 none |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) · skip @ Dev P1 (placeholder) |
| Persist gate | N/A placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub only |
| FIELD | N/A Live bind |
| PROD | **cấm** Dev note / stub / GAP text on UI beyond existing placeholder copy |
| UX | phone 430 · giữ placeholder UX |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** |
| CRUD | **N/A** write Out · list deferred |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** planZone4×planEmergency placeholder · **cấm** Nav list · **cấm** siblings |
| PH-STD | alias = hub-focus stub · **cấm** mount list P1 (GAP-PH-ROUTE-ALIAS) |
| Meta | optional `data-feature` / focus `planZone4Sudden` (GAP-PH-META-ATTR) · meta-only OK |
| Auth | no token → dang-nhap `next=` hub |
| Out | Live list · invent API · workType literal emergency · write · ERP · web-bff · native |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** (ownership) — Live bind deferred |
| GAP-PH-WORKTYPE | **open** → BE/SA re-pass trước Live · **cấm** map repair/inspect/emergency literal |
| GAP-PH-ZONE-CODE | **open** → Integration mã Khu 4 chưa gắn |
| GAP-PH-LIST-API | **open** → không invent · reopen khi Live |
| GAP-PH-ROUTE-ALIAS | **open** → Dev · alias hub-focus · **cấm** list mount P1 |
| GAP-PH-META-ATTR | **open** → Dev meta-only OK |
| NOTE-SIBLING | Out (zone1/2/3 / routine / periodic / planInfo) |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-plan-z4-sudden` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | hub placeholder · open = WORKTYPE/ZONE-CODE/LIST-API/ROUTE-ALIAS/META-ATTR |
| Screens / Pattern | PH-00/HUB/TWIN/STD/AUTH/PUBLIC · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-plan-z4-sudden` · prototype reviewUrl |
| APIs / FormMode↔API | **none** Live P1 · cite only work-orders + Integration |
| TZ/XCO/SHARE | n/a / n/a / n/a (P1) |
| entity/migration | none · Step 4b skip |
| BFF vs API | Mobile proxy · reuse API when Live |
| Open questions | GAPs above — **không** block placeholder DoD |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:3c044c9735c131f70c8183dab4567be3ec2211b102bbf40595b20e9d8e592b3e` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T04:50:00.000Z` · `changeScope=edit_page` · `solution_confirm=approve` · `sourceFormReady=no`
