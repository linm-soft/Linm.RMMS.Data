# HTML → native map — cuc-tai-san-tra-cuu-detail

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-cuc-tai-san-tra-cuu-detail`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title **Chi tiết tài sản** dual · leading back |
| `.nav-btn` / `.icon-btn` back `#i-chevron-left` | `LinmTopBar` leading | pop `cuc-tai-san-tra-cuu` · iOS text «Tra cứu tài sản» + chevron · Android icon-only |
| `.detail-field` Mã | `LinmDetailField` | label **13** / value **≥16** · DTO `code` · hide nếu empty |
| `.detail-field` Tên | `LinmDetailField` | DTO `name` · hide nếu empty hoặc = code |
| `.detail-field` Loại | `LinmDetailField` | `assetTypeLabel(type)` |
| `.detail-field` Tuyến | `LinmDetailField` | `shownRouteName(routeName, route)` |
| `.detail-field` KM | `LinmDetailField` | `chainageKmOnly` · hide nếu empty |
| `.detail-field` Trạng thái | `LinmDetailField` | LOOKUP status.* · active/inactive/unknown |
| `.detail-field` Định vị | `LinmDetailField` | `formatPinnedLatLong` · chỉ khi lat+lng |
| `.detail-field` Cập nhật | `LinmDetailField` | `formatIctDisplay(updatedAt)` · hide nếu empty |
| `.btn-pin` Xem trên bản đồ | `LinmPrimaryButton` | `data-field=detail.pinMap` · disabled !coords · → `/gis?focus={id}` |
| `.empty` miss | EmptyChrome | `detailMiss` · `data-field=emptyState` |
| `.btn-retry` Thử lại | `LinmSecondaryButton` | `errorRetry` · re-GET same id |
| `.loading` | Progress / HintText | LOOKUP `loading` |
| toast | Toast | `loadError` · **cấm** `window.alert` |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| code / type / route / km / status / updatedAt | GET `asset/road-assets/{id}` → dto.* · hide-null |
| name | hide nếu empty hoặc `name == code` |
| gps | chỉ khi `lat` + `lng` · else hide field |
| pinMap | **—** write · nav gis khi coords · disabled !coords |
| emptyMiss | null / 404 / missing id |
| btnRetry | re-GET · missing id vẫn show empty (không GET) |
| toastErr | 4xx/5xx/catch · **cấm** fake 200 |
| nav key | path `:id` / route Id |
| write | **—** mọi field · **cấm** POST/PUT/DELETE |
| map | `nav` only · **cấm** embed engine trên slug |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Cấm:** raw `NavigationBar` / M3 bar / `TabView` · WebView HTML · `mfeStdUrl` · invent write API · Tab 5 trên slug · ERP.* · embed map.

## Version meta

| Field | Value |
|-------|-------|
| skillId | html-to-native-design |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:9bbb10c0+cts-detail-htmlmap-20261119 |
| taskId | `task_5bcc5388` |

---
<!-- Version meta: skillId=html-to-native-design skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
