# Data-analy — real-data bind — web-rmms-ph-plan-z2-periodic

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z2-periodic` |
| title | Khu 2 — Sửa chữa định kỳ — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_9f197bff` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/maintenance/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-periodic` |
| productRoute | hub `/cuc/ke-hoach` · list `/cuc/ke-hoach/khu-2/dinh-ky` **deferred** |
| twinRoutes | hub `/hoat-dong/ke-hoach` · list twin **deferred** |
| domain | cite Maintenance `work-orders` · Integration `departments`/`org-units` · **cấm** invent PlanZ2Periodic* |
| contentHash | `sha256:84c0946aec529718b474b78e1543ebf5338afe19001a2815ed8af1ffe42804b3` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T02:10:45.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/ke-hoach` + twin `/hoat-dong/ke-hoach` kid `planZone2`×`planPeriodic` **giữ** placeholder + nhãn LOOKUP | Nav → list · mount `/khu-2/dinh-ky` · map `workType` · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest APIs as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling placeholders |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-plan-z2-periodic.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Kế hoạch · plan-z2…periodic = GAP | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-plan-z2-periodic` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `PlanHubPage.tsx` · LOOKUP `planZone2`/`planPeriodic`/`placeholder` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api-near` | `GET api/v1/maintenance/work-orders?workType=` · AllowedWorkTypes repair/inspect/emergency | — | **không** khớp nhãn tờ |
| `api-catalog-near` | `GET integration/departments` · `GET integration/org-units` | — | chưa mã Khu 2 |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** dùng work-orders bind trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/maintenance` | — | **cấm** dùng trên MFE này |
| `domain-map` | Maintenance · Integration · peer `web-rmms-work` | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `web-rmms-ph-plan-z2-routine` · `web-rmms-ph-plan-z1-periodic` sibling GAP · `web-rmms-ph-plan-info` Live unfiltered · **khác scope** | — | không copy bind |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`planZone2` · `planPeriodic` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.planZone2 | planZone2 | Accordion | LOOKUP_STATIC | — | expand only | yes | n/a |
| hub.planPeriodic | planPeriodic | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** `GET …/maintenance/work-orders?workType=repair|inspect|emergency` như bind tờ · invent PlanZ2Periodic domain · ERP.* · Web BFF · mock list · write APIs.

**Nearest (cite only — không bind):**  
- `GET mobile-bff/api/v1/maintenance/work-orders` (AllowedWorkTypes ≠ tờ)  
- `GET mobile-bff/api/v1/integration/departments` · `…/org-units` (chưa mã khu)

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `planZone2`/`planPeriodic`/`placeholder` | hardcode VN mới |
| work-orders (near) | `GET …/maintenance/work-orders` | Maintenance WorkOrder | bind Live / filter workType trên slug |
| zone catalog (near) | `GET …/integration/departments` · `org-units` | Integration | giả mã Khu 2 |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút | PASS (doc) |
| Giữ placeholder + nhãn tờ | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/ke-hoach` | PASS same `PlanHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | Placeholder DoD · no Live list · no demo · 1 nút · GAP workType/zone |
| Design | zones PH-* · reviewUrl hub card · **cấm** fake list data |
| SA | không invent controller · DOMAIN-MAP khi API sẵn |
| Dev | **không** wire Nav/list · không sibling placeholders |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:84c0946aec529718b474b78e1543ebf5338afe19001a2815ed8af1ffe42804b3` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T02:10:45.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
