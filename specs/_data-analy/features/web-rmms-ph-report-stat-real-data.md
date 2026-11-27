# Data-analy — real-data bind — web-rmms-ph-report-stat

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-stat` |
| title | Thống kê, tổng hợp — Live maintenance-summary + assets |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_c2a85df7` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/report/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-stat` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/thong-ke` |
| twinRoute | hub `/hoat-dong/bao-cao` · list `/hoat-dong/bao-cao/thong-ke` |
| domain | Report · `ReportQueryController` · cite Auth · **cấm** invent ReportStat* |
| contentHash | `sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T14:20:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `yes` |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/bao-cao` hàng `stat` → list `/cuc/bao-cao/thong-ke` · twin hub nếu có · Live GET summary(+KPI) + assets RO | Nút placeholder khác (period/sudden/chart/journal/inspect) · ERP.* · Web BFF client · native · POST/PUT/DELETE P1 |
| LOOKUP_STATIC `reportStat` · bỏ `placeholder` trên hàng đã wire · auth `next=` · public `/cuc`+hotline | Mock list · hardcode VN · invent ReportStatController · bind worklogs-as-stat |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-report-stat.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | report-stat Live cite |
| `rag` | `parts.json` key `feature:web-rmms-ph-report-stat` · index-only | — | + `feature:web-rmms-layout` |
| `mfe` | `ReportHubPage` · HubCards · lookupStatic · paths | placeholder → wire | — |
| `api` | `GET report/maintenance-summary` · `GET report/assets` | empty state | toast retry · **cấm** alert |
| `bff` | Mobile.Bff `:5202` · `mobile-bff/api/v1/report/**` | 503 | retry · **cấm** Web BFF |
| `domain-map` | Report domain · peers period/sudden | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | Research report-stat · desktop BaoCao report query | peer empty | peer toast |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.stat | reportStat | Button/Nav | LOOKUP_STATIC | — | route `/cuc/bao-cao/thong-ke` | yes | n/a |
| hub.placeholder | placeholder | — | LOOKUP_STATIC | — | **remove** on wired `stat` | yes | n/a |
| hub.twin | reportStat | Button/Nav | LOOKUP_STATIC | — | twin list path nếu tile có | yes | n/a |
| list.search | search | Text/Search | copy | `…/maintenance-summary?search`/`q` | — | yes | n/a |
| list.from/to | from/to | Date filter | — | query | — | yes | n/a |
| list.workType | workType | Text/Select RO | — | query optional | — | yes | n/a |
| kpi.total | TotalCount | Text RO | — | summary.Kpis | — | yes | n/a |
| kpi.new | NewCount | Text RO | — | summary.Kpis | — | yes | n/a |
| kpi.inProgress | InProgressCount | Text RO | — | summary.Kpis | — | yes | n/a |
| kpi.done | DoneCount | Text RO | — | summary.Kpis | — | yes | n/a |
| kpi.cancelled | CancelledCount | Text RO | — | summary.Kpis | — | yes | n/a |
| kpi.emergency | EmergencyCount | Text RO | — | summary.Kpis | — | yes | n/a |
| list.code | Code | Text RO | — | summary Items | — | yes | n/a |
| list.title | Title | Text RO | — | summary Items | — | yes | n/a |
| list.day | Day | Text RO | — | summary Items | — | yes | n/a |
| list.route | Route | Text RO | — | summary Items | — | yes | n/a |
| list.workTypeLabel | WorkTypeLabel | Text RO | — | summary Items | — | yes | n/a |
| list.statusLabel | StatusLabel | Text RO | — | summary Items | — | yes | n/a |
| list.team | TeamName | Text RO | — | summary Items | — | yes | n/a |
| list.progress | ProgressPercent | Text RO | — | summary Items | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| assets.route | Route | Text RO | — | `GET …/report/assets` | — | yes | n/a |
| assets.item | Item | Text RO | — | assets Items | — | yes | n/a |
| assets.qty | Qty | Text RO | — | assets Items | — | yes | n/a |
| assets.unit | Unit | Text RO | — | assets Items | — | yes | n/a |
| assets.condition | Condition | Text RO | — | assets Items | — | yes | n/a |
| assets.updatedAt | UpdatedAt | Text RO | — | assets Items | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/bao-cao/thong-ke` | yes | n/a |

**Cấm** invent ReportStat domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** write APIs P1 · **cấm** bind `report/worklogs` như thống kê tờ.

### Live paths (prefix)

- API: `GET api/v1/report/maintenance-summary` · `GET api/v1/report/assets`  
- Mobile BFF: `GET mobile-bff/api/v1/report/maintenance-summary` · `GET mobile-bff/api/v1/report/assets`  
- Web BFF (cite only): `GET web-bff/api/v1/report/maintenance-summary` · `…/assets`  
- Optional export cite-only (P1 **không** bắt buộc): `…/maintenance-summary/export` · `…/assets/export`

### Query (summary)

`type` · `workType` · `routeId` · `teamId` · `from` · `to` · `search` · `q` · `page` · `pageSize`

### Query (assets)

`type` · `routeId` · `status` · `from` · `to` · `search` · `period` · `zoneOrgCode` · `segmentCode` · `vpOrgCode` · `assigneeCode` · `page` · `pageSize`

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ | hardcode VN mới · invent `reportStatSub` |
| maintenance-summary | `GET mobile-bff/api/v1/report/maintenance-summary` | ReportQuery · WorkOrder live | invent path · mock |
| report-assets | `GET mobile-bff/api/v1/report/assets` | ReportQuery · RoadAsset | invent path |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | **không** trên slug này · peer `/ban-do` cite only |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút | PASS (doc) |
| Live maintenance-summary + assets | PASS cite API/BFF |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD | **Out** P1 |
| sourceFormReady | yes |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list+KPI RO · no demo · 1 nút · bỏ placeholder `stat` |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Report row · Mobile.Bff report proxy |
| Dev | wire + Live GET · no invent controller |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T14:20:00.000Z` · `changeScope=edit_page`
