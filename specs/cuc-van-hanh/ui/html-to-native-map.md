# HTML → native map — cuc-van-hanh

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-van-hanh`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title GET `name` / «Vận hành» dual · leading back |
| `.nav-btn` / `.icon-btn` back | `LinmTopBar` leading | pop `cuc-khu` · iOS chevron · Android icon-only |
| `.filter-row` | `LinmFilterRow` | LOOKUP `dash.filter` · meta `dd/MM – dd/MM` |
| `.sheet` | `LinmBottomSheet` | LOOKUP `dash.filterTitle` |
| `.date-from` / `.date-to` | `LinmDateField` | draft ISO → qs GET |
| `.btn-today` | `LinmSecondaryButton` | `ictToday()` |
| `.btn-apply` | `LinmPrimaryButton` | apply · close · re-GET |
| `.dash-grid` `.hub-tile` lead×3 | `LinmHubTile` | patrol / inspect / incident |
| `.sec-work` | `LinmSectionLabel` | ẩn khi work empty |
| `.hub-tile` work×4 | `LinmHubTile` | new / prog / done / over |
| `.glyph` | DashIco 22 | circle Glyph · **cấm** invent set |
| `.skel` | Skeleton | skelBar ×4 · aria-busy |
| `.empty` | EmptyChrome blank | no token · **không** GET |
| `.error-band` | ErrorBand Text | «Không tải được số liệu.» |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | re-GET same zone+from+to |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| title | GET `name` · fallback LOOKUP `infra.ops` / «Vận hành» |
| filterBtn / draft* / apply | local from/to → qs GET · **không** write API |
| cardPatrol | GET `patrolCount` → nav `giam-sat` |
| cardInspect | GET `inspectCount` → nav `cuc-phien` |
| cardIncident | GET `incidentCount` → nav `van-de` |
| cardWork* | GET `work*Count` → nav `cong-viec` + status/overdue |
| errLoad / btnRetry | catch → ErrorBand + re-GET · **cấm** fake 200 |
| write | **—** mọi field · **cấm** POST/PUT/DELETE |
| sibling list | **không** bind GET trên owner hub |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A** · HubTile + FilterSheet dual.

**Cấm:** raw `NavigationBar` / M3 bar / `TabView` · WebView HTML · `mfeStdUrl` · invent write API · Tab 5 trên slug · ERP.* · MapLibre · toolbar/export · invent icon set.

## Version meta

| Field | Value |
|-------|-------|
| skillId | html-to-native-design |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T09:25:00.000Z` |
| versionGate | ok |
| contentHash | sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea |
| taskId | `task_68ccb4f7` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
