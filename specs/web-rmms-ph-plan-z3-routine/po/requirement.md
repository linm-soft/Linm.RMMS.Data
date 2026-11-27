# PO — requirement — web-rmms-ph-plan-z3-routine

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z3-routine` |
| title | Khu Quản lý đường bộ 3 — Bảo dưỡng thường xuyên |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:13148b7ce89971583069e65c9616ea7cddb1633755c59d6078a2aed009094bdb` |
| sourceFormReady | `no` |
| demo | **N/A** |
| writtenAt | `2026-11-14T03:00:00.000Z` |
| prior | data_analy `confirmed` · compact `handoff/data_analy-compact.md` |
| controlHint | `specs/_data-analy/features/web-rmms-ph-plan-z3-routine-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-plan-z3-routine-real-data.md` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-plan-z3-routine` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z3-routine` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout · **không** Kind B filter bar |
| phoneFrame | `max-width: 430px` |

> Analy hash-skip PASS · **cấm** re-scan demo / crawl CTX. Inventory + §A+§B copy từ control-hint + real-data.  
> Packet `new_page` + MFE Asset = **bác** → `edit_page` · Mobile (NOTE-SCOPE).

## 1. Goal

Trên hub kế hoạch (phone ≤430), **một nút** `planZone3` × `planRoutine` («Bảo dưỡng thường xuyên») **giữ** nhãn LOOKUP + `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» vì nguồn Live chưa đủ (`sourceFormReady=no`).  
**Không** mở list `/khu-3/bao-duong` P1 · **không** wire Nav · **không** đụng sibling placeholders.

## 2. Scope

| In | Out |
|----|-----|
| `edit_page` hub `/cuc/ke-hoach` + twin `/hoat-dong/ke-hoach` · 1 nút `planZone3`×`planRoutine` | zone1/2/4 · zone3 periodic/emergency · planInfo |
| Giữ LOOKUP `planZone3` / `planRoutine` / `placeholder` · `data-placeholder="1"` | hardcode nhãn VN mới · Nav → list · mount PH-LIST |
| Alias review `/web-rmms-ph-plan-z3-routine` = hub-focus / Design prototype | Live GET bind · mock list · demo-json SSOT |
| (tuỳ chọn Dev) `data-zone` / `data-feature` / focus attr giống z1/z2 · **vẫn** placeholder | map `workType=repair\|inspect\|emergency` · invent PlanZ3Routine* |
| Auth `/dang-nhap?next=` · giữ public `/cuc` + `/cuc/duong-day-nong` | ERP.* · Web BFF · native · POST/PUT/DELETE · GPS bắt buộc · Kind B filter |

## 3. Screens / zones

| id | route | AC surface |
|----|-------|------------|
| PH-00 | phone frame | ≤430px · **cấm** nhét phone vào desktop shell |
| PH-HUB | `/cuc/ke-hoach` | `PlanHubPage` · zone `planZone3` · kid `planRoutine` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | cùng `PlanHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/ke-hoach/khu-3/bao-duong` | **deferred P1** — chưa mount |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/khu-3/bao-duong` | **deferred P1** |
| PH-STD | `/web-rmms-ph-plan-z3-routine` | alias review · hub-focus / Design reviewUrl |
| PH-AUTH | `/dang-nhap?next=<path>` | guest vào surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out routes:** `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

## 4. Inventory (from analy)

| uiField | screen | controlHint | catalogKind | bind P1 |
|---------|--------|-------------|-------------|---------|
| phoneFrame | PH-00 | Layout | — | frame only |
| hub.planZone3 | PH-HUB / TWIN | Accordion/Section | LOOKUP_STATIC `planZone3` | expand only |
| hub.planRoutine | PH-HUB / TWIN | Placeholder card | LOOKUP_STATIC `planRoutine` | **giữ** `data-placeholder="1"` · **cấm** Nav |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP_STATIC `placeholder` | **giữ** dòng phụ |
| list.* | PH-LIST | — | — | **none P1** |
| auth.gate | PH-AUTH | Navigate | — | `/dang-nhap?next=` |

**Labels:** `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
**Empty/error (khi có surface async sau này):** toast · **cấm** `window.alert`.

