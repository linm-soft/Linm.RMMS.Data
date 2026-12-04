# PO requirement — web-rmms-ph-report-stat

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-stat` |
| title | Thống kê, tổng hợp |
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
| contentHash | `sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` |
| writtenAt | `2026-11-14T14:35:00.000Z` |
| taskId | `task_7e736191` |
| demo | **N/A** · tờ JPG visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `yes` |
| formPattern | Mobile List(+KPI RO) · **không** ERP Modal/Slideout Kind B · **không** master write |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · domain Report · Mobile.Bff `:5202` · **cấm ERP.*** |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-stat` |
| mfeStdRoute | `/web-rmms-ph-report-stat` |
| productHub | `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` |
| listTarget | `/cuc/bao-cao/thong-ke` (+ twin `/hoat-dong/bao-cao/thong-ke`) · **Live P1** |
| prior | data_analy `confirmed` · control-hint + real-data · compact handoff · hash skip |

> PO chốt DoD / AC từ analy. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP row.  
> **HARD:** hash skip analy · **cấm** re-scan demo · **cấm** invent ReportStat* · **cấm** bind worklogs-as-stat · **cấm** giữ placeholder trên hàng `stat` đã wire · **cấm** Web BFF client.

## 1. Goal

Giữ **1 nút** «Thống kê, tổng hợp» trên hub báo cáo Mobile (`tile id=stat` · LOOKUP `reportStat`). Live API đã có → **bỏ** `data-placeholder="1"` + dòng «Chưa có màn hình.» trên hàng `stat` · **Nav** → list `/cuc/bao-cao/thong-ke` · load KPI + list summary + (optional) assets RO. **Không** đụng sibling placeholder. **Không** invent controller / mock SSOT.

## 2. Scope

| In | Out |
|----|-----|
| edit_page hub `/cuc/bao-cao` + twin `/hoat-dong/bao-cao` · tile `stat` giữ nhãn · bỏ placeholder · Nav list | Sibling period/sudden/chart/journal/inspect · giữ placeholder trên `stat` |
| List `/cuc/bao-cao/thong-ke` (+ twin) · KPI strip · search(+optional from/to/workType) · pager · assets RO | invent ReportStat* · ERP.* · Web BFF · POST/PUT/DELETE P1 |
| Auth guest → `/dang-nhap?next=/cuc/bao-cao/thong-ke` · giữ public `/cuc` + hotline | Mock list / demo-json · hardcode VN mới · GPS · Kind B filterBar |
| Alias review `/web-rmms-ph-report-stat` → product list | Bind `report/worklogs` như thống kê · legacy `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` từ hub |
| Phone ≤430 · LOOKUP_STATIC `web-rmms-activity` · toast error · **cấm** alert | Native iOS/Android · desktop MFE phone frame |

**changeScope=`edit_page`** — bác packet `new_page` / MFE Asset (NOTE-SCOPE).

## 3. Screens

| id | route | AC |
|----|-------|----|
| PH-00 | phone frame | max-width 430px · **cấm** desktop Kind B / native |
| PH-HUB | `/cuc/bao-cao` | Tile `stat` · nhãn `reportStat` · **bỏ** `data-placeholder` + phụ placeholder · Nav → `/cuc/bao-cao/thong-ke` |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | Cùng `ReportHubPage` · cùng wire nếu hàng có |
| PH-01 | `/cuc/bao-cao/thong-ke` top | Back → `/cuc/bao-cao` · title = copy `reportStat` |
| PH-02 | KPI strip | Total/New/InProgress/Done/Cancelled/Emergency từ `Kpis` · Text RO |
| PH-03 | search/filter | Text/Search `search`/`q` · optional `from`/`to`/`workType` · reload GET · **cấm** Kind B bar |
| PH-04 | list summary | Rows Code/Title/Day/Route/WorkTypeLabel/StatusLabel/Team(+Progress) · pager `page`/`pageSize` |
| PH-05 | section assets | Optional 2nd list RO · Route/Item/Qty/Unit/Condition/UpdatedAt · `GET report/assets` |
| PH-06 | empty/error | Empty copy (LOOKUP) · toast retry · **cấm** `window.alert` |
| PH-STD | `/web-rmms-ph-report-stat` | Alias review → product list (Design/Dev) |
| PH-AUTH | `/dang-nhap?next=` | Chưa token → replace login `next=/cuc/bao-cao/thong-ke` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** · không đổi gate |

## 4. Grid AC (packKind=`list`)

