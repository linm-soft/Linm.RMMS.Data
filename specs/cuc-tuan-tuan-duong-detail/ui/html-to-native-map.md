# HTML → native map — cuc-tuan-tuan-duong-detail

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-tuan-tuan-duong-detail`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title **Chi tiết tuần đường** dual · leading back |
| `.nav-btn` / `.icon-btn` back `#i-chevron-left` | `LinmTopBar` leading | pop `cuc-tuan-tuan-duong` · iOS text «Tuần đường» + chevron · Android icon-only |
| `.detail-field` Mã | `LinmDetailField` | label **13** / value **≥16** · DTO `code` · **hide-null** |
| `.detail-field` Loại tuần | `LinmDetailField` | DTO `patrolType` · hide-null |
| `.detail-field` Tuyến | `LinmDetailField` | `shownRouteName(routeName, route)` · hide-null |
| `.detail-field` KM | `LinmDetailField` | `chainageKmOnly(fromKm,toKm)` · hide-null |
| `.detail-field` Trạng thái | `LinmDetailField` | DTO `status` raw · hide-null |
| `.detail-field` Ngày tuần | `LinmDetailField` | DateText ICT `plannedDate` · hide-null |
| `.detail-field` Bắt đầu | `LinmDetailField` | DateText ICT `startedAt` · hide-null |
| `.detail-field` Người tuần | `LinmDetailField` | displayName \|\| userName \|\| assigneeCode · hide-null |
| `.detail-field` Khu | `LinmDetailField` | khuName \|\| zoneOrgName \|\| assigneeOrgName · hide-null |
| `.detail-field` Điểm tuần | `LinmDetailField` | `checkInCount` string · **cấm** nested nav |
| `.detail-field` Phủ sóng | `LinmDetailField` | `{round(coveragePercent)}%` · display only |
| `.detail-field` Ghi chú | `LinmDetailField` | DTO `note` · hide-null |
| `.empty` miss | EmptyChrome | `detailMiss` · `data-field=emptyState` |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | `errorRetry` · re-GET same id |
| `.loading` | Progress / HintText | `patrolRoad.loading` |
| toast | Toast | `loadError` · **cấm** `window.alert` |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| code / patrolType / status / note | GET `patrol/sessions/{id}` → dto.* · empty → **hide** (cấm «—») |
| route | derived `shownRouteName` · hide-null |
| km | derived `chainageKmOnly` · hide-null |
| plannedDate / startedAt | ICT display · hide-null |
| user / zone | fallback chain · hide-null |
| checkInCount | count text · **cấm** nested check-ins |
| coveragePercent | `{n}%` · **cấm** PATCH |
| emptyMiss | null / 404 / missing id |
| btnRetry | re-GET · missing id vẫn show empty (không GET) |
| toastErr | 4xx/5xx/catch · **cấm** fake 200 |
| nav key | path `:id` / route Id |
| write | **—** mọi field · **cấm** POST/PUT/DELETE/check-in |
| map | **none** · **cấm** embed GPS |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Cấm:** raw `NavigationBar` / M3 bar / `TabView` · WebView HTML · `mfeStdUrl` · invent write API · Tab 5 trên slug · ERP.* · «—» filler · pinMap/FAB.

## Version meta

| Field | Value |
|-------|-------|
| skillId | html-to-native-design |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:a3daad73+cttd-detail-htmlmap-20261119 |
| priorContentHash | sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149 |
| taskId | `task_417dbc02` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
