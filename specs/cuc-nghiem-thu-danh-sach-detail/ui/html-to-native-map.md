# HTML → native map — cuc-nghiem-thu-danh-sach-detail

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-nghiem-thu-danh-sach-detail`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title **Chi tiết nghiệm thu** dual · leading back |
| `.nav-btn` / `.icon-btn` back `#i-chevron-left` | `LinmTopBar` leading | pop `cuc-nghiem-thu-danh-sach` · iOS text «Nghiệm thu» + chevron · Android icon-only |
| `.detail-field` Mã | `LinmDetailField` | label **13** / value **≥16** · DTO `code` · hide-null |
| `.detail-field` Mẫu | `LinmDetailField` | `templateLabel \|\| templateType` |
| `.detail-field` Tuyến | `LinmDetailField` | DTO `route` |
| `.detail-field` KM | `LinmDetailField` | `chainageKmOnly(chainageSpanText(kmFrom,kmTo), route)` |
| `.detail-field` Trạng thái | `LinmDetailField` | DTO `status` |
| `.detail-field` Kết quả | `LinmDetailField` | DTO `resultCode` |
| `.detail-field` Ghi chú kết quả | `LinmDetailField` | DTO `resultNote` |
| `.detail-field` Ngày nghiệm thu | `LinmDetailField` | `inspectedAt` ICT DateText |
| `.detail-field` Bắt đầu | `LinmDetailField` | `workStartedAt` ICT |
| `.detail-field` Kết thúc | `LinmDetailField` | `workEndedAt` ICT |
| `.detail-field` Người nghiệm thu | `LinmDetailField` | `assigneeName \|\| assigneeCode` |
| `.detail-field` Khu | `LinmDetailField` | `zoneOrgCode \|\| vpOrgCode` |
| `.detail-field` Thông tin hiện trường | `LinmDetailField` | DTO `fieldInfo` |
| `.detail-field` Ghi chú | `LinmDetailField` | DTO `note` |
| `.empty` miss | EmptyChrome | `detailMiss` · `data-field=emptyState` |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | `errorRetry` · re-GET same id |
| `.loading` | Progress / HintText | LOOKUP `loading` |
| toast | Toast | `loadError` · **cấm** `window.alert` |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| code / status / resultCode / resultNote / fieldInfo / note / route | GET `patrol/nghiem-thu/{id}` → dto.* · hide-null |
| template | `templateLabel \|\| templateType` · hide-null |
| km | derived kmFrom/kmTo + route · hide nếu empty |
| inspectedAt / workStartedAt / workEndedAt | ICT display · hide nếu empty/invalid |
| assignee | `assigneeName \|\| assigneeCode` |
| zone | `zoneOrgCode \|\| vpOrgCode` |
| emptyMiss | null / 404 / missing id |
| btnRetry | re-GET · missing id vẫn show empty (không GET) |
| toastErr | 4xx/5xx/catch · **cấm** fake 200 |
| nav key | path `:id` / route Id |
| write | **—** mọi field · **cấm** POST/PUT/DELETE |
| map / scores / media | `none` · **cấm** invent P1 UI |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Cấm:** raw `NavigationBar` / M3 bar / `TabView` · WebView HTML · `mfeStdUrl` · invent write API · Tab 5 trên slug · ERP.* · scores/media UI · export.

## Version meta

| Field | Value |
|-------|-------|
| skillId | html-to-native-design |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:cntdd-detail-htmlmap-20261119-044000 |
| taskId | `task_2b1589a3` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
