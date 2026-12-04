# HTML → native map — cuc-khu

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-khu`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title = displayZoneName · leading back |
| `.nav-btn` / `.icon-btn` back | `LinmTopBar` leading | pop parent · iOS chevron · Android icon-only |
| `.segment` `[data-field=segWork\|segArea]` | `LinmSegment` | LOOKUP tab.* · qs `mat` local |
| `.as-of` | muted Text | LOOKUP `infra.asOf` |
| `.kpi-grid` `.hub-tile` | `LinmHubTile` | kpiKm…kpiUnit · → ha-tang topic |
| `.ops-tile` | `LinmHubTile` wide | 4 metric · → van-hanh |
| `.donut-host` | `LinmChartHost` Donut | infra `routes[]` |
| `.legend-chip` | Chip / Button | → `tuyen` + id |
| `.office-row` | `LinmListRow` / StackBar | → `van-phong` + id |
| `.summary-row` | SummaryRow | quoc-lo / cao-toc / mat-cat |
| `.route-group` / `.km-stamp` | Text / Stamp | zone `routes[]` |
| `.empty` infra / route / auth | EmptyChrome | emptyInfra / routeEmpty / blank |
| `.error-band` | ErrorBand Text | «Không tải được số liệu.» |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | re-GET zone (+ infra) |
| `.skel-wrap` | Skeleton | aria-busy |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| title | GET zone `name` · state · code |
| segWork / segArea | local qs `mat` · LOOKUP tab.* |
| metricPatrol…Work | GET zone counts |
| routeName / segmentKm | GET zone `routes[]` |
| asOf / emptyInfra | GET infra `asOf` / `available` |
| kpi* | GET infra counts/km |
| donutHost / legend | GET infra `routes[]` |
| officeRow | GET infra `officeBars[]` |
| sumNational / Express / Section | GET infra km/share |
| errLoad / btnRetry | catch → ErrorBand + re-GET · **cấm** fake 200 |
| write | **—** mọi field · **cấm** POST/PUT/DELETE |
| dashboard / detail topic | **không** bind trên owner |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Cấm:** raw `NavigationBar` / M3 bar / invent `TabView` 5 · WebView HTML · `mfeStdUrl` · invent write API · ERP.* · MapLibre · toolbar/export · overview detail bind.

## Version meta

| Field | Value |
|-------|-------|
| skillId | html-to-native-design |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T18:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102 |
| taskId | `task_19e6ffe3` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
