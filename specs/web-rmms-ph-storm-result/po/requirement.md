# PO — requirement — web-rmms-ph-storm-result

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-result` |
| title | Kết quả phòng chống thiên tai |
| packKind | `list` (**confirm** — STATUS/packet; CTX header `report` = NOTE-PACKKIND · **không** đổi) |
| changeScope | `edit_page` |
| lane | `web` · Mobile phone (≤430) · **không** desktop Kind B |
| demo | **N/A** |
| sourceFormReady | `no` |
| contentHash | `sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| writtenAt | `2026-11-14T12:20:00.000Z` |
| taskId | `task_34a30f82` |
| prior | data_analy=`confirmed` · compact=`handoff/data_analy-compact.md` |
| productRoot | `D:/AI-QLBD/Linm.RMMS.Data` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-storm-result` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-result` |
| productHub | `/cuc/thien-tai` · twin `/hoat-dong/thien-tai` |
| productList | `/cuc/thien-tai/ket-qua` (+ twin) · **deferred P1** |

> PO chốt DoR từ control-hint + real-data (§A+§B) · **cấm** re-scan demo · **cấm** invent API · **cấm** bind `GET report/disasters` như kết quả ứng phó.

## 1. Goal / DoD

| | |
|--|--|
| Goal | Giữ hub placeholder **1 nút** Kết quả (`id=result` · LOOKUP `stormResult`/`stormResultSub`) trên `StormHubPage` — chưa có API kết quả ứng phó riêng. |
| DoD P1 | Nhãn LOOKUP giữ · `data-placeholder="1"` giữ · dòng phụ «Chưa có màn hình.» giữ · **không** Nav/list mount · **không** đụng sibling · auth `next=` · public `/cuc`+hotline giữ. |
| Out P1 | List `/ket-qua` · Live bind · invent StormResult* · POST/PUT/DELETE · ERP filter/grid · native · mock SSOT · Web BFF. |

## 2. changeScope / packKind

| Decision | Value | Note |
|----------|-------|------|
| changeScope | `edit_page` | Packet `new_page`+Asset cwd = **sai** · Delta+CTX+STATUS+code = edit Mobile hub |
| packKind | `list` | **Confirm** packet/STATUS · CTX `report` = NOTE-PACKKIND · hub placeholder · list deferred |
| formPattern | Mobile hub placeholder card | **không** ERP Modal/Slideout Kind B · **không** master write |
| filterBar | **N/A** | phone hub · skip `{feature}-filter-bar.md` |
| DES-GRID / LinErpListFilterBar | **N/A** | không desktop list P1 |

## 3. Screens / zones

