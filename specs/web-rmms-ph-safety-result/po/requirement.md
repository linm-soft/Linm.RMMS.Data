# PO — requirement — web-rmms-ph-safety-result

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-safety-result` |
| title | Kết quả xử lý ATGT |
| packKind | `list` · **confirm** (hub placeholder · list surface deferred) |
| changeScope | `edit_page` |
| lane | `web` · MFE Mobile phone ≤430 |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c` |
| writtenAt | `2026-11-14T12:56:10.000Z` |
| demo | **N/A** · **cấm** demo HTML / mock SSOT / JPEG tờ làm nền app |
| sourceFormReady | `no` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-safety-result` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-result` |
| productHub | `/cuc/atgt` · twin `/hoat-dong/atgt` |
| productList | `/cuc/atgt/ket-qua` (+ twin) · **deferred P1** |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** · **cấm** Web BFF client |
| prior | data_analy **confirmed** · compact + control-hint + real-data |
| taskId | `task_52ff1a6f` |

> PO chốt DoR hub-only placeholder. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP khi có API đúng.  
> Nhãn: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.  
> **HARD:** giữ `data-placeholder="1"` + «Chưa có màn hình.» · **cấm** Nav list · **cấm** bind `incident/incidents` as ATGT-result · **cấm** invent SafetyResult*.

## 1. Goal / scope

| In | Out |
|----|-----|
| **1 nút** hub `result` trên `SafetyHubPage` (`/cuc/atgt` + twin `/hoat-dong/atgt` nếu hàng có) | Sibling `report` / nút anh em |
| LOOKUP nhãn `safetyResult` + `safetyResultSub` + dòng phụ `placeholder` | Hardcode chuỗi VN mới |
| Giữ placeholder card · `data-placeholder="1"` · **không** `to` / InAppLink Nav P1 | Mount `/cuc/atgt/ket-qua` · list grid · mock list |
| Auth guest → `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong` | Live GET bind · POST/PUT/DELETE · ERP filter Kind B · GPS · native · Web BFF |
| Alias review `/web-rmms-ph-safety-result` = hub-focus stub (Design) | Route legacy `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` từ hub |

**changeScope=`edit_page`** — packet `new_page`/Asset cwd = **sai** (NOTE-SCOPE). Mobile hub edit only.

## 2. Screens / zones

| id | route | AC surface |
|----|-------|------------|
| PH-00 | phone frame | `max-width: 430px` · **cấm** desktop MFE / native |
| PH-HUB | `/cuc/atgt` | Row `id=result` · Placeholder · LOOKUP keys · `feature=web-rmms-ph-safety-result` |
| PH-HUB-TWIN | `/hoat-dong/atgt` | Cùng `SafetyHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/atgt/ket-qua` | **deferred** — **cấm** mount P1 |
| PH-LIST-TWIN | `/hoat-dong/atgt/ket-qua` | **deferred** |
| PH-STD | `/web-rmms-ph-safety-result` | Alias review · hub-focus / Design prototype |
| PH-AUTH | `/dang-nhap?next=` | Replace khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** — không đổi gate |

Sheet ref (Design only): `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` · zone ids only.

## 3. Grid / List AC (packKind=`list`)

| AC | Rule | P1 |
|----|------|----|
| GRID-01 packKind | `list` confirmed · product list **deferred** vì GAP API · DoD = hub placeholder **không** list grid | PASS hub-only |
| GRID-02 filterBar | LinErpListFilterBar / DES-GRID / Kind B · `{feature}-filter-bar.md` | **N/A** — phone hub |
| GRID-03 columns / sort / page | List columns, paging, empty/error toast | **N/A P1** — không mount list |
| GRID-04 Live bind | GET list safety-result | **FAIL/N/A** — `sourceFormReady=no` · **cấm** bind `incident/incidents` |
| GRID-05 write | POST/PUT/DELETE | **Out** |
| HUB-01 row | Dev thêm `id=result` nếu missing (NOTE-MFE-ROW-MISSING) · optional focus map `safetyResult`/`result` | **In** |
| HUB-02 placeholder | Giữ `data-placeholder="1"` · sub LOOKUP `placeholder` «Chưa có màn hình.» · **cấm** Nav | **In** |
| HUB-03 labels | `safetyResult` + `safetyResultSub` via LOOKUP · tờ marketing «Kết quả xử lý ATGT» = note · **không** hardcode | **In** |
| HUB-04 sibling | **cấm** đụng hàng `report` | **In** |
| AUTH-01 | Chưa token → replace login `next=` path hiện tại | **In** |
| AUTH-02 | Public `/cuc` + hotline giữ mở | **In** |
| ERR-01 | Empty/lỗi (khi có API sau) → toast · **cấm** `window.alert` | Cite for later · N/A P1 Live |

## 4. Leave / Out (HARD)

- Live API bind trên slug · invent `SafetyResult*` controller/DTO · map `incidents` = kết quả xử lý ATGT  
- Mount PH-LIST / twin list trước khi SA cite API đúng  
- ERP.* · Web BFF client trên MFE Mobile · filter Kind B trên hub · GPS bắt buộc · map tile  
- Demo/mock SSOT · hardcode nhãn VN · đụng sibling safety-report · native iOS/Android  
- Re-scan demo / crawl CTX (`GAP-PO-DEMO-RESCAN-01`) — hash skip analy

## 5. Open GAPs (carry)

| id | Action owner |
|----|--------------|
| GAP-PH-SAFETY-RESULT-API | SA/BE — surface API đúng · giữ placeholder đến khi sẵn |
| GAP-PH-DOMAIN-MAP | SA — thêm row DOMAIN-MAP khi có API · cite peers ≠ bind |
| GAP-PH-ROUTE-ALIAS | Design hub-focus prototype · Dev **không** mount list P1 |
| NOTE-MFE-ROW-MISSING | Dev — add placeholder row + optional focus |
| NOTE-SCOPE / NOTE-PEER-SIBLING / NOTE-NEAR-INCIDENT / NOTE-LABEL-SHEET / NOTE-OLD-ROUTE | Carry — không reopen crawl |

## 6. DoD this role

- [x] changeScope=`edit_page` · packKind=`list` confirm · 1 nút only  
- [x] Screens PH-* + Leave documented  
- [x] Grid AC: hub-only PASS · list/filter **N/A P1** · Live none  
- [x] Analy reuse hash skip — no demo rescan  
- [x] Handoff Design · Write compact  
- [ ] Design / SA / … = **pending** (không start role khác)

## 7. Handoff → Design

| Need | Detail |
|------|--------|
| Prototype | Phone 430 · PH-HUB row `result` placeholder · **không** list UI P1 |
| reviewUrl | Chốt Design · alias `mfeStdUrl` hub-focus |
| Labels | LOOKUP keys only · sheet = visual ref |
| Out | filter-bar md · Kind B · Nav wire · mock data cards |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T12:56:10.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
