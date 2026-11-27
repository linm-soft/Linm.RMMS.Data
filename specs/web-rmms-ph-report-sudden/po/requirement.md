# PO — requirement — web-rmms-ph-report-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-sudden` |
| title | Báo cáo đột xuất |
| packKind | `list` (STATUS) · CTX ghi `report` → **note only** · dùng **`list`** |
| changeScope | `edit_page` |
| lane | `web` |
| status | `confirmed` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:a67cfb1d001b27d52701d860af06b091469fcb6da3d3011a219e982334634f20` |
| writtenAt | `2026-11-14T14:10:00.000Z` |
| demo | **N/A** |
| sourceFormReady | `no` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** |
| mfeStdRoute | `/web-rmms-ph-report-sudden` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-sudden` |
| productHub | `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` |
| listTarget | `/cuc/bao-cao/dot-xuat` (+ twin) · **deferred P1** |
| prior | data_analy `confirmed` · compact + control-hint + real-data |
| taskId | `task_18a1a753` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Kind B · **không** write |

> PO chốt DoD hub-only. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP khi có API đúng.  
> **HARD:** nguồn chưa đủ → **giữ** placeholder · **cấm** Nav list · **cấm** invent SuddenReport* · **cấm** bind worklogs như đột xuất · **cấm** đụng sibling.

## 1. Goal (1 nút)

Một nút **Báo cáo đột xuất** trên hub báo cáo Mobile (`ReportHubPage`):

- Tile `id=sudden` · LOOKUP `reportSudden` · dòng phụ LOOKUP `placeholder` («Chưa có màn hình.»)
- **Giữ** `data-placeholder="1"` · **không** `to` / InAppLink / Nav P1
- Twin hub `/hoat-dong/bao-cao` cùng 1 nút nếu hàng có
- **Cấm** nút anh em `period` / `stat` / `chart` / `journal` / `inspect`
- Alias review `/web-rmms-ph-report-sudden` = hub-focus stub (Design) · **không** mount list P1

## 2. changeScope / packKind

| | |
|--|--|
| changeScope | **`edit_page`** — Delta + CTX + STATUS + MFE code. Packet `new_page`+Asset cwd = **bác** (NOTE-SCOPE) |
| packKind | **`list`** (STATUS/packet) · CTX `report` = note only (NOTE-PACKKIND) |
| filterBar Kind B | **N/A** — phone hub |
| Grid DES-* | **N/A** — không list P1 |
| Write | **Out** — cấm POST/PUT/DELETE |

## 3. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone ≤430 | frame Mobile |
| PH-HUB | `/cuc/bao-cao` | tile `sudden` · `reportSudden` + `placeholder` · `data-placeholder="1"` · **no Nav** |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | cùng 1 nút nếu hàng có · cùng rule |
| PH-LIST | `/cuc/bao-cao/dot-xuat` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/bao-cao/dot-xuat` | **deferred** |
| PH-STD | `/web-rmms-ph-report-sudden` | alias review / Design prototype hub-focus |
| PH-AUTH | `/dang-nhap?next=<path>` | guest → replace khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** sibling hub tiles · invent SuddenReport* · ERP filter · native · Web BFF · mock list · legacy `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API · bind `report/worklogs` / `report/maintenance-work-logs` như đột xuất.

## 4. Inventory (PO confirm analy)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.sudden | Placeholder | nhãn `reportSudden` · giữ `data-placeholder="1"` · **cấm** Nav |
| hub.placeholder | Text RO | giữ «Chưa có màn hình.» từ LOOKUP `placeholder` · **cấm** invent `reportSuddenSub` |
| hub.period/stat/chart/journal/inspect | — | **OUT** |
| list.* | — | **N/A P1** deferred |
| auth.gate | Navigate | `next=` khi cần auth |
| public.keep | — | không đổi gate `/cuc` + hotline |

Labels: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC · **cấm** hardcode VN mới trên JSX.

## 5. Report AC (hub placeholder)

