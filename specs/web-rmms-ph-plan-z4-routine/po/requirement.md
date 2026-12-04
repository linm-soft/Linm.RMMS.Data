# PO — requirement — web-rmms-ph-plan-z4-routine

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z4-routine` |
| title | Khu Quản lý đường bộ 4 — Bảo dưỡng thường xuyên |
| packKind | `list` (confirm) |
| changeScope | `edit_page` |
| lane | `web` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:c3084afe902a4b86f77c5b2cae2f72c06584b3d6cbaf79379778f68a305a94d5` |
| demo | **N/A** |
| sourceFormReady | `no` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-plan-z4-routine` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-routine` |
| productHub | `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` |
| productList | `/cuc/ke-hoach/khu-4/bao-duong` · twin list — **deferred P1** |
| prior | data_analy `confirmed` · control-hint + real-data · compact `handoff/data_analy-compact.md` |
| taskId | `task_59cbe097` |
| writtenAt | `2026-11-14T04:00:00.000Z` |

> Analy reuse (hash skip): **cấm** re-scan demo / crawl CTX. Inventory + GAP copy từ control-hint + real-data §A+§B.  
> Packet queue `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile (NOTE-SCOPE).

## 1. Goal / DoD

| In | Out |
|----|-----|
| 1 nút `planZone4` × `planRoutine` trên hub (+ twin nếu hàng có) | Sibling zone1/2/3 · zone4 periodic/emergency · planInfo |
| Giữ nhãn LOOKUP `planRoutine` «Bảo dưỡng thường xuyên» | Hardcode VN mới trên JSX |
| Giữ `data-placeholder="1"` + dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» | Nav / InAppLink → list · mount PH-LIST |
| Phone frame ≤430px · alias review PH-STD | Live GET bind · mock list · invent controller |
| Auth `next=` khi surface cần token · giữ public `/cuc` + hotline | Map workType repair/inspect/emergency · ERP.* · Web BFF · native · POST/PUT/DELETE |
| (Tuỳ chọn) attr focus `data-zone`/`data-feature` giống z1–z3 · **vẫn** placeholder | filterBar Kind B · DES-GRID live trên hub |

**DoD P1 PASS khi:** đúng 1 nút · nhãn tờ giữ · placeholder giữ · không Nav list · không Live bind · không đụng sibling · public routes giữ.

## 2. packKind confirm

`packKind=list` — product intent là list theo tờ; **P1 = hub placeholder only** vì `sourceFormReady=no` + GAP workType/zone/list API. Live list = **deferred** (không đổi packKind).

## 3. Screens / zones

| id | route | AC |
|----|-------|-----|
| PH-00 | phone | `max-width: 430px` · **cấm** desktop-bleed / native |
| PH-HUB | `/cuc/ke-hoach` | `PlanHubPage` · zone `planZone4` expand · kid `planRoutine` **giữ** placeholder + nhãn LOOKUP |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | cùng 1 nút nếu hàng có · cùng rule placeholder |
| PH-LIST | `/cuc/ke-hoach/khu-4/bao-duong` | **deferred** · **cấm** mount P1 |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/khu-4/bao-duong` | **deferred** |
| PH-STD | `/web-rmms-ph-plan-z4-routine` | alias review / Design prototype · hub-focus · **không** fake list |
| PH-AUTH | `/dang-nhap?next=<path>` | guest → replace login khi surface cần auth |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Leave / Out routes:** `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` — **cấm** wire từ nút này.

## 4. Control inventory (copy analy)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.planZone4 | Accordion | LOOKUP `planZone4` · expand only · không đổi scope |
| hub.planRoutine | Placeholder card | LOOKUP `planRoutine` · **giữ** `data-placeholder="1"` · **cấm** Nav P1 |
| hub.placeholder | Text RO | LOOKUP `placeholder` · giữ dòng phụ trên đúng nút |
| list.* | — | **N/A P1** |
| auth.gate | Navigate | `/dang-nhap?next=` |
| public.keep | — | không đổi gate |

Labels: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.

## 5. Grid AC (list pack)

| Rule | P1 |
|------|-----|
| DES-GRID / LinErpListFilterBar Kind B | **N/A** — phone hub · không Kind B |
| `{feature}-filter-bar.md` | **skip** |
| Live columns / sort / page | **N/A** — list deferred · `sourceFormReady=no` |
| Empty / error (khi có Live sau) | toast · **cấm** `window.alert` |
| Mock / demo-json SSOT | **FAIL if present** |
| Grid on hub placeholder | **cấm** fake rows |

**P1 Grid verdict:** N/A deferred — DoD = hub placeholder integrity (không ship grid giả).

## 6. API / data (PO constraints → SA/Dev)

| Item | Rule |
|------|------|
| Live bind P1 | **none** |
| Cite only (không bind) | `GET …/maintenance/work-orders` · `…/integration/departments` · `…/org-units` |
| Write | **Out** — cấm POST/PUT/DELETE |
| Invent | **cấm** PlanZ4Routine*Controller |
| Map tờ → AllowedWorkTypes | **cấm** (`GAP-PH-WORKTYPE`) |
| BFF client | Mobile only · **cấm** Web BFF |
| DOMAIN-MAP | SA khi có Live (`GAP-PH-DOMAIN-MAP`) |

## 7. Open GAP (handoff SA/BE — không block PO DoR)

| id | Issue | Owner |
|----|-------|-------|
| GAP-PH-WORKTYPE | AllowedWorkTypes ≠ «Bảo dưỡng thường xuyên» | SA/BE · giữ placeholder |
| GAP-PH-ZONE-CODE | Catalog chưa mã Khu 4 | SA/BE trước mở list |
| GAP-PH-LIST-API | Không GET khu=4 + routine đúng tờ | **không** invent · list deferred |
| GAP-PH-DOMAIN-MAP | Chưa row slug | SA khi Live |
| GAP-PH-ROUTE-ALIAS | product list chưa có vs PH-STD | Design reviewUrl · Dev không mount list P1 |
| NOTE-MFE-ATTR | hubKidFeature/zone chưa map planZone4 | Dev optional attr · vẫn placeholder |

## 8. Leave (scope lock)

- **1 nút / task** — không đụng zone1/2/3 · zone4 periodic/emergency · planInfo.
- **Không** mở PH-LIST trước khi real-data cite API đúng.
- **Không** re-scan demo (GAP-PO-DEMO-RESCAN-01).
- **Không** ERP.* · native · Web BFF · mock list.

## 9. Handoff Design

| Need | Detail |
|------|--------|
| Surfaces | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD (hub card placeholder) |
| reviewUrl | Prototype phone 430 · **cấm** fake list data |
| control-map | Chốt controlHint inventory · filterBar N/A |
| Out visual | Không list mock · không sibling cards đổi state |

## 10. Acceptance (PO)

1. `changeScope=edit_page` · `packKind=list` · phone 430.
2. Đúng 1 nút `planZone4`×`planRoutine` · nhãn LOOKUP giữ.
3. `data-placeholder="1"` + «Chưa có màn hình.» giữ · **không** Nav.
4. Twin hub cùng rule nếu hàng có.
5. PH-LIST / twin list **không** mount P1.
6. Auth `next=` · public `/cuc`+hotline giữ.
7. Không Live bind · không write · không map workType · không ERP.*.
8. GAP documented → SA; Design nhận zones + reviewUrl scope.

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:c3084afe902a4b86f77c5b2cae2f72c06584b3d6cbaf79379778f68a305a94d5` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T04:00:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
