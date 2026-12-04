# HTML → native map — cuc-mang-luoi-detail

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-mang-luoi-detail`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title **Chi tiết tuyến** dual · leading back |
| `.nav-btn` / `.icon-btn` back `#i-chevron-left` | `LinmTopBar` leading | pop `cuc-mang-luoi` · iOS text «Mạng lưới» + chevron · Android icon-only |
| `.detail-field` Mã | `LinmDetailField` | label **13** / value **≥16** · DTO `code` · empty → `—` |
| `.detail-field` Tên | `LinmDetailField` | DTO `name` |
| `.detail-field` Loại tuyến | `LinmDetailField` | DTO `routeKind` |
| `.detail-field` Cấp đường | `LinmDetailField` | DTO `roadClass` · empty → `—` |
| `.detail-field` Tuyến cha | `LinmDetailField` | show khi `parentName`\|\|`parentCode` · `{code} — {name}` · **ẩn** nếu thiếu |
| `.detail-field` Ghi chú | `LinmDetailField` | show khi `notes.trim()` · **ẩn** nếu empty |
| `.empty` miss | EmptyChrome | `netDetailMiss` · `data-field=emptyState` |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | `errorRetry` · re-GET same id |
| `.loading` | Progress / HintText | `netLoading` |
| toast | Toast | `netLoadError` · **cấm** `window.alert` |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| code / name / routeKind / roadClass | GET `integration/road-routes/{id}` → dto.* · empty string → `—` |
| parent | `parentCode` / `parentName` · format `{code} — {name}` · thiếu cả hai → **ẩn** |
| notes | `notes` · trim empty → **ẩn** |
| emptyMiss | null / 404 / missing id |
| btnRetry | re-GET · missing id vẫn show empty (không GET) |
| toastErr | 4xx/5xx/catch · **cấm** fake 200 |
| nav key | path `:id` / route Id |
| write | **—** mọi field · **cấm** POST/PUT/DELETE |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Cấm:** raw `NavigationBar` / M3 bar / `TabView` · WebView HTML · `mfeStdUrl` · invent write API · Tab 5 trên slug · ERP.*.

## Version meta

| Field | Value |
|-------|-------|
| skillId | html-to-native-design |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T00:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
| taskId | `task_e3e789c1` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
