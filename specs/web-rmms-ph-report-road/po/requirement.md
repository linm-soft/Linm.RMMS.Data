# PO — Requirement — web-rmms-ph-report-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-road` |
| title | Nhật ký Tuần đường |
| packKind | `list` (CTX note=`report` · STATUS/packet=`list`) |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · **không** ERP Kind B · **không** write P1 |
| demo | **N/A** · **cấm** demo HTML / mock SSOT |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · phone `max-width: 430px` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Report · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-report-road` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-road` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/nhat-ky-tuan-duong` |
| twinRoute | hub `/hoat-dong/bao-cao` · list `/hoat-dong/bao-cao/nhat-ky-tuan-duong` |
| contentHash | `sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| taskId | `task_f7141384` |
| status | `confirmed` |
| writtenAt | `2026-11-14T15:25:00.000Z` |
| prior | data_analy=`confirmed` · compact=`handoff/data_analy-compact.md` |

> Analy hash-skip · **cấm** re-scan demo. Labels: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC · **cấm** hardcode VN mới.

## 1. Goal

Một nút hub **Nhật ký Tuần đường** (`journal`): giữ `reportJournal` + `reportJournalSub`, bỏ `data-placeholder` / «Chưa có màn hình.», Nav → list Live `GET report/patrol-log-road`. **Cấm** nút anh em. **Cấm** invent PhReportRoad*.

## 2. Screens / zones

| id | route | AC |
|----|-------|-----|
| PH-00 | phone frame | ≤430px · **cấm** desktop chrome / native |
| PH-HUB | `/cuc/bao-cao` | tile `journal` · LOOKUP reportJournal/Sub · wire `to` list · bỏ placeholder hàng đã wire · `subKey=reportJournalSub` |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | cùng wire nếu hàng có |
| PH-01 | `/cuc/bao-cao/nhat-ky-tuan-duong` | back → hub · title = reportJournal |
| PH-02 | search/filter | Text/Search `search`/`q` · optional Date `from`/`to` · optional `routeId` · **filterBar Kind B = N/A** |
| PH-03 | list | rows Day/Route/Staff/Km/Content/Status (+ location/action/note nếu có) · pager `page`/`pageSize` · RO |
| PH-04 | empty/error | empty catalog · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail RO optional |
| PH-10 | `…/nhat-ky-tuan-duong/:id` | Detail RO DTO · back → list |
| PH-STD | `/web-rmms-ph-report-road` | alias → product list (GAP-PH-ROUTE-ALIAS) |
| PH-AUTH | `/dang-nhap?next=` | chưa token → replace `next=/cuc/bao-cao/nhat-ky-tuan-duong` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

Sheet ref (Design): `docs/img/layout/home-support.jpg` · `layout-10-11.jpg`

## 3. List AC (packKind=list)

| AC | Rule |
|----|------|
| L-01 | Hub 1 nút `journal` only · **cấm** period/sudden/stat/chart/inspect |
| L-02 | List load Live GET · **cấm** mock/seed empty |
| L-03 | Search/filter reload GET · phone compact · **không** LinErpListFilterBar |
| L-04 | Row fields bind DTO `ReportPatrolLogRoadRowDto` · RO |
| L-05 | Pager `page`/`pageSize` |
| L-06 | Empty/error toast · no alert |
| L-07 | Auth gate + public keep |
| L-08 | Labels LOOKUP only |
| L-09 | Export CSV optional P1 · không block DoD |

## 4. Report AC (surface report · packKind=list)

| AC | Rule |
|----|------|
| R-01 | Domain Report · path `patrol-log-road` · cite peer `rpt-nhat-ky-tuan-duong` |
| R-02 | Query cite: `from`/`to`/`routeId`/`search`/`q`/`page`/`pageSize` (+ type/staff/org opt) |
| R-03 | **Cấm** POST/PUT/DELETE P1 |
| R-04 | Mobile.Bff `mobile-bff/api/v1/report/**` · **cấm** Web BFF client |
| R-05 | **Cấm** invent PhReportRoadController / PhReportRoad* DTO |
| R-06 | Optional export `GET …/patrol-log-road/export` |

## 5. Live bind (from real-data §A+§B)

| uiField | controlHint | bind |
|---------|-------------|------|
| hub.journal | Button/Nav | → `/cuc/bao-cao/nhat-ky-tuan-duong` · keys reportJournal/Sub · remove placeholder |
| hub.twin | Button/Nav | twin list nếu có |
| list.search | Text/Search | `?search`/`q` |
| list.from/to | Date | query |
| list.routeId | Search/Select RO | query opt · Integration road-routes |
| list.day…status | Text RO | DTO fields |
| list.pager | Pager | page/pageSize |
| detail.* | Text RO | same DTO / id |
| export | Button opt | GET …/export |
| auth.gate | Navigate | `/dang-nhap?next=` |

**Live:** `GET http://localhost:5202/mobile-bff/api/v1/report/patrol-log-road`

## 6. Leave / Out

- Sibling hub: period · sudden · stat · chart · `reportInspect`
- ERP.* · Web BFF client · native iOS/Android
- Write CRUD · invent controller · mock/demo SSOT · seed empty
- GPS / MapService · Kind B filter bar
- Legacy bare `/nhat-ky` · `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` từ hub
- Copy desktop peer chrome

## 7. Open → SA / Design / Dev

| id | Owner | Note |
|----|-------|------|
| GAP-PH-DOMAIN-MAP | SA | row slug Report · cite patrol-log-road |
| GAP-PH-ROUTE-ALIAS | Design/Dev | std alias → product |
| GAP-PH-MOBILE-BFF | SA/Dev | verify proxy report/** |
| NOTE-SUBKEY | Dev | wire subKey=reportJournalSub |
| NOTE-EXPORT | Design/Dev | optional P1 |
| NOTE-PEER-* / OLD-ROUTE / PACKKIND / SCOPE | — | out / note only |

## 8. DoD PO

- [x] changeScope=`edit_page` · packKind=`list` · 1 nút journal
- [x] Screens PH-* + List AC + Report AC
- [x] Leave/Out rõ · Auth + public
- [x] Live bind §B · **cấm** invent / ERP / mock
- [x] Handoff Design · compact written
- [x] STATUS lock PO · roles sau pending

## 9. Handoff Design

| Need | Value |
|------|-------|
| Prototype | Phone 430 · zones PH-HUB → PH-01..PH-04 (+PH-10 opt) |
| reviewUrl | Design chốt |
| control-map | inventory controlHint · 1 nút wire |
| sheet | home-support.jpg · layout-10-11.jpg |
| filterBar | N/A |
| next | `/agent-design` · autoApprove=ON |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T15:25:00.000Z` · `changeScope=edit_page` · `status=confirmed`
