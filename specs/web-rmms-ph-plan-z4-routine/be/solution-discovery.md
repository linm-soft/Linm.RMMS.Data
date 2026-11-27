# SA — Solution — web-rmms-ph-plan-z4-routine

> Status: **confirmed** · autoApprove=ON · `2026-11-14T04:10:00.000Z` · task `task_3c3b76b9`  
> skillVersion: `2026.09.05.03` · contentHash: `sha256:c3084afe902a4b86f77c5b2cae2f72c06584b3d6cbaf79379778f68a305a94d5`  
> Prior: design/po/data_analy **confirmed** · sourceFormReady=`no`

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z4-routine` |
| Title | Khu Quản lý đường bộ 4 — Bảo dưỡng thường xuyên |
| Role | `sa` |
| changeScope | `edit_page` |
| packKind | `list` |
| Lane | `web` · MFE `Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| BFF | Mobile.Bff `:5202` only · **cấm** Web BFF client |

## 1. Verdict (P1)

**Hub placeholder only — no Live API bind · no write · no migration · no invent controller.**

- 1 nút: `hub.planZone4` × `hub.planRoutine` «Bảo dưỡng thường xuyên» · giữ `data-placeholder=1` + LOOKUP «Chưa có màn hình.»
- Product list `/cuc/ke-hoach/khu-4/bao-duong` + twin list path: **deferred** (PH-LIST Out P1)
- Alias `/web-rmms-ph-plan-z4-routine` = **hub-focus stub** (không mount list)
- Twin hub `/hoat-dong/ke-hoach`: cùng rule placeholder
- Auth: Navigate `/dang-nhap?next=` hub path · public `/cuc`+hotline giữ mở

## 2. FormMode ↔ API

| Control / zone | FormMode | API bind P1 | Notes |
|----------------|----------|-------------|-------|
| `hub.planZone4` | Accordion (LOOKUP) | **none** | expand UI only |
| `hub.planRoutine` | Placeholder | **none** | cấm Nav → list |
| `hub.placeholder` | Text RO | **none** | giữ dòng phụ |
| `list.*` | — | **N/A deferred** | cấm fake grid / invent list GET |
| `auth.gate` | Navigate | Auth redirect | next= hub |

**Live GET / Write:** none P1 · `sourceFormReady=no`.

## 3. Cite-only (nearest — không bind P1)

| Cite | Path (Mobile.Bff forward) | DOMAIN-MAP peer | Why cite-only |
|------|---------------------------|-----------------|---------------|
| Maintenance WO | `GET mobile-bff/api/v1/maintenance/work-orders` (+ `{id}` / init-data peers) | `maintenance` · `web-rmms-work` · `web-rmms-ph-plan-info` | AllowedWorkTypes ≠ tờ «Bảo dưỡng thường xuyên» Khu 4 · **GAP-PH-WORKTYPE** |
| Integration org | `GET …/integration/departments` \| `org-units` | `integration` · `org-unit` | chưa mã Khu 4 gắn route · **GAP-PH-ZONE-CODE** |

**Cấm:** invent `PlanZ4Routine*` / list controller · map `workType` → repair/inspect/emergency · Web BFF · ERP.*.

Sibling Out (NOTE-SIBLING): zone1/2/3 · periodic · emergency · planInfo (peer Live riêng — không reuse làm list Khu 4 P1).

## 4. Entity / migration

| Item | P1 |
|------|----|
| New entity / table | **none** |
| EF migration / Step 4b | **skip** |
| Seed / AllowedWorkTypes extend | **deferred** → BE khi Live (GAP-PH-WORKTYPE) |

## 5. BFF vs API

| Layer | Decision |
|-------|----------|
| Client | MFE Mobile → **Mobile.Bff only** |
| Forward | When Live: BFF forward Maintenance + Integration (no new BFF resource invent) |
| Web BFF | **cấm** |
| DOMAIN-MAP row | **GAP-PH-DOMAIN-MAP** — add feature row khi Live list; P1 không thêm Live claim |

## 6. GAP ownership (→ TL/Dev/BE; không block SA DoR)

| GAP | Owner | Rule |
|-----|-------|------|
| GAP-PH-WORKTYPE | BE | cấm map workType tờ hiện có |
| GAP-PH-ZONE-CODE | BE | departments/org-units chưa mã Khu 4 |
| GAP-PH-LIST-API | SA/BE | không invent controller; Live chỉ khi contract sẵn |
| GAP-PH-DOMAIN-MAP | SA | bổ sung row khi Live |
| GAP-PH-ROUTE-ALIAS | Dev | alias = hub-focus · **cấm** mount list P1 |
| NOTE-MFE-ATTR | Dev | optional focus attrs trên nút |

## 7. Handoff Team-Lead

- Tasks: hub placeholder keep · twin hub parity · std alias hub-focus · auth next= · **no** list route mount · **no** Live fetch · **no** write
- DoD: PLACEHOLDER visible · no Nav list · no fake data · Grid/filterBar N/A
- E2E: queued `/agent-qa*` (không chạy ở SA)

## Confirm

- `solution_confirm` = **approve** (autoApprove ON)
- DoR SA: PASS · compact → `handoff/sa-compact.md`