| # | AC | Expected |
|---|-----|----------|
| R1 | Hub load PH-HUB / TWIN | Tile `sudden` visible · nhãn tờ `reportSudden` |
| R2 | Placeholder state | `data-placeholder="1"` · dòng phụ LOOKUP `placeholder` |
| R3 | No navigation | Click/tap **không** Nav / không mount `/dot-xuat` |
| R4 | Twin parity | `/hoat-dong/bao-cao` cùng rule nếu tile có |
| R5 | Alias STD | `/web-rmms-ph-report-sudden` hub-focus review only · không list Live |
| R6 | Auth | chưa token → `/dang-nhap?next=<path>` · public `/cuc`+hotline giữ mở |
| R7 | No Live bind | **không** GET sudden · **không** bind peer worklogs như đột xuất |
| R8 | No write | **không** POST/PUT/DELETE |
| R9 | No sibling | **không** đổi period/stat/chart/journal/inspect |
| R10 | Empty/error UX | toast · **cấm** `window.alert` (khi có lỗi surface khác) |
| R11 | Phone | max-width 430 · **cấm** desktop ERP Kind B trên hub |
| R12 | sourceFormReady | `no` · DoD = hub-only GAP · **không** DoD Live list |

## 6. Grid / List AC

| | |
|--|--|
| Grid AC | **N/A P1** — list deferred · `sourceFormReady=no` |
| filterBar | **N/A** |
| `{feature}-filter-bar.md` | **skip** |

Khi API đột xuất sẵn + sourceFormReady=yes → task mới mở PH-LIST (ngoài P1 này).

## 7. Leave / Out of scope

- Invent `SuddenReport*` / AdHocReport controller · bịa GET path đột xuất
- Bind `GET report/worklogs` · `GET report/maintenance-work-logs` như báo cáo đột xuất
- Mount `/cuc/bao-cao/dot-xuat` / twin list P1
- Wire Nav / InAppLink trên tile `sudden`
- Đụng sibling hub tiles
- ERP.* · Web BFF client · native iOS/Android · mock/demo SSOT
- Hardcode nhãn VN · invent LOOKUP `reportSuddenSub`
- GPS / map trên slug
- Write APIs · re-scan demo (GAP-PO-DEMO-RESCAN-01)

## 8. API / data (cite)

| Item | Value |
|------|-------|
| Live bind P1 | **none** |
| Nearest cite-only | `GET api/v1/report/worklogs` · `GET api/v1/report/maintenance-work-logs` (+ BFF `mobile-bff/api/v1/...`) |
| BFF | `http://localhost:5202` · `mobile-bff/api/v1` |
| DOMAIN-MAP | **GAP** slug · SA thêm khi có API đúng |
| Auth | session · `/dang-nhap?next=` |

## 9. Open GAP (carry)

| id | Action |
|----|--------|
| GAP-PH-REPORT-SUDDEN-API | Giữ placeholder · SA/BE surface đúng · cấm invent / bind worklogs |
| GAP-PH-DOMAIN-MAP | SA row khi có API · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | Design hub-focus · Dev không mount list P1 |
| GAP-PH-SOURCE-FORM | `sourceFormReady=no` · không DoD Live list |
| NOTE-SCOPE / NOTE-PACKKIND / NOTE-PEER-SIBLING / NOTE-OLD-ROUTE / NOTE-SUBKEY / NOTE-FEATURE-PROP | như analy |

## 10. Handoff

| Role | Dùng |
|------|------|
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) · sheet `home-support.jpg` · `layout-10-11.jpg` |
| SA | DOMAIN-MAP khi sudden-report API · cấm invent · cấm map worklogs=đột xuất |
| Team-lead / Dev | no Nav · no list mount · no invent · no touch sibling · giữ LOOKUP keys |
| QA | R1–R12 · placeholder + labels · `next=` · public keep · **không** e2e list Live |

## 11. DoR / DoD

**DoR PASS:** analy confirmed · changeScope=`edit_page` · control-hint+real-data · 1 nút · Screens · Report AC · Leave · packKind=`list` · sourceFormReady=no.

**DoD P1:** hub tile giữ placeholder + nhãn tờ · twin parity · auth/public · **không** Live list · **không** Nav · **không** sibling.

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:a67cfb1d001b27d52701d860af06b091469fcb6da3d3011a219e982334634f20` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T14:10:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
