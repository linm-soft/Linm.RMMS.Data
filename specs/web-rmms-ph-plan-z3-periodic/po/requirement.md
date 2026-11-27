# PO requirement — web-rmms-ph-plan-z3-periodic

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z3-periodic` |
| title | Khu Quản lý đường bộ 3 — Sửa chữa định kỳ |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| status | `confirmed` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:9c151ffb28b7557ed76db2dbc28dce62e11194081ceafc80aadf426e539e8c76` |
| sourceFormReady | `no` |
| demo | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-plan-z3-periodic` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z3-periodic` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B |
| prior | data_analy `confirmed` · compact `handoff/data_analy-compact.md` |
| writtenAt | `2026-11-14T03:20:00.000Z` |
| autoApprove | `ON` |

> PO **chốt** DoD / AC / Screens / Leave. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP khi có API.  
> **HARD hash skip:** reuse control-hint + real-data · **cấm** re-scan demo.  
> Nhãn UI: LOOKUP_STATIC `web-rmms-activity` — **cấm** hardcode VN mới.

## 1. Goal

Trên hub kế hoạch, **một** nút `planZone3` × `planPeriodic` («Sửa chữa định kỳ») **giữ** trạng thái placeholder vì nguồn API chưa khớp tờ. Không mở list Live P1. Không đụng sibling.

## 2. changeScope note

`changeScope=edit_page` — bác packet `new_page` / MFE Asset. Repo UI = `Linm.Web.RMMS.Mobile`. Surface = `PlanHubPage` hub (đã có) · edit giữ placeholder trên đúng 1 kid.

## 3. In / Out

| In | Out |
|----|-----|
| PH-HUB `/cuc/ke-hoach` + PH-HUB-TWIN `/hoat-dong/ke-hoach` · zone `planZone3` · kid `planPeriodic` | Nav / InAppLink → list P1 |
| Giữ `data-placeholder="1"` + dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» | Mount `/cuc/ke-hoach/khu-3/dinh-ky` · twin list |
| Nhãn LOOKUP `planZone3` / `planPeriodic` / `placeholder` | Map nhãn tờ → `workType=repair\|inspect\|emergency` |
| Phone frame ≤430 · auth `next=` · public `/cuc` + hotline | Invent PlanZ3Periodic*Controller · ERP.* · Web BFF |
| Alias review PH-STD `/web-rmms-ph-plan-z3-periodic` (hub-focus) | Mock list / demo-json SSOT · POST/PUT/DELETE |
| | zone1/2/4 · zone3 routine/emergency · planInfo · route cũ `/ban-do`… |

## 4. Screens

| id | route | AC |
|----|-------|-----|
| PH-00 | phone | Frame ≤430px · **cấm** desktop-only chrome |
| PH-HUB | `/cuc/ke-hoach` | Accordion `planZone3` · kid `planPeriodic` placeholder · **không** Nav |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | Cùng `PlanHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/ke-hoach/khu-3/dinh-ky` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/khu-3/dinh-ky` | **deferred** |
| PH-STD | `/web-rmms-ph-plan-z3-periodic` | Alias review · hub-focus / Design prototype |
| PH-AUTH | `/dang-nhap?next=` | Guest → replace login khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

## 5. Control inventory (from analy)

| uiField | controlHint | DoD |
|---------|-------------|-----|
| hub.planZone3 | Accordion | LOOKUP · expand only · không đổi scope |
| hub.planPeriodic | Placeholder | LOOKUP · **giữ** `data-placeholder="1"` · **cấm** Nav P1 |
| hub.placeholder | Text RO | LOOKUP «Chưa có màn hình.» · giữ trên đúng nút |
| list.* | — | **N/A P1** |
| auth.gate | Navigate | `/dang-nhap?next=` |

## 6. Grid / Filter AC

| Rule | Status |
|------|--------|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone hub · không Kind B |
| filterBar Kind B on hub | **N/A** (CTX) |
| `{feature}-filter-bar.md` | **skip** |
| List Grid AC | **N/A P1** — list deferred · không fake rows |

## 7. API / data AC

| Item | AC |
|------|----|
| Live GET bind | **none P1** · `sourceFormReady=no` |
| Cite only | `GET …/maintenance/work-orders` · `…/integration/departments\|org-units` — **không** bind |
| Write | **Out** — cấm POST/PUT/DELETE |
| Empty/error UX | toast · **cấm** `window.alert` (khi có surface lỗi sau này) |
| BFF | Mobile `:5202` · **cấm** Web BFF client · **cấm** ERP.* |

## 8. Leave / non-goals

- **Leave:** zone1/2/4 × routine/periodic/emergency · zone3 routine/emergency · `planInfo` · native iOS/Android · ERP filter bar · invent controller · map AllowedWorkTypes · mock SSOT · mở PH-LIST trước API.
- **GAP giữ:** GAP-PH-WORKTYPE · GAP-PH-ZONE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS → SA/BE khi có API đúng tờ.
- **Sibling note:** peers `web-rmms-ph-plan-z3-routine` · `web-rmms-ph-plan-z2-periodic` = wire pattern khác scope — **không** copy Live bind.

## 9. Acceptance (DoD P1)

1. Hub + twin: đúng 1 nút `planPeriodic` dưới `planZone3` · nhãn LOOKUP · `data-placeholder="1"` · dòng «Chưa có màn hình.»
2. Tap/click nút **không** điều hướng list · **không** mount `/khu-3/dinh-ky`.
3. Không đụng sibling placeholders · không hardcode VN mới.
4. Không Live API bind · không mock list · không write API.
5. Auth/public giữ theo § Screens.
6. Design: prototype phone 430 + reviewUrl hub card placeholder (không fake list).
7. SA: không invent controller · DOMAIN-MAP chỉ khi có Live.
8. Dev/QA: verify giữ placeholder · **không** wire Nav/list P1.

## 10. Handoff

| Role | Artifact / dùng |
|------|-----------------|
| Design | zones PH-* · phone 430 · prototype + reviewUrl · **cấm** fake list |
| SA | DOMAIN-MAP khi API · **cấm** invent · **cấm** map workType |
| TL/Dev | **không** Nav/list · **không** sibling · auth/public giữ |
| QA | scenarios giữ placeholder · negative: no Nav · no Live |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:9c151ffb28b7557ed76db2dbc28dce62e11194081ceafc80aadf426e539e8c76` · `rulesVersion=2026.11.14.4` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list` · `autoApprove=ON`
