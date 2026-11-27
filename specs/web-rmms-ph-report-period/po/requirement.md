# PO requirement — web-rmms-ph-report-period

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-period` |
| title | Báo cáo định kỳ |
| packKind | `list` (STATUS/packet) · CTX ghi `report` → **note only** · **confirm list** |
| changeScope | `edit_page` |
| lane | `web` · MFE Mobile phone ≤430 |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` |
| writtenAt | `2026-11-14T13:24:00.000Z` |
| taskId | `task_4c1e50a4` |
| demo | **N/A** |
| sourceFormReady | `no` |
| formPattern | Mobile hub placeholder card · **không** ERP Kind B · **không** master write |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-period` |
| mfeStdRoute | `/web-rmms-ph-report-period` |
| productHub | `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` |
| listTarget | `/cuc/bao-cao/dinh-ky` (+ twin) · **deferred P1** |
| prior | data_analy `confirmed` · control-hint + real-data · compact handoff |

> PO chốt DoD / AC từ analy. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP khi có API.  
> **HARD:** hash skip analy · **cấm** re-scan demo · **cấm** invent PeriodReport* · **cấm** bind worklogs như định kỳ · **cấm** Nav list P1.

## 1. Goal

Giữ **1 nút** «Báo cáo định kỳ» trên hub báo cáo Mobile (`tile id=period` · LOOKUP `reportPeriod`). Nguồn API định kỳ **chưa có** → **giữ** `data-placeholder="1"` + dòng phụ LOOKUP `placeholder` («Chưa có màn hình.»). **Không** mở list `/dinh-ky`, **không** wire Nav, **không** đụng sibling, **không** Live bind P1.

## 2. Scope

| In | Out |
|----|-----|
| edit_page hub `/cuc/bao-cao` + twin `/hoat-dong/bao-cao` · tile `period` giữ nhãn + placeholder | Nav → list · mount `/cuc/bao-cao/dinh-ky` (+ twin) |
| Auth guest → `/dang-nhap?next=<path>` · giữ public `/cuc` + `/cuc/duong-day-nong` | Sibling sudden/stat/chart/journal/inspect |
| Phone frame ≤430 · LOOKUP_STATIC `web-rmms-activity` | invent PeriodReport* · ERP.* · Web BFF · POST/PUT/DELETE |
| Alias review `/web-rmms-ph-report-period` = hub-focus stub | Mock list / demo-json SSOT · hardcode VN mới · GPS · Kind B filterBar |
| DoD hub-only GAP · `sourceFormReady=no` | Bind `report/worklogs` / `maintenance-work-logs` như định kỳ · legacy activity routes |

**changeScope=`edit_page`** — bác packet `new_page` / MFE Asset (NOTE-SCOPE).

## 3. Screens

| id | route | AC |
|----|-------|----|
| PH-00 | phone frame | max-width 430px · **cấm** desktop Kind B / native |
| PH-HUB | `/cuc/bao-cao` | Tile `period` · nhãn `reportPeriod` · phụ `placeholder` · `data-placeholder="1"` · **không** `to`/Nav |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | Cùng `ReportHubPage` · cùng 1 nút nếu hàng có · cùng rule placeholder |
| PH-LIST | `/cuc/bao-cao/dinh-ky` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/bao-cao/dinh-ky` | **deferred** |
| PH-STD | `/web-rmms-ph-report-period` | Alias review · hub-focus / Design prototype · **không** Live list |
| PH-AUTH | `/dang-nhap?next=` | Chưa token → replace login với `next=` path surface |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** · không đổi gate |

## 4. Grid AC (packKind=`list`)

| AC | Rule | P1 |
|----|------|----|
| G-01 Hub tile | 1 nút `period` · LOOKUP `reportPeriod` + `placeholder` · `data-placeholder="1"` | **PASS required** |
| G-02 No Nav | **cấm** InAppLink/`to` → list từ tile period | **PASS required** |
| G-03 No list mount | **cấm** mount `/dinh-ky` (+ twin) trước API định kỳ | **PASS required** |
| G-04 Live bind | **none** · `sourceFormReady=no` · **cấm** invent path / PeriodReport* | **N/A GAP** |
| G-05 filterBar / DES-GRID | Kind B · LinErpListFilterBar | **N/A** phone hub |
| G-06 Empty/error | toast · **cấm** `window.alert` (khi có surface lỗi sau) | cite |
| G-07 Twin | cùng rule trên `/hoat-dong/bao-cao` nếu hàng có | **PASS required** |
| G-08 Sibling | **cấm** đụng sudden/stat/chart/journal/inspect | **PASS required** |

