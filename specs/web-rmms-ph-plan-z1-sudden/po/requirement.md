# PO — Requirement — web-rmms-ph-plan-z1-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z1-sudden` |
| title | Khu Quản lý đường bộ 1 — Sửa chữa đột xuất |
| role | `po` |
| status | `done` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout · **không** Kind B |
| demo | **N/A** |
| sourceFormReady | `no` |
| contentHash | `sha256:9478aa554eecf8f85407c6afdb1b7732a547870c0d4f2b1c738b0efa0858b359` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| writtenAt | `2026-11-14T08:31:08.923Z` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-plan-z1-sudden` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z1-sudden` |
| productHub | `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` |
| productList | `/cuc/ke-hoach/khu-1/dot-xuat` · twin list · **deferred P1** |
| prior | data_analy **confirmed** · compact `handoff/data_analy-compact.md` · control-hint + real-data §A+§B PASS (GAP documented) |
| taskId | `task_74f73124` |

> PO chốt DoD / AC / Leave. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP khi có Live.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + «Chưa có màn hình.» · **cấm** Nav list · **cấm** map tờ → `repair`/`inspect`/`emergency` (literal `emergency` = bẫy tên ≠ «Sửa chữa đột xuất»).

## 1. Goal (1 nút)

Trên hub Kế hoạch (`PlanHubPage`), **một** nút `planZone1` × `planEmergency` («Sửa chữa đột xuất»):

- **Giữ** nhãn LOOKUP `planEmergency` + dòng phụ LOOKUP `placeholder`.
- **Giữ** `data-placeholder="1"` — **không** wire `InAppLink` / Nav tới list P1.
- Twin hub `/hoat-dong/ke-hoach` cùng 1 nút nếu hàng có.
- Alias review `/web-rmms-ph-plan-z1-sudden` = hub-focus / Design prototype — **không** mount list.

## 2. changeScope & packKind

| | |
|--|--|
| changeScope | `edit_page` (bác packet `new_page` / MFE Asset → Mobile) |
| packKind | `list` (confirm) — surface P1 = hub placeholder; live list **deferred** |
| formPattern | Phone hub card · phoneFrame ≤430 · **không** ERP filter Kind B |

## 3. Screens / zones

| id | route | AC |
|----|-------|-----|
| PH-00 | phone frame | `max-width: 430px` · **cấm** nhét phone vào desktop layout |
| PH-HUB | `/cuc/ke-hoach` | zone `planZone1` expand · kid `planEmergency` / `emergency` **giữ** placeholder + nhãn tờ |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | cùng `PlanHubPage` · cùng 1 nút |
| PH-LIST | `/cuc/ke-hoach/khu-1/dot-xuat` | **Out P1** — chưa mount · chờ API khu+loại đúng |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/khu-1/dot-xuat` | **Out P1** |
| PH-STD | `/web-rmms-ph-plan-z1-sudden` | alias review · hub-only stub |
| PH-AUTH | `/dang-nhap?next=` | guest → login replace khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

## 4. Control inventory → AC

| uiField | controlHint | AC (PO) |
|---------|-------------|---------|
| hub.planZone1 | Accordion | LOOKUP `planZone1` · expand only · không đổi scope task |
| hub.planEmergency | Placeholder | LOOKUP `planEmergency` · kid `emergency` · **giữ** `data-placeholder="1"` · **cấm** Nav P1 |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút |
| list.* | — | **N/A P1** — không grid / không mock list |
| auth.gate | Navigate | `/dang-nhap?next=<path>` khi cần |
| public.keep | — | không đổi gate `/cuc` + hotline |

**Empty/error UX (khi sau này có Live):** toast · **cấm** `window.alert`. P1 không có Live bind → N/A.

## 5. Grid AC / Filter bar (list pack)

| Rule | Status |
|------|--------|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone hub · không Kind B |
| filterBar Kind B on hub | **N/A** (CTX + analy) |
| `{feature}-filter-bar.md` | **skip** |
| Report AC | **N/A** — không pack report |
| Live GET bind list | **none P1** · `sourceFormReady=no` |

## 6. API / bind (P1)

| | |
|--|--|
| Live path | **none** trên slug này P1 |
| Write | **Out** — cấm POST/PUT/DELETE |
| Nearest cite only | `GET …/maintenance/work-orders` (AllowedWorkTypes ≠ tờ; literal `emergency` ≠ «Sửa chữa đột xuất») · `GET …/integration/departments\|org-units` (chưa mã Khu 1) |
| Cấm | map `workType=repair\|inspect\|emergency` · invent `PlanZ1Sudden*` · ERP.* · Web BFF · mock list SSOT · copy Live bind từ `web-rmms-ph-plan-info` |

## 7. Leave / Out (HARD)

- Zone siblings: zone2–4 × routine/periodic/emergency · zone1 routine/periodic · **planInfo** (peer đã wire) — **không đụng**
- Mount PH-LIST / twin list trước API đúng tờ
- Hardcode nhãn VN mới · demo HTML · mock SSOT · GPS bắt buộc · native iOS/Android
- Route cũ: `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`
- ERP filter bar · Web BFF client

## 8. GAP carry-forward (không AskQuestion PO)

| id | Issue | Handoff |
|----|-------|---------|
| GAP-PH-WORKTYPE | AllowedWorkTypes ≠ «Sửa chữa đột xuất» (literal `emergency` = bẫy) | giữ placeholder · SA/BE khi có loại đúng |
| GAP-PH-ZONE-CODE | Catalog khu chưa mã Khu 1 | SA/BE gắn mã trước mở list |
| GAP-PH-LIST-API | Không GET lọc khu=1 + sudden/đột xuất | không invent controller · list deferred |
| GAP-PH-DOMAIN-MAP | Chưa row DOMAIN-MAP slug | SA khi có Live bind |
| GAP-PH-ROUTE-ALIAS | product list chưa có vs alias STD | Design reviewUrl hub/alias · Dev không mount list P1 |
| NOTE-SIBLING | zone2–4 / routine / periodic / planInfo | Out — task khác |

## 9. DoD — role `po` PASS

- [x] changeScope=`edit_page` · packKind=`list` confirm
- [x] 1 nút DoD: giữ placeholder + nhãn tờ · cấm Nav list P1
- [x] Screens PH-* + Leave siblings documented
- [x] Grid/Filter Kind B = N/A · Live list = none P1
- [x] Copy inventory + GAP từ control-hint + real-data §A+§B (hash skip · không re-scan demo)
- [x] Write `po/requirement.md` · `handoff/po-compact.md`
- [x] **Cấm** implement · e2e · start:std · Step 4b

## 10. Handoff Design

| Cần | Value |
|-----|-------|
| Prototype | Phone 430 · PH-HUB focus · card `planEmergency` placeholder (không fake list) |
| reviewUrl | Design chốt · peerStdUrl `http://localhost:9301/web-rmms-ph-plan-z1-sudden` |
| control-map | zones PH-* · LOOKUP keys · `data-placeholder="1"` |
| Cấm | fake list data · Kind B filter · đụng sibling placeholders |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:9478aa554eecf8f85407c6afdb1b7732a547870c0d4f2b1c738b0efa0858b359` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T08:31:08.923Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