## 5. Grid AC (`packKind=list`)

| AC | Status P1 | Note |
|----|-----------|------|
| DES-GRID / LinErpListFilterBar Kind B | **N/A** | phone hub · không Kind B · skip `{feature}-filter-bar.md` |
| List columns / sort / page | **N/A deferred** | PH-LIST chưa mở · GAP-PH-LIST-API |
| Live row bind | **none** | `sourceFormReady=no` · **cấm** mock rows |
| Filter on hub | **N/A** | CTX |

**Khi GAP đóng (SA/BE — không P1):** list phải có GET lọc khu=3 + loại=routine **đúng tờ** · **cấm** map AllowedWorkTypes · Grid AC đầy đủ lúc đó (Design/SA follow-up).

## 6. Real-data §A+§B (copy)

- **§A:** context + research GAP + RAG index-only + sheet visual-only + MFE `PlanHubPage` placeholder + nearest API cite only (work-orders / departments / org-units) + Mobile.Bff · **live-bind = none P1**.
- **§B:** `hub.planZone3` / `hub.planRoutine` / `hub.placeholder` LOOKUP · **không** GET · `list.*` none · auth Navigate.
- **Cấm bind:** `GET …/maintenance/work-orders?workType=repair|inspect|emergency` như tờ · invent domain · ERP.* · Web BFF · mock list · write APIs.

## 7. Leave / DoD (this role → Design)

| # | Criterion | Pass |
|---|-----------|------|
| L1 | `changeScope=edit_page` · packKind=`list` · 1 nút only | ✓ |
| L2 | DoD UI: giữ placeholder + nhãn tờ · **không** Live list P1 | ✓ |
| L3 | Screens PH-* + inventory controlHint đủ cho Design prototype | ✓ |
| L4 | Grid AC documented N/A / deferred (không bịa list) | ✓ |
| L5 | GAP → SA/BE (không AskQuestion PO) · autoApprove ON | ✓ |
| L6 | Public `/cuc`+hotline · auth `next=` | ✓ |
| L7 | compact `handoff/po-compact.md` ≤5KB schemaVersion=1 | ✓ |

**Design handoff:** Phone 430 · zones PH-* · prototype + reviewUrl trên hub/alias · **cấm** fake list data · **cấm** sibling buttons.  
**SA handoff:** DOMAIN-MAP khi có Live · **cấm** invent PlanZ3Routine* · **cấm** map workType · gắn mã Khu 3 trước mở list.  
**TL/Dev:** **không** wire Nav/list P1 · có thể gắn focus attr · **cấm** nút placeholder khác.

## 8. GAP / open (carry)

| id | Issue | Owner |
|----|-------|-------|
| GAP-PH-WORKTYPE | AllowedWorkTypes ≠ «Bảo dưỡng thường xuyên» | SA/BE · giữ placeholder |
| GAP-PH-ZONE-CODE | departments/org-units chưa mã Khu 3 | SA/BE |
| GAP-PH-LIST-API | không GET khu=3 + routine đúng tờ | **không** invent · list deferred |
| GAP-PH-DOMAIN-MAP | chưa row slug | SA khi Live |
| GAP-PH-ROUTE-ALIAS | product list chưa có vs alias STD | Design reviewUrl · Dev không mount list P1 |
| NOTE-SCOPE | queue `new_page`+Asset | **bác** → edit_page Mobile |
| NOTE-SIBLING | zone1/2/4 · zone3 periodic/emergency · planInfo | Out |
| NOTE-MFE-ATTR | hubKidFeature/zone chưa map planZone3 | Dev optional focus · vẫn placeholder |

## 9. Handoff packet

| Role next | Artifact expect |
|-----------|-----------------|
| design | `ui/design.md` + prototype + reviewUrl |
| sa | `be/solution-discovery.md` (khi tới lượt) |
| e2eQa | queued `/agent-qa*` only — **cấm** e2e ở PO |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:13148b7ce89971583069e65c9616ea7cddb1633755c59d6078a2aed009094bdb` · `rulesVersion=2026.11.14.4` · `workflowVersion=2026.09.19.02` · `changeScope=edit_page` · `sourceFormReady=no` · `writtenAt=2026-11-14T03:00:00.000Z`
