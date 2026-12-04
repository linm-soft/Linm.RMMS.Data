# Real-data bind — cuc-khu

| | |
|---|---|
| feature | `cuc-khu` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy `cuc/zones/{code}` + `.../infrastructure` · same BE |
| taskId | `task_b283a3bb` |
| packKind | `hub` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `cuc-khu.md` · `CucBoardController.GetZone` · URL-MAP · `CucKhuPage` · BFF | no token → blank · routes empty → LOOKUP `route.empty` | toast/band + Retry · **cấm** fake success |
| `api` | `GetInfrastructure` · `InfraDashboard` · `CucInfraRules.Overview` | `available=false` → `—` / LOOKUP `infra.empty` | same Retry |
| `derived` | face từ qs `mat` · displayZoneName(name, state, code) | — | — |
| `seedCite` | Cuc zones + REG-II infra asOf `2026-10-26` | empty OK | Dev/QA seed nếu AC ≥1 REG-II |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | (zone name) | NavTitle | — | GET zone `name` · state · code | — | yes | yes |
| segWork / segArea | tab.* | SegmentTab | LOOKUP | local qs | — | yes | yes |
| metricPatrol…Work | ops 4 | Text/Stat | LOOKUP metric.* | GET zone counts | — | yes | yes |
| routeName / segmentKm | Đoạn tuyến | Text / Stamp | — | GET zone `routes[]` | — | yes | yes |
| routeEmpty | Chưa có đoạn… | EmptyChrome | LOOKUP | local | — | yes | yes |
| asOf / emptyInfra | Số liệu / empty | Text | LOOKUP | GET infra `asOf` / `available` | — | yes | yes |
| kpi* tiles | KPI values | HubTile | — | GET infra counts/km | — | yes | yes |
| donutHost / legend | Cơ cấu tuyến | ChartHost | — | GET infra `routes[]` | — | yes | yes |
| officeRow | Văn phòng | ListRow | — | GET infra `officeBars[]` | — | yes | yes |
| sumNational / Express / Section | summary | SummaryRow | — | GET infra km/share | — | yes | yes |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | LOOKUP | re-GET | — | yes | yes |
| navBack | (back) | BackButton | — | local | — | n/a | yes |

§B path **khớp** `cuc-khu-bff-endpoints.md` — **không** invent `cuc-khu` resource · **không** bind dashboard/detail trên slug này.

### DTO fields (GET body)

**`CucZoneDetailDto`**

| field | UI |
|-------|-----|
| `code` `name` `groupKey` | title / nav state |
| `patrolCount` `peopleCount` `incidentCount` `workCount` | OpsCriterion |
| `routes[]` {routeCode,routeName,segments{kmFrom,kmTo}} | area face |
| `assetTotal` `assets[]` | **không** bind P1 web (unused on CucKhuPage) |

**`CucInfraOverviewDto`**

| field | UI |
|-------|-----|
| `available` `asOf` `code` | empty / muted |
| `km` `bridges` `bridgeKm` `tunnels` `tunnelKm` `nodes` `rests` `tmcs` `offices` `units` | KPI tiles |
| `nationalKm` `expressKm` `mainlineKm` `branchKm` `fourLaneShare` | summary rows |
| `routes[]` {id,label,km,count,color} | donut + legend |
| `officeBars[]` {id,label,province,km,parts[]} | office section |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Zone code | path `:khuKey` / board | Cuc board zones | hardcode chỉ REG-II trong UI |
| Infra topics | tile → sibling | `CucInfraRules.Topics` | invent topic ngoài list |
| Face | qs `mat` | local | invent BE query |

## §D — Map / vẽ

`map: none` — Donut/StackBar = chart kit · **cấm** gắn `/gis/ha-tang` · MapLibre trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Zone + infra payload | BE CucBoard / CucInfraRules | — (RO) | GET ×2 | faces |
| Face | qs `mat` | user segment | — | work / area |
| Loading | local | appear/retry | — | busy |
| Error / empty | network / auth / empty routes | user retry | GET | band / empty |
| Offline | — | network | — | error + Retry |

`progress: none` — không % entity trên hub.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở = zone+infra thật · 2 face · tiles sibling» · dual empty/error |
| Design | control-map §B · segment + KPI grid · **cấm** invent toolbar/export |
| SA | giữ `cuc/zones/{code}` + `.../infrastructure` · **cấm invent** write |
| Dev iOS+Android | cùng §B · prefix mobile-bff · proxy catch-all |

## § Cấm

- Mock / hardcode KPI khi BFF OK → **GAP-MOB-REAL-02**
- Invent `cuc-khu` API · ERP.* · mfeStdUrl · WebView
- Bind dashboard GET / infra detail GET trên owner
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
| generatedAt | 2026-11-19T11:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:aa31e363ec58bac6eea7a27165f5396d7f4b525a14832c059cb549d0fcb48c0c |
| taskId | `task_b283a3bb` |
| status | done |
