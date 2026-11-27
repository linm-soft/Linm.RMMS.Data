# Data-analy — real-data bind — web-rmms-ph-report-inspect

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-inspect` |
| title | Nhật ký Tuần kiểm — Live patrol-log-inspect |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_952b0f88` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/report/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-inspect` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/nhat-ky-tuan-kiem` |
| twinRoute | hub `/hoat-dong/bao-cao` · list `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` |
| domain | Report · `ReportQueryController` · cite Auth · **cấm** invent PhReportInspect* |
| contentHash | `sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.8` |
| analyzedAt | `2026-11-14T15:50:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `yes` |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/bao-cao` hàng `inspect` → list `/cuc/bao-cao/nhat-ky-tuan-kiem` · twin hub nếu có · Live GET `patrol-log-inspect` list(+detail) RO | Nút placeholder khác (period/sudden/stat/chart/journal) · ERP.* · Web BFF client · native · POST/PUT/DELETE P1 |
| LOOKUP_STATIC `reportInspect`/`reportInspectSub` · bỏ `placeholder` trên hàng đã wire · auth `next=` · public `/cuc`+hotline | Mock list · hardcode VN · invent PhReportInspectController · bare `/nhat-ky` / `/tuan-kiem` từ hub |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-report-inspect.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | report-inspect → `GET report/patrol-log-inspect` |
| `rag` | `parts.json` key `feature:web-rmms-ph-report-inspect` · index-only | — | + `feature:web-rmms-layout` · peer `feature:rpt-nhat-ky-tuan-kiem` |
| `peer` | `docs/context/features/rpt-nhat-ky-tuan-kiem.md` · `rpt-nhat-ky-tuan-kiem-control-hint.md` | peer empty | peer toast |
| `mfe` | `ReportHubPage` · HubCards · lookupStatic · index routes | placeholder → wire | — |
| `api` | `GET report/patrol-log-inspect` · optional `…/export` | empty state | toast retry · **cấm** alert |
| `bff` | Mobile.Bff `:5202` · `mobile-bff/api/v1/report/**` | 503 | retry · **cấm** Web BFF |
| `domain-map` | Report · peer `rpt-nhat-ky-tuan-kiem` | — | **GAP** slug `web-rmms-ph-report-inspect` · **cấm ERP.*** |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` | — | hardcode VN |
| `sourceForm` | `InspectionLogBook` · `InspectionEntry` (CSDL §3.8 / peer rpt) | — | **cấm** CRUD sổ P1 |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.inspect | reportInspect / reportInspectSub | Button/Nav | LOOKUP_STATIC | — | route `/cuc/bao-cao/nhat-ky-tuan-kiem` | yes | n/a |
| hub.placeholder | placeholder | — | LOOKUP_STATIC | — | **remove** on wired `inspect` | yes | n/a |
| hub.twin | same keys | Button/Nav | LOOKUP_STATIC | — | `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` nếu twin | yes | n/a |
| list.search | search | Text/Search | copy | `…/patrol-log-inspect?search`/`q` | — | yes | n/a |
| list.from/to | from/to | Date filter | — | query | — | yes | n/a |
| list.routeId | routeId | Search/Select RO | road-route opt | query | — | yes | n/a |
| list.day | day / inspectedAt | Text RO | — | list item | — | yes | n/a |
| list.route | route / routeName | Text RO | — | list item | — | yes | n/a |
| list.staff | inspectorStaff | Text RO | — | list item | — | yes | n/a |
| list.kmFrom | kmFrom | Text RO | — | list item | — | yes | n/a |
| list.kmTo | kmTo | Text RO | — | list item | — | yes | n/a |
| list.chainage | chainageLabel | Text RO | — | list item | — | yes | n/a |
| list.position | position | Text RO | — | list item | — | yes | n/a |
| list.workItem | workItemProposal | Text RO | — | list item | — | yes | n/a |
| list.condition | conditionDetail / content | Text RO | — | list item | — | yes | n/a |
| list.estimatedQty | estimatedQty | Text RO | — | list item | — | yes | n/a |
| list.opinion | inspectorOpinion | Text RO | — | list item | — | yes | n/a |
| list.receiver | receiverNote | Text RO | — | list item | — | yes | n/a |
| list.action | requiredAction | Text RO | — | list item | — | yes | n/a |
| list.dueAt | dueAt | Text RO | — | list item | — | yes | n/a |
| list.doneQty | doneQty | Text RO | — | list item | — | yes | n/a |
| list.doneQuality | doneQuality | Text RO | — | list item | — | yes | n/a |
| list.doneAt | doneAt | Text RO | — | list item | — | yes | n/a |
| list.status | status / statusLabel | Text RO | — | list item | — | yes | n/a |
| list.entryKind | entryKind | Text RO | — | list item | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| detail.* | ReportPatrolLogInspectRowDto RO | Text RO | — | same list row / id | — | yes | n/a |
| export | CSV | Button opt | — | `GET …/patrol-log-inspect/export` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-kiem` | yes | n/a |

**Live path (HARD):** `GET http://localhost:5202/mobile-bff/api/v1/report/patrol-log-inspect`  
Query cite controller: `type` · `staffId` · `routeId` · `zoneOrgCode` · `vpOrgCode` · `assigneeCode` · `from` · `to` · `search` · `q` · `page` · `pageSize`.  
Optional: `GET …/report/patrol-log-inspect/export` (CSV) — P1 phone **không** bắt buộc.  
API mirror: `api/v1/report/patrol-log-inspect` · Web BFF cite-only `web-bff/api/v1/report/patrol-log-inspect`.  
DTO: `ReportPatrolLogInspectRowDto` (Id, BookId, BookNo, EntryId, Day, InspectedAt, Route, InspectorStaffId, InspectorStaff, KmFrom, KmTo, Position, WorkItemProposal, ConditionDetail, EstimatedQty, InspectorOpinion, ReceiverNote, RequiredAction, DueAt, DoneQty, DoneQuality, DoneAt, Status, StatusLabel, EntryKind, RouteName, ChainageLabel, Content, PhotoIds, Photos).  
**Cấm** invent PhReportInspect domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** POST/PUT/DELETE trên slug này · **cấm** seed khi empty.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `reportInspect`/`reportInspectSub` | hardcode VN mới |
| patrol-log-inspect | `GET mobile-bff/api/v1/report/patrol-log-inspect` | ReportQueryController · InspectionLogBook / InspectionEntry | invent path · mock · seed |
| export CSV | `GET …/patrol-log-inspect/export` | same | invent export path |
| road-route (opt) | `GET …/integration/road-routes/search` | Integration | invent route table |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | **không** trên slug này · peer map/check-in cite only |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile · **cấm** GPS bắt buộc |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Nhật ký Tuần kiểm | PASS (doc) |
| Live GET report/patrol-log-inspect (+ optional export) | PASS cite API+BFF+controller |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD | **Out** P1 |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list RO · no demo · 1 nút |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Report row + Mobile.Bff proxy |
| Dev | wire + Live GET · no invent controller |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` · `rulesVersion=2026.11.14.8` · `analyzedAt=2026-11-14T15:50:00.000Z` · `changeScope=edit_page`
