# Data-analy — real-data bind — web-rmms-ph-report-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-road` |
| title | Nhật ký Tuần đường — Live patrol-log-road |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_b6569894` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/report/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-road` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/nhat-ky-tuan-duong` |
| twinRoute | hub `/hoat-dong/bao-cao` · list `/hoat-dong/bao-cao/nhat-ky-tuan-duong` |
| domain | Report · `ReportQueryController` · cite Auth · **cấm** invent PhReportRoad* |
| contentHash | `sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T15:20:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `yes` |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/bao-cao` hàng `journal` → list `/cuc/bao-cao/nhat-ky-tuan-duong` · twin hub nếu có · Live GET `patrol-log-road` list(+detail) RO | Nút placeholder khác (period/sudden/stat/chart/inspect) · ERP.* · Web BFF client · native · POST/PUT/DELETE P1 |
| LOOKUP_STATIC `reportJournal`/`reportJournalSub` · bỏ `placeholder` trên hàng đã wire · auth `next=` · public `/cuc`+hotline | Mock list · hardcode VN · invent PhReportRoadController · bare `/nhat-ky` từ hub |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-report-road.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | report-road → `GET report/patrol-log-road` |
| `rag` | `parts.json` key `feature:web-rmms-ph-report-road` · index-only | — | + `feature:web-rmms-layout` · peer `feature:rpt-nhat-ky-tuan-duong` |
| `peer` | `docs/context/features/rpt-nhat-ky-tuan-duong.md` · `rpt-nhat-ky-tuan-duong-real-data.md` | peer empty | peer toast |
| `mfe` | `ReportHubPage` · HubCards · lookupStatic · index routes | placeholder → wire | — |
| `api` | `GET report/patrol-log-road` · optional `…/export` | empty state | toast retry · **cấm** alert |
| `bff` | Mobile.Bff `:5202` · `mobile-bff/api/v1/report/**` | 503 | retry · **cấm** Web BFF |
| `domain-map` | Report · peer `rpt-nhat-ky-tuan-duong` | — | **GAP** slug `web-rmms-ph-report-road` · **cấm ERP.*** |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.journal | reportJournal / reportJournalSub | Button/Nav | LOOKUP_STATIC | — | route `/cuc/bao-cao/nhat-ky-tuan-duong` | yes | n/a |
| hub.placeholder | placeholder | — | LOOKUP_STATIC | — | **remove** on wired `journal` | yes | n/a |
| hub.twin | same keys | Button/Nav | LOOKUP_STATIC | — | `/hoat-dong/bao-cao/nhat-ky-tuan-duong` nếu twin | yes | n/a |
| list.search | search | Text/Search | copy | `…/patrol-log-road?search`/`q` | — | yes | n/a |
| list.from/to | from/to | Date filter | — | query | — | yes | n/a |
| list.routeId | routeId | Search/Select RO | road-route opt | query | — | yes | n/a |
| list.day | day / checkedAt | Text RO | — | list item | — | yes | n/a |
| list.route | route / routeName | Text RO | — | list item | — | yes | n/a |
| list.staff | patrolStaff | Text RO | — | list item | — | yes | n/a |
| list.km | locationKm / chainageLabel | Text RO | — | list item | — | yes | n/a |
| list.location | locationText | Text RO | — | list item | — | yes | n/a |
| list.content | weatherAndEvent / content | Text RO | — | list item | — | yes | n/a |
| list.action | onSiteAction | Text RO | — | list item | — | yes | n/a |
| list.note | supervisorNote / note | Text RO | — | list item | — | yes | n/a |
| list.status | status / statusLabel | Text RO | — | list item | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| detail.* | ReportPatrolLogRoadRowDto RO | Text RO | — | same list row / id | — | yes | n/a |
| export | CSV | Button opt | — | `GET …/patrol-log-road/export` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-duong` | yes | n/a |

**Live path (HARD):** `GET http://localhost:5202/mobile-bff/api/v1/report/patrol-log-road`  
Query cite controller: `type` · `staffId` · `routeId` · `zoneOrgCode` · `vpOrgCode` · `assigneeCode` · `from` · `to` · `search` · `q` · `page` · `pageSize`.  
Optional: `GET …/report/patrol-log-road/export` (CSV) — P1 phone **không** bắt buộc.  
API mirror: `api/v1/report/patrol-log-road` · Web BFF cite-only `web-bff/api/v1/report/patrol-log-road`.  
DTO: `ReportPatrolLogRoadRowDto` (Id, BookId, BookNo, EntryId, Day, CheckedAt, Route, PatrolStaffId, PatrolStaff, LocationKm, LocationText, WeatherAndEvent, OnSiteAction, SupervisorNote, Note, Status, StatusLabel, RouteName, ChainageLabel, Content, PhotoIds, Photos).  
**Cấm** invent PhReportRoad domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** POST/PUT/DELETE trên slug này · **cấm** seed khi empty (peer GAP-NKTD-SRC-01).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `reportJournal`/`reportJournalSub` | hardcode VN mới |
| patrol-log-road | `GET mobile-bff/api/v1/report/patrol-log-road` | ReportQueryController · CsdlBookEntry / sổ live | invent path · mock · seed |
| export CSV | `GET …/patrol-log-road/export` | same | invent export path |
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
| Phone 430 · edit_page · 1 nút Nhật ký Tuần đường | PASS (doc) |
| Live GET report/patrol-log-road (+ optional export) | PASS cite API+BFF+controller |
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

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:4c5491f72362dc5fb7fdfea1d7679b39c03a6c2970cbced891e283d9c4f3e985` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T15:20:00.000Z` · `changeScope=edit_page`