| AC | Rule | P1 |
|----|------|----|
| G-01 Hub tile | 1 nút `stat` · LOOKUP `reportStat` · **bỏ** placeholder trên hàng đã wire | **PASS required** |
| G-02 Nav | InAppLink/`to` → `/cuc/bao-cao/thong-ke` (twin tương ứng) | **PASS required** |
| G-03 List mount | Mount product list (+ twin) · Live GET | **PASS required** |
| G-04 Live bind | `GET mobile-bff/api/v1/report/maintenance-summary` (+Kpis/Items) · `GET …/report/assets` · **cấm** invent ReportStat* / mock | **PASS required** |
| G-05 KPI | PH-02 hiển thị 6 KPI RO từ summary | **PASS required** |
| G-06 Columns | Code · Title · Day · Route · WorkTypeLabel · StatusLabel · TeamName · ProgressPercent (RO) | **PASS required** |
| G-07 Search/pager | `search`/`q` · `page`/`pageSize` · optional date/workType · reload GET | **PASS required** |
| G-08 Assets | Optional PH-05 RO từ `GET report/assets` | **PASS required** (section có thể empty) |
| G-09 filterBar / DES-GRID | Kind B · LinErpListFilterBar | **N/A** phone list |
| G-10 Empty/error | empty copy · toast retry · **cấm** alert | **PASS required** |
| G-11 Twin | cùng rule trên `/hoat-dong/bao-cao` nếu hàng có | **PASS required** |
| G-12 Sibling | **cấm** đụng period/sudden/chart/journal/inspect | **PASS required** |

## 5. Report AC

| AC | Rule | P1 |
|----|------|----|
| R-00 packKind | STATUS/packet = **`list`** · CTX `report` = note only | confirm |
| R-01 Live surfaces | maintenance-summary (+KPI) + assets RO | **PASS required** |
| R-02 Export | `…/export` cite-only | **Out** P1 (không bắt buộc) |
| R-03 Peer cite | period/sudden = placeholder (GAP API) · **khác** slug này | **cấm** đụng |
| R-04 Write | POST/PUT/DELETE | **Out** P1 |

## 6. Labels / catalog

| key | source | rule |
|-----|--------|------|
| `reportStat` | LOOKUP_STATIC `web-rmms-activity` via `useFormOptions` | **giữ** · title list + hub · **cấm** hardcode VN |
| `placeholder` | cùng LOOKUP | **remove** trên hàng `stat` đã wire only |
| `reportStatSub` | **không** trong LOOKUP | **cấm** invent sub key / hardcode sub VN |
| empty/error copy | LOOKUP / feature catalog | **cấm** hardcode VN mới |

## 7. API / data

| Item | Decision |
|------|----------|
| Live GET summary | `GET mobile-bff/api/v1/report/maintenance-summary` · query `type`·`workType`·`routeId`·`teamId`·`from`·`to`·`search`·`q`·`page`·`pageSize` |
| Live GET assets | `GET mobile-bff/api/v1/report/assets` · query type/route/status/from/to/search/period/…/page |
| API cite | `GET api/v1/report/maintenance-summary` · `GET api/v1/report/assets` · `ReportQueryController` |
| Web BFF | cite only · **cấm** base client MFE này |
| Write | **cấm** POST/PUT/DELETE P1 |
| BFF | Mobile.Bff `http://localhost:5202` · `mobile-bff/api/v1` |
| DOMAIN-MAP | GAP-PH-DOMAIN-MAP · SA thêm row Report · cite 2 GET · **cấm** invent controller · **cấm ERP.*** |
| Mock / demo SSOT | **FAIL if present** |

## 8. Auth / Leave

| Rule | Detail |
|------|--------|
| Guest | list/hub cần token → replace `/dang-nhap?next=/cuc/bao-cao/thong-ke` (encode path) |
| Public keep | `/cuc` · `/cuc/duong-day-nong` **không** đổi |
| Leave hub | back / shell nav parent · **cấm** mở legacy activity routes từ hub này |
| Leave list | Back → `/cuc/bao-cao` · shell nav · **không** GPS / map engine trên slug |

## 9. DoD (PO → Design)

- [x] changeScope=`edit_page` · packKind=`list` confirm
- [x] 1 nút only · giữ `reportStat` · bỏ placeholder hàng `stat` · Nav Live list
- [x] Screens PH-* · Grid AC list+KPI+assets · Report AC Live
- [x] `sourceFormReady=yes` · Live GET trong DoD · **cấm** mock
- [x] GAP/NOTE copy từ analy · **cấm** re-scan demo
- [x] Handoff Design: phone 430 · zones PH-* · hub→list prototype + reviewUrl · KPI+list+assets RO

## 10. Open / handoff

| id | Owner | Note |
|----|-------|------|
| GAP-PH-DOMAIN-MAP | SA | Thêm DOMAIN-MAP row slug · Report · Mobile MFE · 2 GET |
| GAP-PH-ROUTE-ALIAS | Design/Dev | Alias std → product list hoặc mount song song |
| GAP-PH-MOBILE-BFF | SA/Dev | Verify proxy `mobile-bff/api/v1/report/**` · **cấm** Web BFF client |
| NOTE-SUBKEY | Dev | Không invent `reportStatSub` |
| NOTE-SCOPE | all | `edit_page` · bác new_page/Asset |
| NOTE-PACKKIND | all | dùng `list` · CTX report = note |
| NOTE-PEER-SIBLING | Dev | **cấm** đụng period/sudden/… |
| NOTE-OLD-ROUTE | Dev | **cấm** legacy routes từ hub |

**Next:** Design · phone 430 · PH-* · reviewUrl · **không** implement code ở role PO.

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T14:35:00.000Z` · `changeScope=edit_page` · `packKind=list` · `sourceFormReady=yes`
