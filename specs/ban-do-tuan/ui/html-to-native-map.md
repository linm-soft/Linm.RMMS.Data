# HTML → native — ban-do-tuan

| Demo | Zone | Ý nghĩa | SwiftUI | Compose | Notes |
|------|------|---------|---------|---------|-------|
| `.nav-bar` / `.top-bar` | BDT-01..03 | Nav | `LinmTopBar` | `LinmTopBar` | iOS leadingText **Tuần đường** · Android icon back · trailing sibling |
| `#btn-map-checkin` | BDT-03 | Trailing | `LinmTopBar` trailing | same | → sibling sheet · **cấm** POST trên map |
| `#map-bdt-host` / `#map-patrol` | BDT-04 | Live map | `GisClipMapView` MapLibre | same | GET sessions/check-ins/plan-points · BFF MVT · **cấm** WebView · **cấm** osmdroid |
| `.map-next-card` | BDT-05 | Overlay kế tiếp | feature card Text | same | eyebrow 13 · title 16 · bind plan-points |
| `#btn-pin-here` `#i-mappin` | BDT-06 | Ghim | `LinmPrimaryButton` + `LinmMapPinGlyph` | same | GPS live · opt `gis/chainage` label · **cấm** POST chainage · **cấm** fake lat/lng |
| `#mb-clip` `#mb-sat` | BDT-07 | Basemap | `ChipWrap` + `LinmChip` | `FlowRow` + `LinmChip` | Tiêu chuẩn default · **cấm** OSM.org / Đường/Phố EN |
| `#mb-locate` | BDT-08 | Locate | `LinmChip` | same | me-dot · **cấm** Fit / Toàn tuyến |
| `#lg-all`…`#lg-next` | BDT-09 | Legend | `ChipWrap` + `LinmChip` | `FlowRow` + `LinmChip` | isolate client |
| me popup | BDT-10 | Me | MapPopup | same | GPS decimals |
| toast | BDT-11 | Feedback | `LinmToast` | same | fail · map mở · **cấm** alert |
| Tab 5 shell | — | Field selected | `LinmTabBar` | same | **cấm** invent tab |

**Cấm** raw M3 `NavigationBar` / `TabView` / `AlertDialog` khi kit đã map (`GAP-MOB-ACT-05`).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T02:45:00.000Z |
| contentHash | sha256:ban-do-tuan-control-hint-20261118 |
| taskId | `task_31acc4f2` |