> List grid columns / paging / sort = **Out P1** (list deferred). Khi SA/BE có period-report API → re-open list AC (không trong DoD task này).

## 5. Report AC

| AC | Rule | P1 |
|----|------|----|
| R-00 packKind | STATUS/packet = **`list`** · CTX `report` = note only | confirm |
| R-01 Live report sheet | đủ tờ định kỳ | **Out** · GAP-PH-REPORT-PERIOD-API |
| R-02 Peer cite | `GET report/worklogs` · `GET report/maintenance-work-logs` | cite only · **cấm** bind như định kỳ |

## 6. Labels / catalog

| key | source | rule |
|-----|--------|------|
| `reportPeriod` | LOOKUP_STATIC `web-rmms-activity` via `useFormOptions` | **giữ** · **cấm** hardcode VN |
| `placeholder` | cùng LOOKUP | dòng phụ «Chưa có màn hình.» · **giữ** |
| `reportPeriodSub` | **không** trong LOOKUP | **cấm** invent sub key / hardcode sub VN |

## 7. API / data

| Item | Decision |
|------|----------|
| Live GET period | **none P1** |
| Write | **cấm** POST/PUT/DELETE |
| BFF | Mobile.Bff `http://localhost:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| DOMAIN-MAP | GAP slug · SA thêm khi có API · **cấm ERP.*** |
| Nearest cite | worklogs / maintenance-work-logs · **≠** định kỳ |

## 8. Auth / Leave

| Rule | Detail |
|------|--------|
| Guest | surface cần token → replace `/dang-nhap?next=<encoded path>` |
| Public keep | `/cuc` · `/cuc/duong-day-nong` **không** đổi |
| Leave hub | back / shell nav theo layout parent · **không** mở legacy `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` từ tile placeholder |
| Leave list | N/A P1 (list chưa mount) |

## 9. DoD (PO → Design)

- [x] changeScope=`edit_page` · packKind=`list` confirm
- [x] 1 nút only · giữ placeholder + nhãn tờ
- [x] Screens PH-* · Grid AC hub-only · Report AC = GAP note
- [x] `sourceFormReady=no` · Live list **không** trong DoD
- [x] GAP/NOTE copy từ analy · **cấm** re-scan demo
- [x] Handoff Design: phone 430 · zones PH-* · hub placeholder prototype + reviewUrl · **không** list UI P1

## 10. GAP / NOTE (carry)

| id | Action PO |
|----|-----------|
| GAP-PH-REPORT-PERIOD-API | Giữ placeholder · không DoD Live |
| GAP-PH-DOMAIN-MAP | Handoff SA khi có API |
| GAP-PH-ROUTE-ALIAS | Design hub-focus · Dev không mount list P1 |
| GAP-PH-SOURCE-FORM | `sourceFormReady=no` · hub-only |
| NOTE-SCOPE | edit_page Mobile (bác new_page/Asset) |
| NOTE-PACKKIND | dùng `list` |
| NOTE-PEER-SIBLING | out sibling |
| NOTE-OLD-ROUTE | cấm mở legacy từ hub |
| NOTE-SUBKEY | placeholder only · cấm invent reportPeriodSub |

## 11. Handoff

| Role | Dùng |
|------|------|
| Design | Phone 430 · PH-* · prototype hub placeholder + reviewUrl · **không** list P1 |
| SA | DOMAIN-MAP khi period-report API · **cấm** invent · **cấm** map worklogs=định kỳ |
| Team-lead / Dev | no Nav · no list mount · no invent · no sibling · no ERP.* |
| QA | assert placeholder + labels · guest `next=` · public keep · **không** expect Live list |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T13:24:00.000Z` · `changeScope=edit_page` · `packKind=list` · `sourceFormReady=no`
