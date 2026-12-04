# HTML → native map — cuc-tuan-tuan-kiem-detail

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-tuan-tuan-kiem-detail`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title **Chi tiết phát hiện** dual · leading back |
| `.nav-btn` / `.icon-btn` back `#i-chevron-left` | `LinmTopBar` leading | pop `cuc-tuan-tuan-kiem` · iOS text «Tuần kiểm» + chevron · Android icon-only |
| `.detail-field` Mã | `LinmDetailField` | label **13** / value **≥16** · DTO `code` · hide-null |
| `.detail-field` Loại | `LinmDetailField` | DTO `findingKind` |
| `.detail-field` Trạng thái | `LinmDetailField` | DTO `status` raw |
| `.detail-field` Hạng mục | `LinmDetailField` | DTO `hangMuc` |
| `.detail-field` KM | `LinmDetailField` | `chainageKmOnly(chainageSpanText(kmFrom,kmTo), sessionRoute)` |
| `.detail-field` Phía | `LinmDetailField` | DTO `side` |
| `.detail-field` Phạm vi | `LinmDetailField` | DTO `scope` |
| `.detail-field` Nguồn | `LinmDetailField` | DTO `source` |
| `.detail-field` Tuyến | `LinmDetailField` | DTO `sessionRoute` |
| `.detail-field` Hạn xử lý | `LinmDetailField` | `dueAt` ICT DateText |
| `.detail-field` Mô tả | `LinmDetailField` | DTO `description` |
| `.empty` miss | EmptyChrome | `detailMiss` · `data-field=emptyState` |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | `errorRetry` · re-GET same id |
| `.loading` | Progress / HintText | LOOKUP `loading` |
| toast | Toast | `loadError` · **cấm** `window.alert` |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| code / findingKind / status / hangMuc / side / scope / source / sessionRoute / description | GET `patrol/findings/{id}` → dto.* · hide-null |
| km | derived kmFrom/kmTo + sessionRoute · hide nếu empty |
| dueAt | ICT display · hide nếu empty |
| emptyMiss | null / 404 / missing id |
| btnRetry | re-GET · missing id vẫn show empty (không GET) |
| toastErr | 4xx/5xx/catch · **cấm** fake 200 |
| nav key | path `:id` / route Id |
| write | **—** mọi field · **cấm** POST/PUT/DELETE / recheck |
| map | `none` · **cấm** embed / pinMap P1 |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Cấm:** raw `NavigationBar` / M3 bar / `TabView` · WebView HTML · `mfeStdUrl` · invent write API · Tab 5 trên slug · ERP.* · embed map · pinMap.

## Version meta

| Field | Value |
|-------|-------|
| skillId | html-to-native-design |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:cttkd-detail-htmlmap-20261119-025500 |
| taskId | `task_8b7188a3` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
