# PO — requirement — web-rmms-ph-plan-z2-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z2-sudden` |
| title | Khu Quản lý đường bộ 2 — Sửa chữa đột xuất |
| packKind | `list` (**confirm**) |
| changeScope | `edit_page` |
| lane | `web` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1` |
| demo | **N/A** |
| sourceFormReady | `no` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-plan-z2-sudden` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-sudden` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| prior | data_analy `confirmed` · compact + control-hint + real-data §A+§B |
| writtenAt | `2026-11-14T02:40:00.000Z` |

> Analy reuse (hash skip): **không** re-scan demo · inventory/controlHint/real-data copy từ data_analy.  
> Packet `new_page` / MFE Asset = **sai** → chốt **`edit_page`** · Mobile phone ≤430.

## 1. Goal / DoD

| In | Out |
|----|-----|
| **1 nút** hub: `planZone2` × kid `emergency` / LOOKUP `planEmergency` «Sửa chữa đột xuất» | Sibling zone1/3/4 · zone2 routine/periodic · planInfo |
| **Giữ** `data-placeholder="1"` + dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» | Nav / InAppLink → list · mount `/khu-2/dot-xuat` P1 |
| Twin hub cùng `PlanHubPage` nếu hàng có (`/hoat-dong/ke-hoach`) | Fake/mock list · demo-json SSOT · hardcode VN mới |
| Meta-only OK: `data-feature=web-rmms-ph-plan-z2-sudden` · focus `planZone2Sudden` (**không** mở list) | Map `workType=repair\|inspect\|emergency` (literal `emergency` ≠ tờ) |
| Auth `/dang-nhap?next=` · giữ public `/cuc` + `/cuc/duong-day-nong` | invent PlanZ2Sudden* · POST/PUT/DELETE · ERP.* · Web BFF · native · Kind B filter |

**DoD P1 (PASS):** trên PH-HUB (+ twin nếu có) đúng 1 nút zone2×sudden giữ placeholder + nhãn LOOKUP; không Live list; không sibling; không write.

## 2. Screens / zones

| id | route | surface | AC |
|----|-------|---------|-----|
| PH-00 | phone | frame ≤430 | max-width 430 · **cấm** desktop squeeze / native |
| PH-HUB | `/cuc/ke-hoach` | `PlanHubPage` · `planZone2` · `planEmergency` | giữ placeholder · **cấm** Nav P1 |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | cùng page · cùng 1 nút nếu hàng có | same AC |
| PH-LIST | `/cuc/ke-hoach/khu-2/dot-xuat` | — | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/khu-2/dot-xuat` | — | **deferred** |
| PH-STD | `/web-rmms-ph-plan-z2-sudden` | alias review / hub-focus | Design reviewUrl · **không** list fake |
| PH-AUTH | `/dang-nhap?next=<path>` | gate khi cần token | replace next= |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | public | **giữ mở** |

**Out routes:** `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

## 3. Control inventory (from analy)

| uiField | label key | controlHint | AC |
|---------|-----------|-------------|-----|
| hub.planZone2 | `planZone2` | Accordion | LOOKUP `web-rmms-activity` · expand only |
| hub.planEmergency | `planEmergency` | Placeholder card | giữ `data-placeholder="1"` · **cấm** Nav |
| hub.placeholder | `placeholder` | Text RO | giữ dòng phụ trên đúng nút |
| list.* | — | — | **N/A P1** deferred |
| auth.gate | login | Navigate | `/dang-nhap?next=` |

## 4. Grid / List AC (`packKind=list`)

| Rule | Status |
|------|--------|
| Live list bind trên slug | **N/A P1** — GAP · `sourceFormReady=no` |
| LinErpListFilterBar / DES-GRID / filterBar Kind B | **N/A** — phone hub · không Kind B · skip `{feature}-filter-bar.md` |
| Empty / error | toast · **cấm** `window.alert` (khi có surface list sau) |
| Columns / sort / page | **deferred** tới khi API khu+loại đúng tờ |
| Mock rows / demo SSOT | **FAIL if present** |

**Report AC:** N/A (không phải pack report).

## 5. Leave / navigation

| Event | Behavior |
|-------|----------|
| Tap placeholder kid | **không** navigate · giữ thẻ + dòng phụ |
| Back / shell | hub stay · không đụng sibling placeholders |
| Auth required | replace `/dang-nhap?next=<encoded path>` |
| Leave public | `/cuc` + hotline **không** force login |

## 6. API / data (PO constraints → SA)

| Item | Rule |
|------|------|
| Live GET P1 | **none** |
| Cite only (không bind) | `GET …/maintenance/work-orders` · `…/integration/departments` · `…/org-units` |
| Write | **Out** — cấm POST/PUT/DELETE |
| Map workType | **cấm** (GAP-PH-WORKTYPE) |
| Zone code Khu 2 | GAP → SA/BE trước khi mở list |
| DOMAIN-MAP row | SA khi có Live bind |
| invent controller | **cấm** |

## 7. Open gaps (handoff · không block PO DoD)

| id | Action |
|----|--------|
| GAP-PH-WORKTYPE | giữ placeholder · cấm map AllowedWorkTypes |
| GAP-PH-ZONE-CODE | SA/BE gắn mã Khu 2 |
| GAP-PH-LIST-API | list deferred · không invent API |
| GAP-PH-DOMAIN-MAP | SA khi Live |
| GAP-PH-ROUTE-ALIAS | Design reviewUrl hub/alias |
| GAP-PH-META-ATTR | Dev meta-only OK · cấm Nav |
| NOTE-SIBLING | Out — task khác |

## 8. Handoff Design

- Phone 430 · zones PH-* · prototype + **reviewUrl** trên hub card placeholder (không fake list).
- Nhãn LOOKUP only · không hardcode VN.
- filterBar Kind B / DES-GRID: N/A.
- autoApprove=ON → Design gate tự confirm khi DoR Design PASS.

## 9. Handoff SA / TL / Dev / QA (constraints)

- SA: không invent PlanZ2Sudden* · DOMAIN-MAP khi API sẵn · cấm ERP.*.
- TL/Dev: **không** wire Nav/list P1 · **không** sibling · meta-attr OK · auth/public giữ.
- QA: scenarios placeholder + leave + auth/public · E2E **queued** `/agent-qa*` only (role này **cấm** e2e/start:std).

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1` · `rulesVersion=2026.11.14.4` · `changeScope=edit_page` · `packKind=list` · `sourceFormReady=no` · `writtenAt=2026-11-14T02:40:00.000Z`