| id | route | AC |
|----|-------|-----|
| PH-00 | phone frame | max-width ≤430 · **cấm** nhét phone vào MFE desktop |
| PH-HUB | `/cuc/thien-tai` | row `result` · LOOKUP `stormResult`+`stormResultSub` · placeholder «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` / InAppLink |
| PH-HUB-TWIN | `/hoat-dong/thien-tai` | cùng `StormHubPage` · cùng rule 1 nút nếu hàng có |
| PH-LIST | `/cuc/thien-tai/ket-qua` | **deferred** — **cấm** mount P1 |
| PH-LIST-TWIN | `/hoat-dong/thien-tai/ket-qua` | **deferred** |
| PH-STD | `/web-rmms-ph-storm-result` | alias review · hub-focus / Design prototype · **không** = product list |
| PH-AUTH | `/dang-nhap?next=<path>` | guest vào surface cần token → replace login giữ `next=` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** — không siết gate |

**Out zones:** sibling `doc`/`forecast`/`work` · legacy activity routes từ hub · map surface · ERP Kind B.

## 4. Control inventory (PO lock)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.result | Placeholder card | Giữ keys `stormResult`/`stormResultSub` · **cấm** hardcode VN mới · **cấm** Nav P1 |
| hub.placeholder | Text RO | Giữ LOOKUP `placeholder` «Chưa có màn hình.» trên đúng nút |
| hub.doc / forecast / work | — | **OUT** · sibling tasks · **cấm** đụng |
| list.* | — | **N/A P1** deferred |
| auth.gate | Navigate | `next=` khi cần |
| public.keep | — | không đổi |

## 5. List / Grid AC (`packKind=list`)

| AC id | Rule | P1 |
|-------|------|-----|
| LIST-AC-00 | Product list route tồn tại + data bind | **FAIL / deferred** — GAP-PH-STORM-RESULT-API · `sourceFormReady=no` |
| LIST-AC-01 | Hub row Kết quả hiển thị đúng nhãn tờ | **PASS required** — LOOKUP keys · không hardcode |
| LIST-AC-02 | Placeholder chrome | **PASS required** — `data-placeholder="1"` + «Chưa có màn hình.» |
| LIST-AC-03 | Không Nav / không mount `/ket-qua` | **PASS required** |
| LIST-AC-04 | Không bind `GET …/report/disasters` as storm-result | **PASS required** |
| LIST-AC-05 | Twin hub cùng rule nếu có hàng | **PASS required** |
| LIST-AC-06 | filterBar / DES-GRID / Kind B | **N/A** phone hub |
| LIST-AC-07 | Write APIs | **Out** — cấm POST/PUT/DELETE |
| LIST-AC-08 | Optional Dev meta | `feature=` slug + focus map `stormResult`/`result` · **không** mở Nav |

> Report AC: **N/A** — packKind chốt `list` (không chạy report AC set).

## 6. Leave / Leave-out (HARD)

| Leave | |
|-------|--|
| API invent / StormResult*Controller | **cấm** |
| Live bind disasters as kết quả ứng phó | **cấm** |
| Mount PH-LIST trước API | **cấm** |
| Đụng sibling doc/forecast/work | **cấm** |
| ERP.* / Web BFF client / native iOS-Android | **cấm** |
| Demo-json / in-app mock SSOT | **cấm** |
| Hardcode nhãn VN mới | **cấm** — dùng LOOKUP_STATIC `web-rmms-activity` |
| GPS bắt buộc / MapService browser | **cấm** trên slug |
| Re-scan demo / crawl CTX từ đầu | **cấm** (hash skip) |

## 7. Auth / public

| Rule | |
|------|--|
| Chưa token + surface cần auth | replace `/dang-nhap?next=<path>` |
| Public giữ | `/cuc` · `/cuc/duong-day-nong` |
| Session | cite profile opt — **không** invent user API |

## 8. API / data (cite only)

| Item | Decision |
|------|----------|
| Live bind P1 | **none** · `sourceFormReady=no` |
| Nearest cite | `GET api/v1/report/disasters` · Mobile proxy `mobile-bff/api/v1/report/disasters` · DOMAIN-MAP `rpt-thien-tai` — **≠** storm-result |
| Web BFF cite | `web-bff/api/v1/report/disasters` — **cấm** client MFE Mobile |
| SA follow-up | Thêm DOMAIN-MAP row khi có API kết quả ứng phó đúng · **cấm** map disasters = storm-result |

## 9. Labels

| Key | Source | Rule |
|-----|--------|------|
| `stormResult` | LOOKUP_STATIC `web-rmms-activity` | Giữ («Kết quả») |
| `stormResultSub` | LOOKUP_STATIC | Giữ |
| `placeholder` | LOOKUP_STATIC | «Chưa có màn hình.» giữ |
| Sheet marketing | `home-support.jpg` · `layout-10-11.jpg` | Visual ref · **không** hardcode title dài lên JSX |

## 10. Open GAP / NOTE (handoff)

| id | Action |
|----|--------|
| GAP-PH-STORM-RESULT-API | Giữ placeholder · SA/BE khi có surface đúng |
| GAP-PH-DOMAIN-MAP | SA thêm row slug khi có API |
| GAP-PH-ROUTE-ALIAS | Design hub-focus prototype · Dev không mount list |
| NOTE-SCOPE | edit_page Mobile (đã chốt) |
| NOTE-PACKKIND | packKind=`list` confirmed |
| NOTE-PEER-SIBLING | out |
| NOTE-NEAR-DISASTERS | cite only · không Live bind |
| NOTE-LABEL-SHEET | giữ LOOKUP keys |
| NOTE-OLD-ROUTE | cấm mở legacy từ hub |
| NOTE-MFE-FEATURE-ATTR | Dev optional meta + focus · không Nav |

## 11. Handoff Design

| Field | Value |
|-------|-------|
| zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · (PH-LIST* deferred) |
| prototype | Phone 430 · hub placeholder 1 nút Kết quả · **không** list UI P1 |
| reviewUrl | Design chốt |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| control-map | giữ Placeholder · **cấm** filterBar Kind B |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-result` |

## 12. Acceptance (role DoR)

| Check | Result |
|-------|--------|
| changeScope=`edit_page` noted | PASS |
| packKind=`list` confirm | PASS |
| Screens + Leave | PASS |
| List AC (hub placeholder) | PASS · list mount deferred documented |
| control-hint + real-data §A+§B reused | PASS · hash skip |
| sourceFormReady=no · Live none | PASS |
| compact written | `handoff/po-compact.md` |
| **cấm** implement / e2e / start:std / analy rescan | PASS |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T12:20:00.000Z` · `changeScope=edit_page` · `packKind=list` · `sourceFormReady=no`
