# PO requirement — web-rmms-ph-plan-z4-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z4-sudden` |
| title | Khu Quản lý đường bộ 4 — Sửa chữa đột xuất |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout · **không** Kind B |
| status | `confirmed` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:3c044c9735c131f70c8183dab4567be3ec2211b102bbf40595b20e9d8e592b3e` |
| demo | **N/A** |
| sourceFormReady | `no` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-plan-z4-sudden` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-sudden` |
| productRoute | hub `/cuc/ke-hoach` · list `/cuc/ke-hoach/khu-4/dot-xuat` **deferred** |
| twinHub | `/hoat-dong/ke-hoach` |
| prior | data_analy **confirmed** · control-hint + real-data · compact `handoff/data_analy-compact.md` |
| writtenAt | `2026-11-14T04:42:00.000Z` |

> PO **chốt** DoD + AC + Leave. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP khi có Live.  
> **HARD hash skip:** analy done · **cấm** re-scan demo / crawl CTX.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.

## 1. Goal

Một nút trên hub kế hoạch: `planZone4` × `planEmergency` («Sửa chữa đột xuất»).  
Nguồn chưa đủ (`sourceFormReady=no`) → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **cấm** Nav list · **cấm** Live GET bind P1.

## 2. changeScope / packKind

| | |
|--|--|
| changeScope | `edit_page` — **bác** packet `new_page` / MFE Asset |
| packKind | `list` (hub placeholder; list route deferred) |
| formPattern | Phone hub placeholder · N/A ERP Modal/Slideout Kind B |
| filterBar Kind B / DES-GRID | **N/A** — phone hub |
| `{feature}-filter-bar.md` | **skip** |

## 3. Screens / zones

| id | route | AC |
|----|-------|-----|
| PH-00 | phone frame | `max-width: 430px` · **cấm** native · **cấm** desktop widen |
| PH-HUB | `/cuc/ke-hoach` | Zone `planZone4` · kid `emergency` / LOOKUP `planEmergency` · **giữ** placeholder + nhãn tờ · **cấm** siblings |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | Cùng `PlanHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/ke-hoach/khu-4/dot-xuat` | **Out P1** — deferred đến API khu+loại đúng |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/khu-4/dot-xuat` | **Out P1** |
| PH-STD | `/web-rmms-ph-plan-z4-sudden` | Alias review · hub-focus / Design prototype · **không** mount list P1 |
| PH-AUTH | `/dang-nhap?next=` | Guest vào surface cần auth → replace login |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

## 4. Acceptance criteria

### AC-HUB (P1 — DoD)

1. **AC-H1** Nhãn nút = LOOKUP `planEmergency` («Sửa chữa đột xuất») · zone LOOKUP `planZone4` · **cấm** hardcode VN.
2. **AC-H2** Giữ `data-placeholder="1"` trên đúng kid `emergency` · dòng phụ LOOKUP `placeholder` «Chưa có màn hình.»
3. **AC-H3** Click nút **không** Nav / InAppLink sang list · **không** mount `/khu-4/dot-xuat`.
4. **AC-H4** Twin hub `/hoat-dong/ke-hoach` cùng hành vi nếu hàng zone4×emergency có.
5. **AC-H5** Meta-only OK: `data-feature=web-rmms-ph-plan-z4-sudden` + focus `planZone4Sudden` · **không** mở list.
6. **AC-H6** Phone frame ≤430 · empty/lỗi toast · **cấm** `window.alert`.

### AC-LIST / Grid (packKind=list)

| | |
|--|--|
| Live list bind | **N/A P1** — GAP · `sourceFormReady=no` |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · không Kind B |
| Report AC | **N/A** — không report |
| Mock list / demo SSOT | **FAIL if present** — cấm |

### AC-AUTH / PUBLIC

7. **AC-A1** Surface cần token → `/dang-nhap?next=<path>`.
8. **AC-A2** Giữ mở `/cuc` + `/cuc/duong-day-nong`.

### AC-API / Write

9. **AC-API1** **không** GET Live bind trên slug P1 · **cấm** map tờ → `workType=repair|inspect|emergency` (literal `emergency` = bẫy tên).
10. **AC-API2** Write POST/PUT/DELETE = **Out** P1.
11. **AC-API3** Cite-only nearest: `GET …/maintenance/work-orders` · `…/integration/departments|org-units` — **không** bind.

## 5. Leave / Out (HARD)

| Out | Reason |
|-----|--------|
| PH-LIST / twin list mount | GAP workType + zone code + list API |
| Wire Nav từ placeholder | nguồn chưa đủ |
| Map AllowedWorkTypes | literal `emergency` ≠ nhãn tờ |
| Invent PlanZ4Sudden*Controller | **cấm** bịa BE |
| ERP.* / Web BFF client | HARD product |
| Zone1/2/3 · zone4 routine/periodic · planInfo | sibling Out — task khác |
| Mock list / demo HTML / JPEG làm nền | demo N/A |
| filterBar Kind B trên hub | N/A phone |
| Native iOS/Android · desktop widen | Mobile phone only |
| Route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` | cấm |

## 6. GAP (handoff SA/BE — không AskQuestion PO)

| id | Issue | Owner |
|----|-------|-------|
| GAP-PH-WORKTYPE | AllowedWorkTypes ≠ nhãn tờ «Sửa chữa đột xuất» | SA/BE |
| GAP-PH-ZONE-CODE | departments/org-units chưa mã Khu 4 | SA/BE |
| GAP-PH-LIST-API | Không GET lọc khu=4 + loại=sudden đúng tờ | SA/BE · **không** invent |
| GAP-PH-DOMAIN-MAP | Chưa row slug trên DOMAIN-MAP | SA khi Live |
| GAP-PH-ROUTE-ALIAS | product list chưa có vs alias std | Design reviewUrl · Dev không mount list |
| GAP-PH-META-ATTR | hubKidFeature/Zone + focus chưa gắn | Dev meta-only OK |

## 7. Inventory (copy analy)

| uiField | controlHint | notes |
|---------|-------------|-------|
| hub.planZone4 | Accordion | LOOKUP `planZone4` |
| hub.planEmergency | Placeholder | giữ `data-placeholder=1` · cấm Nav |
| hub.placeholder | Text RO | giữ dòng phụ |
| list.* | — | N/A P1 deferred |
| auth.gate | Navigate | `/dang-nhap?next=` |

## 8. Handoff Design

| Item | Value |
|------|-------|
| surfaces | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC |
| prototype | Phone 430 · hub card placeholder zone4×emergency · **cấm** fake list data |
| reviewUrl | Design chốt · peerStdUrl `http://localhost:9301/web-rmms-ph-plan-z4-sudden` |
| control-map | Chốt từ controlHint · 1 nút · giữ placeholder |
| filterBar | N/A Kind B |
| next | `/agent-design` · autoApprove ON |

## 9. DoR / DoD

| Gate | Result |
|------|--------|
| analy control-hint + real-data | PASS · hash match · sourceFormReady=no |
| changeScope=edit_page · packKind=list | PASS |
| Screens + AC-HUB + Leave | PASS |
| Grid AC | N/A (phone hub · list deferred) |
| Report AC | N/A |
| compact handoff | `handoff/po-compact.md` |
| implement / e2e / start:std | **cấm** ở role PO |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:3c044c9735c131f70c8183dab4567be3ec2211b102bbf40595b20e9d8e592b3e` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T04:42:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `status=confirmed`
