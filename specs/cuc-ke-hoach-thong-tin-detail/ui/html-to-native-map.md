# HTML → native map — cuc-ke-hoach-thong-tin-detail

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-ke-hoach-thong-tin-detail`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title **Chi tiết kế hoạch** dual · leading back |
| `.nav-btn` / `.icon-btn` back `#i-chevron-left` | `LinmTopBar` leading | pop `cuc-ke-hoach-thong-tin` · iOS text «Thông tin chung» + chevron · Android icon-only |
| `.detail-field` Mã | `LinmDetailField` | label **13** / value **≥16** · DTO `code` · empty → `—` |
| `.detail-field` Tiêu đề | `LinmDetailField` | DTO `title` |
| `.detail-field` Tuyến | `LinmDetailField` | DTO `routeName` |
| `.detail-field` Loại việc | `LinmDetailField` | LOOKUP `workType.*` |
| `.detail-field` Trạng thái | `LinmDetailField` | LOOKUP `status.*` · `canceled`→cancelled |
| `.detail-field` Hạn | `LinmDetailField` | DateText ICT ymd · empty → `—` |
| `.detail-field` Tiến độ | `LinmDetailField` | `{n}%` · **cấm** PATCH / slider |
| `.detail-field` Đơn vị | `LinmDetailField` | DTO `teamName` |
| `.detail-field` Người nhận | `LinmDetailField` | DTO `assigneeName` |
| `.detail-field` Ghi chú | `LinmDetailField` | `note \|\| description` · empty → `—` |
| `.empty` miss | EmptyChrome | `detailMiss` · `data-field=emptyState` |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | `errorRetry` · re-GET same id |
| `.loading` | Progress / HintText | `planInfo.loading` |
| toast | Toast | `loadError` · **cấm** `window.alert` |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| code / title / routeName / teamName / assigneeName | GET `maintenance/work-orders/{id}` → dto.* · empty string → `—` |
| workType / status | LOOKUP labels · raw code từ DTO |
| dueAt | ICT ymd · empty → `—` |
| progressPercent | display `{n}%` · **cấm** write |
| note | `note \|\| description` · empty → `—` |
| emptyMiss | null / 404 / missing id |
| btnRetry | re-GET · missing id vẫn show empty (không GET) |
| toastErr | 4xx/5xx/catch · **cấm** fake 200 |
| nav key | path `:id` / route Id |
| write | **—** mọi field · **cấm** POST/PUT/DELETE/PATCH |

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
| generatedAt | 2026-11-18T20:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
| taskId | `task_c49cb81c` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
