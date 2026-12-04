# HTML → native — giam-sat-ban-do-camera

| Demo | Zone | Ý nghĩa | SwiftUI | Compose | Notes |
|------|------|---------|---------|---------|-------|
| `.nav-bar` / `.top-bar` | GSCAM-01 | Nav | `LinmTopBar` | `LinmTopBar` | iOS chevron · Android icon back · close slide first |
| `#gate-gscam` `#btn-gscam-login` | GSCAM-02 | Gate | EmptyState + `LinmButton` | same | → `/dang-nhap` |
| `#map-gscam-host` | GSCAM-03 | Live map | `GisClipMapView` MapLibre | same | GET cameras · BFF MVT · **cấm** WebView · **cấm** osmdroid |
| `#mb-clip` `#mb-sat` | GSCAM-04 | Basemap | `ChipWrap` + `LinmChip` | `FlowRow` + `LinmChip` | Tiêu chuẩn default · **cấm** OSM.org |
| `#mb-locate` | GSCAM-05 | Locate | `LinmChip` | same | me-dot · hide when slide · **cấm** fake |
| pin markers | GSCAM-06 | Overlay | MapPin | same | online/offline · click → select |
| `#gscam-search` `#count-label` `#cam-row-*` `#btn-more` | GSCAM-07 | Sheet | SearchField · ListRow · Button | same | debounce · pageSize 200 |
| `#live-slide` `#live-pane` `#btn-close-slide` `#hit-*` | GSCAM-08 | Live | VideoPlayer + Text | same | HLS lease · LIVE-01 · RO detail |
| `#empty-sheet` toast | GSCAM-09 | Feedback | EmptyState + `LinmToast` | same | map mở · **cấm** alert |
| Tab shell | — | parent | `LinmTabBar` | same | **cấm** invent tab |

**Cấm** raw M3 `NavigationBar` / `AlertDialog` khi kit đã map (`GAP-MOB-ACT-05`).  
**Cấm** fork wall `gis-camera-map` (KPI/pool/layout) · **cấm** patrol overlay `giam-sat-ban-do`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:20:00.000Z |
| contentHash | sha256:giam-sat-ban-do-camera-control-hint-20261119 |
| taskId | `task_9e77d03f` |
