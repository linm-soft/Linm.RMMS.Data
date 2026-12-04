# SA — Solution — web-rmms-ph-plan-z3-routine

> Status: **confirmed** · autoApprove ON · task `task_941d0519` · 2026-11-14T03:05:00.000Z  
> **Cấm** ERP.* · **cấm** invent PlanZ3* / PlanRoutine* / list controller · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** map workType repair/inspect/emergency · **cấm** Live GET bind P1 · **cấm** write P1.

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z3-routine` |
| Title | Khu Quản lý đường bộ 3 — Bảo dưỡng thường xuyên |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B |
| domain | **Maintenance** (`maintenance`) · cite resource `work-orders` · Integration cite `org-unit`/`departments` (zone) · **no Live P1** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-plan-z3-routine` = hub-focus stub |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z3-routine` |
| productRoute | hub `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` · list `/cuc/ke-hoach/khu-3/bao-duong` **deferred** |
| hub | 1 nút `planZone3` × `planRoutine` «Bảo dưỡng thường xuyên» · **giữ** `data-placeholder=1` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only · **no client call P1** |
| contentHash | `sha256:13148b7ce89971583069e65c9616ea7cddb1633755c59d6078a2aed009094bdb` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| sourceFormReady | `no` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Maintenance / `maintenance` (primary) · Integration cite for zone · DOMAIN-MAP slug **absent** → draft row below · apply when Live |
| API host | **reuse** existing Maintenance `WorkOrdersController` **when Live** · **no** new controller P1 |
| BFF | Mobile.Bff catch-all proxy · proxy only = **yes** · **no** new BFF controller · **no** MFE call P1 |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page PlanHub placeholder only |
| Response | N/A P1 (no Live bind) |
| Auth perm | shell gate · cite `maintenance.work-orders.read` **when Live** |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · Nav list · write · map · siblings zone1/2/4 · periodic · emergency · planInfo · ERP.* · web-bff |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | **cấm** web-bff base · **no** Live client P1 |
| BE | reuse WorkOrders / Integration org-units **when Live** | **cấm** invent PlanZ3* / PlanRoutine* |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | `useFormOptions('web-rmms-activity')` LOOKUP_STATIC | **cấm** hardcode VN |
| Persist | no-parent-json-field | hub placeholder — no parent *Json write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **deferred** | N/A P1 · when Live list: DueAt display RO | /review-timezone-implement | no date bind P1 |
| XCO | **deferred** | N/A P1 · when Live: get_only on detail if added | /implement-view-cross-company | no GET P1 |
| SHARE | **deferred** | N/A P1 · when Live: tenant_keep WorkOrder | /implement-shared-table | no entity touch P1 |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_deferred` · `sa_xco_gate=xco_deferred` · `sa_shared_table=share_deferred` · 2026-11-14T03:05:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-plan-z3-routine` → **Maintenance** / `maintenance` (**draft** — slug **chưa** có trên DOMAIN-MAP.md) |
| Rationale | Hub Kế hoạch «Khu 3 × Bảo dưỡng thường xuyên» · product list deferred · **không** domain mới · **không** invent controller |
| Cite peers | `web-rmms-work` (work-orders Live) · `web-rmms-ph-plan-info` (hub→list peer · **khác** slug: unfiltered) · Integration `org-unit` |
| API folder | **reuse** WorkOrders + Integration org/dept **when Live** · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent PlanZ3* · PlanRoutine* · ERP.* · web-bff client · map workType tờ · Live bind P1 · write P1 |

**DOMAIN-MAP row (draft — GAP-PH-DOMAIN-MAP open until Live apply):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-plan-z3-routine` | Maintenance | `maintenance` · P1 hub placeholder planZone3×planRoutine **no Live** · list `/cuc/ke-hoach/khu-3/bao-duong` deferred · alias `/web-rmms-ph-plan-z3-routine` hub-focus · cite `work-orders` + Integration org-units **when Live** · MFE `Linm.Web.RMMS.Mobile` · **cấm** invent PlanZ3* / list controller · **cấm** map repair/inspect/emergency |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · list columns/bind **N/A P1 deferred**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Accordion `planZone3` · Placeholder `planRoutine` | — | — | **giữ** `data-placeholder=1` · **cấm** Nav list P1 |
| hub.placeholder | Text RO «Chưa có màn hình.» | — | — | giữ dòng phụ |
| PH-LIST / twin | — | — | — | **deferred** · cấm fake rows |
| PH-STD | hub-focus stub alias | — | — | no list mount P1 |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=` hub |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | planZone3 Accordion | LOOKUP_STATIC | — | expand only |
| Hub | planRoutine Placeholder | LOOKUP_STATIC | — | **no** Live · **no** Nav |
| Hub | placeholder Text RO | static | — | giữ |
| List * | — | — | — | **Out** P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### P1 Live bind: **none**

Không đăng ký API-0x Live cho MFE P1. Cite **nearest** (read-only reference · **cấm** invent · **cấm** client call P1):

### CITE-01: GET /api/v1/maintenance/work-orders (via Mobile.Bff)

| | |
|--|--|
| Purpose | Nearest Maintenance list peer · **future** PH-LIST candidate |
| Path (BFF) | `GET mobile-bff/api/v1/maintenance/work-orders` |
| Permission | `maintenance.work-orders.read` (cite) |
| Blocker | **GAP-PH-WORKTYPE** — AllowedWorkTypes **không** khớp «Bảo dưỡng thường xuyên» tờ · **cấm** map repair/inspect/emergency |
| P1 | **no bind** |
| Form surfaces | none P1 |

### CITE-02: GET /api/v1/integration/departments | org-units (via Mobile.Bff)

| | |
|--|--|
| Purpose | Nearest zone/org cite cho «Khu 3» filter **when Live** |
| Path (BFF) | `GET mobile-bff/api/v1/integration/departments` · `…/org-units` |
| Blocker | **GAP-PH-ZONE-CODE** — chưa mã Khu 3 gắn |
| P1 | **no bind** |
| Form surfaces | none P1 |

### API invent: **cấm**

| Forbidden | Reason |
|-----------|--------|
| PlanZ3* / PlanRoutine* / BaoDuong* controller | **GAP-PH-LIST-API** · reuse only |
| New BFF controller | proxy-only |
| web-bff client from Mobile MFE | SSOT Mobile.Bff |
| ERP.* packages | DOMAIN-MAP cấm |

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · when Live: reuse `WorkOrder` (+ Integration org cite) |
| Migration | **none** · Step 4b **skip** @ SA · **skip** @ this roleOnly |
| DTO invent | **cấm** |
| Persist write | **Out** P1 |

## 5. BFF vs API

| Concern | Decision |
|---------|----------|
| Client base | Mobile.Bff `:5202` only · `VITE_MOBILE_API_URL` |
| Proxy | catch-all · **no** new BFF surface P1 |
| Web BFF | **cấm** |
| P1 traffic | **zero** Live HTTP từ hub placeholder |

## 6. Auth / public

| Surface | Decision |
|---------|----------|
| Gate | shell → `/dang-nhap?next=` hub path (`/cuc/ke-hoach` hoặc twin) |
| Public keep | `/cuc` + hotline |
| Perm Live | cite `maintenance.work-orders.read` khi mở list |

## 7. Route / alias

| Route | P1 |
|-------|----|
| `/cuc/ke-hoach` · `/hoat-dong/ke-hoach` | hub · 1 nút placeholder |
| `/cuc/ke-hoach/khu-3/bao-duong` | **deferred** · **cấm** fake list |
| `/web-rmms-ph-plan-z3-routine` | hub-focus stub · **GAP-PH-ROUTE-ALIAS** → Dev không mount list P1 |

## 8. Open GAPs (handoff TL/BE · không block SA P1)

| GAP | Owner | Note |
|-----|-------|------|
| GAP-PH-WORKTYPE | BE/data | cấm map workType tờ |
| GAP-PH-ZONE-CODE | BE/data | departments/org-units mã Khu 3 |
| GAP-PH-LIST-API | BE | không invent controller · chờ workType+zone |
| GAP-PH-DOMAIN-MAP | BE | apply draft row khi Live |
| GAP-PH-ROUTE-ALIAS | Dev | alias = hub-focus · no list P1 |
| NOTE-SIBLING | all | zone1/2/4 · periodic · emergency · planInfo Out |

## 9. Tasks for Team-Lead (ids only)

| Id | Scope | Deps |
|----|-------|------|
| T-HUB | PlanHub keep planZone3×planRoutine placeholder + LOOKUP + text RO | design confirmed |
| T-STD | alias `/web-rmms-ph-plan-z3-routine` hub-focus stub | T-HUB |
| T-AUTH | dang-nhap next= hub | T-HUB |
| T-LIST | **deferred** — blocked GAP-PH-WORKTYPE / ZONE-CODE / LIST-API | — |
| T-BE-MAP | apply DOMAIN-MAP draft when Live | T-LIST |
| T-MIG | **none** | — |

## 10. DoR / confirm

| Check | Result |
|-------|--------|
| Design confirmed + compact | PASS |
| data_analy control-hint + real-data exist | PASS · sourceFormReady=no |
| FormMode↔API documented | PASS · Placeholder · no Live |
| entity/migration | PASS · none |
| BFF vs API | PASS · Mobile.Bff · no call P1 |
| cấm invent API | PASS |
| solution_confirm | **approve** (autoApprove ON) |
| Write MFE/native @ SA | **cấm** · skip |
| Step 4b / e2e / start:std @ SA | **cấm** · skip |

## Full paths

- design compact: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/handoff/design-compact.md`
- po compact: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/handoff/po-compact.md`
- data_analy compact: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/handoff/data_analy-compact.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/STATUS.md`
