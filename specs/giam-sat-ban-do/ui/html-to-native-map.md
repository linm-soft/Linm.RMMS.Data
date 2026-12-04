# HTML → native — giam-sat-ban-do

| Demo | Zone | Ý nghĩa | SwiftUI | Compose | Notes |
|------|------|---------|---------|---------|-------|
| `.nav-bar` / `.top-bar` | GSBD-01 | Nav | `LinmTopBar` | `LinmTopBar` | iOS leadingText **Giám sát** · Android icon back |
| `.seg` `#seg-gsbd-*` | GSBD-02 | Segment | `LinmSegment` | same | map on · list → parent |
| `#map-gsbd-host` | GSBD-03 | Live map | `GisClipMapView` MapLibre | same | GET check-ins · BFF MVT · **cấm** WebView · **cấm** osmdroid |
| `#mb-clip` `#mb-sat` | GSBD-04 | Basemap | `ChipWrap` + `LinmChip` | `FlowRow` + `LinmChip` | Tiêu chuẩn default · **cấm** OSM.org |
| `#mb-locate` | GSBD-05 | Locate | `LinmChip` | same | me-dot · **cấm** Fit / Toàn tuyến · **cấm** fake |
| `#gsbd-search` dates `#btn-today` | GSBD-06 | Query | SearchField · DateField · TextButton | same | ≤62d · re-GET |
| `#sheet-tab-*` `#sheet-toggle` | GSBD-07 | Sheet chrome | SegmentTab + TextButton | same | list↔detail · collapse |
| `#sheet-list` `.ca-row` | GSBD-08 | Ca list | ListRow | same | select → fit |
| track / pin layers | GSBD-09 | Overlay | Polyline · MapPin | same | OSRM-01 · pin → detail |
| `#sheet-detail` `#hit-photos` | GSBD-10 | Detail | Text + PhotoGallery | same | PHOTO-01 RO · **cấm** upload/camera |
| `#empty-float` toast | GSBD-11 | Feedback | EmptyState + `LinmToast` | same | map mở · **cấm** alert |
| Tab shell | — | parent | `LinmTabBar` | same | **cấm** invent tab |

**Cấm** raw M3 `NavigationBar` / `AlertDialog` khi kit đã map (`GAP-MOB-ACT-05`).  
**Cấm** fork field `ban-do-tuan` chrome (Ghim · legend Fit · next-card).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T05:15:00.000Z |
| contentHash | sha256:giam-sat-ban-do-control-hint-20261118 |
| taskId | `task_2f6eec60` |
