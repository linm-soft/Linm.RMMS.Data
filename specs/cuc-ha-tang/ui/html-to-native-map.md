# HTML → native map — cuc-ha-tang

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-ha-tang`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title GET `detail.title` / «Hạ tầng» dual · leading back |
| `.nav-btn` / `.icon-btn` back | `LinmTopBar` leading | pop `cuc-khu` · iOS chevron · Android icon-only |
| `.chart-host` `[data-chart=donut]` | `LinmChartHost` Donut | center = Σ `series.km` · blank → `—` |
| `.chart-host` `[data-chart=bars]` | `LinmChartHost` BarList | `series[]` {label,km,color} |
| `.chart-center` | Text (Donut center) | derived · **không** invent field API |
| `.list-row` title | `LinmListRow` leading | `rows[].title` ≥16 |
| `.list-row` meta | `LinmListRow` caption | hide nếu empty · 13 |
| `.list-row` value | `LinmListRow` trailing | `rows[].value` bold ≥16 |
| `.empty` miss | EmptyChrome | «Chưa có sổ hạ tầng.» |
| `.error-band` | ErrorBand Text | «Không tải được số liệu.» |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | re-GET same zone+topic(+id) |
| `.loading` | Progress | aria-busy |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| title | GET `title` · fallback LOOKUP `infra.title` / «Hạ tầng» |
| chartHost | GET `chart` + `series[]` · `donut`\|`bars` only |
| chartCenter | derived Σ `series.km` · blank → `—` |
| rowTitle / rowMeta / rowValue | GET `rows[]` · meta empty → hide |
| emptyMiss | no token / missing / null / 404 |
| errLoad / btnRetry | catch → ErrorBand + re-GET · **cấm** fake 200 |
| nav key | path `:khuKey` / `:topic` · qs `id?` |
| write | **—** mọi field · **cấm** POST/PUT/DELETE |
| overview | **không** bind · owner `cuc-khu` |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A** · ChartHost Donut\|BarList dual.

**Cấm:** raw `NavigationBar` / M3 bar / `TabView` · WebView HTML · `mfeStdUrl` · invent write API · Tab 5 trên slug · ERP.* · MapLibre · toolbar/export · chart type thứ 3.

## Version meta

| Field | Value |
|-------|-------|
| skillId | html-to-native-design |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d |
| taskId | `task_9fcde297` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
