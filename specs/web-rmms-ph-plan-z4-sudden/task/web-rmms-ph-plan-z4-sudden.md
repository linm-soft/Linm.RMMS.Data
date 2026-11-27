# Task pack — web-rmms-ph-plan-z4-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z4-sudden` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B |
| lane | `web` · MFE `Linm.Web.RMMS.Mobile` |
| be | `Linm.RMMS.WebService` · BFF Mobile `:5202` · **cấm ERP.*** · **cấm** Web BFF |
| contentHash | `sha256:3c044c9735c131f70c8183dab4567be3ec2211b102bbf40595b20e9d8e592b3e` |
| sourceFormReady | `no` |
| skillVersion | `2026.09.05.03` |
| writtenAt | `2026-11-14T04:55:00.000Z` |
| role | `team_lead` |
| taskId | `task_78cbeb2a` |
| autoApprove | ON |
| e2eQa | queued → `/agent-qa*` only |
| mfeStdRoute | `/web-rmms-ph-plan-z4-sudden` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-sudden` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-sudden/ui/prototype/index.html` |

## Scope (P1 DoD)

- **1 nút:** `planZone4` × `planEmergency` («Sửa chữa đột xuất») trên hub `/cuc/ke-hoach` (+ twin `/hoat-dong/ke-hoach` nếu cùng `PlanHubPage`).
- **Giữ** `data-placeholder=1` + LOOKUP placeholder text («Chưa có màn hình.») · **cấm** Nav / list mount P1.
- Alias std `/web-rmms-ph-plan-z4-sudden` = **hub-focus stub** (không fake list).
- Live GET/Write: **none P1** · cite only (không bind).
- Meta-only OK: `data-feature` / focus `planZone4Sudden` · **cấm** Nav.
- Auth `next=` · public `/cuc`+hotline **giữ**.
- DOMAIN-MAP ownership Maintenance **closed** @ SA · Live bind vẫn deferred.

## Out of scope (P1)

- Product list `/cuc/ke-hoach/khu-4/dot-xuat` · twin list · invent Zone4Sudden* / list API.
- Map `workType` literal `emergency` (bẫy) · siblings zone1/2/3 · z4 routine/periodic · planInfo.
- ERP.* · Web BFF · Step 4b / migration · e2e (QA only).

## route_confirm

| Field | Value |
|-------|-------|
| action | confirm |
| mfeStdRoute | `/web-rmms-ph-plan-z4-sudden` |
| productHub | `/cuc/ke-hoach` |
| productHubTwin | `/hoat-dong/ke-hoach` |
| productList | `/cuc/ke-hoach/khu-4/dot-xuat` · **deferred** · **cấm** mount P1 |
| stdBehavior | hub-focus stub · expand/focus zone4×emergency placeholder · no list page |
| notes | GAP-PH-ROUTE-ALIAS → Dev hub-focus only |

## Tasks

### T-01 — Hub keep placeholder (planZone4 × planEmergency)

| Field | Value |
|-------|-------|
| page | `PlanHubPage` (hub + twin nếu cùng file) |
| role | `dev` |
| deps | — |
| priority | P1 |
| zones | PH-HUB · PH-HUB-TWIN · hub.planZone4 · hub.planEmergency · hub.placeholder |

**Do**
- Ensure accordion `planZone4` + child `planEmergency` exists (LOOKUP `web-rmms-activity`).
- **Giữ** `data-placeholder=1` trên emergency row · giữ dòng phụ placeholder RO.
- Tap placeholder = **no navigate** · **cấm** alert · **cấm** siblings edit.
- Leave dirty: N/A.

**Done when**
- UI giữ placeholder đúng 1 nút zone4×emergency; không Nav list.

---

### T-02 — Std alias hub-focus + meta

| Field | Value |
|-------|-------|
| page | std route `/web-rmms-ph-plan-z4-sudden` · hub meta |
| role | `dev` |
| deps | T-01 |
| priority | P1 |
| zones | PH-STD · GAP-PH-META-ATTR · GAP-PH-ROUTE-ALIAS |

**Do**
- Wire/confirm `mfeStdRoute` → hub-focus stub (focus accordion zone4 + emergency placeholder) · **không** mount list.
- Meta-only: `data-feature` / focus attr cho `planZone4Sudden` (hoặc tương đương SSOT) · **cấm** Nav side-effect.
- `devRoutes` / shell chỉ alias hub — **cấm** fake `/khu-4/dot-xuat` P1.

**Done when**
- `http://localhost:9301/web-rmms-ph-plan-z4-sudden` mở hub-focus; meta gắn; no list page.

---

### T-03 — Auth + public keep

| Field | Value |
|-------|-------|
| page | auth gate · public shell |
| role | `dev` |
| deps | T-01 |
| priority | P1 |
| zones | PH-AUTH · PH-PUBLIC · auth.gate · public.keep |

**Do**
- Protected hub: login `/dang-nhap?next=` về hub path.
- Public `/cuc` + hotline **giữ mở** (không regress).

**Done when**
- Auth redirect next= đúng; public không bị khóa nhầm.

---

### T-04 — No Live bind (cite-only guard)

| Field | Value |
|-------|-------|
| page | services / hub |
| role | `dev` |
| deps | T-01 |
| priority | P1 |
| zones | API cite |

**Do**
- **Không** gọi Live GET/Write cho feature này P1.
- Cite-only (docs/comments OK): `GET mobile-bff/api/v1/maintenance/work-orders` · `integration/departments|org-units` · **cấm** bind.
- **Cấm** map `workType=emergency` · **cấm** invent list controller · **cấm** ERP.*.

**Done when**
- Không có HTTP bind mới cho zone4 sudden; placeholder-only.

---

## API / FormMode

| Mode | API | P1 |
|------|-----|----|
| Placeholder hub | — | **only** |
| Live GET list | — | none · deferred |
| Write | — | none |
| entity/migration | — | none · Step 4b skip |

## QA focus (queued — không chạy ở TL/Dev e2e)

- Placeholder còn · tap no Nav.
- Std URL hub-focus · no list.
- Auth next= · public keep.
- Không regress siblings.

## Prior artifacts

- data_analy: `handoff/data_analy-compact.md` · `_data-analy/features/web-rmms-ph-plan-z4-sudden-control-hint.md` · `…-real-data.md`
- po: `po/requirement.md` · `handoff/po-compact.md`
- design: `ui/design.md` · `ui/prototype/index.html` · `handoff/design-compact.md`
- sa: `be/solution-discovery.md` · `handoff/sa-compact.md`

## Open → Dev / BE later

- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API → BE when Live · giữ placeholder
- GAP-PH-DOMAIN-MAP ownership closed @ SA · reopen Live bind khi Live
- GAP-PH-ROUTE-ALIAS · META-ATTR → covered T-02

## Handoff next

- role: `dev` · artifact `implement/web-rmms-ph-plan-z4-sudden.md`
- compact: `handoff/team_lead-compact.md`
- **cấm** e2e / `yarn start:std` ở Dev (QA only)
