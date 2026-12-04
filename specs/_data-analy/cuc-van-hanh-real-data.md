# Real-data bind — cuc-van-hanh

| | |
|---|---|
| feature | `cuc-van-hanh` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy `cuc/zones/.../dashboard` · same BE |
| taskId | `task_e1c49667` |
| packKind | `hub` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `cuc-van-hanh.md` · `CucBoardController.GetDashboard` · URL-MAP · `CucOpsPage` · BFF table | no token → blank · **cấm** mock counts | toast/band + Retry · **cấm** fake success |
| `static` | LOOKUP `CUC_LOOKUP_STATIC` `dash.*` `infra.ops` `loadError` `retry` | — | — |
| `derived` | `ictToday()` ICT · `cucDashboardLinks(groupKey,from,to)` | — | — |
| `derived` | dayText `YYYY-MM-DD` → `dd/MM/yyyy` filter meta | — | — |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | (detail.name) | NavTitle | LOOKUP `infra.ops` | GET `name` | — | yes | yes |
| filterBtn | Lọc thời gian | FilterRow | LOOKUP `dash.filter` | local from/to | — | yes | yes |
| draftFrom / draftTo | Từ / Đến ngày | DateField | LOOKUP | local draft → qs GET | — | yes | yes |
| btnToday / btnApply | Hôm nay / Áp dụng | Button | LOOKUP | local · re-GET | — | yes | yes |
| cardPatrol | Tuần đường | HubTile | LOOKUP `dash.patrol` | GET `patrolCount` | — | yes | yes |
| cardInspect | Tuần kiểm | HubTile | LOOKUP `dash.inspect` | GET `inspectCount` | — | yes | yes |
| cardIncident | Sự cố | HubTile | LOOKUP `dash.incident` | GET `incidentCount` | — | yes | yes |
| secWork | Công việc | SectionLabel | LOOKUP `dash.work` | local (ẩn nếu empty) | — | yes | yes |
| cardWorkNew | Tạo mới | HubTile | LOOKUP `dash.new` | GET `workNewCount` | — | yes | yes |
| cardWorkProg | Đang thực hiện | HubTile | LOOKUP `dash.progress` | GET `workInProgressCount` | — | yes | yes |
| cardWorkDone | Hoàn thành | HubTile | LOOKUP `dash.done` | GET `workDoneCount` | — | yes | yes |
| cardWorkOver | Trễ hạn | HubTile | LOOKUP `dash.overdue` | GET `workOverdueCount` | — | yes | yes |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | LOOKUP | re-GET | — | yes | yes |
| navBack | (back) | BackButton | — | local | — | n/a | yes |

§B path **khớp** `cuc-van-hanh-bff-endpoints.md` — **không** invent `cuc-van-hanh` resource · **không** bind sibling list GET trên slug này.

### DTO fields (GET body · `CucZoneDashboardDto`)

| field | UI |
|-------|-----|
| `name` | NavTitle |
| `groupKey` | link qs `group` / inspect `zone` |
| `from` / `to` | filter + link qs |
| `*Count` ×7 | card counts · `toLocaleString('vi-VN')` |

### Card href (nav only · không GET trên owner)

| card | sibling slug | query |
|------|--------------|-------|
| patrol | `giam-sat` | `group` `from` `to` |
| inspect | `cuc-phien` | `zone`=`groupKey` `from` `to` |
| incident | `van-de` | `group` `from` `to` |
| workNew | `cong-viec` | + `status=new` |
| workInProgress | `cong-viec` | + `status=in_progress` |
| workDone | `cong-viec` | + `status=done` |
| workOverdue | `cong-viec` | + `overdue=1` |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Zone code | route `:khuKey` từ `cuc-khu` | Cuc board zones | hardcode zone trong UI |
| Date range | qs `from`/`to` · BE parse | `CucDashboardRules` | invent range API |
| LOOKUP dash.* | static | `lookupStatic.ts` | lệch copy web |

## §D — Map / vẽ

`map: none` — **cấm** MapLibre / GIS trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Dashboard payload | BE GetDashboard | filter apply / retry | GET | 7 cards |
| Loading | local | appear/retry/apply | — | skeleton |
| Error / empty | network / auth / 404 | user retry | GET | band / blank |
| Offline | — | network | — | error + Retry |

`progress: none` — không % entity trên hub (counts = KPI snapshot).

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở = GET 7 counts thật + filter + nav sibling» · dual empty/error |
| Design | control-map §B · filter sheet dual · **cấm** invent toolbar/export |
| SA | giữ `cuc/zones/.../dashboard` · **cấm invent** write |
| Dev iOS+Android | cùng §B · prefix mobile-bff · proxy catch-all · `cucDashboardLinks` parity |

## § Cấm

- Mock / `demoItems` / hardcode counts khi BFF OK → **GAP-MOB-REAL-02**
- Invent `cuc-van-hanh` API · ERP.* · mfeStdUrl · WebView
- Bind sibling list GET trên owner hub
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**
- Typed CRUD / export toolbar trên hub pack

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T09:12:49.000Z |
| versionGate | ok |
| contentHash | sha256:b17eda30ff5115dc7c4bfb51493a1105357d7d1e41490b8c031e403a8280b658 |
| taskId | `task_e1c49667` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
