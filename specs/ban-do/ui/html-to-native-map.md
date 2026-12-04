# HTML → native — ban-do

Nguồn inventory: DA controlHint + real-data §B + PO §5 · board `ui/prototype/{ios,android}/index.html` `#sc-ban-do` · **hash skip** (không re-scan).

| Demo | Zone | Ý nghĩa | SwiftUI | Compose | Notes |
|------|------|---------|---------|---------|-------|
| `.nav-bar` / `.top-bar` | BD-01 | Nav | `LinmTopBar` | `LinmTopBar` | iOS leadingText **Tài sản** · Android icon back `#i-chevron-left` |
| `#bd-layer-hint` trailing Lớp | BD-01 | Trailing iOS | TextButton | — | toast P1 · sheet P2 |
| trailing Danh sách | BD-01 | Trailing Android | — | TextButton | list reuse · **cấm** reimplement |
| `.map-next-card` search glass | BD-02 | Search overlay | SearchField + `#i-search` | **N/A P1** | **Tìm tài sản, sự cố…** · local / `?search=` · **cấm invent** API |
| `#map-bd-host` / `#map-bd` | BD-03 | Live map OMS | `GisClipMapView` MapLibre | same | GET geojson + BFF MVT · **cấm** WebView · **cấm** `LinmMap` |
| `#map-bd-bar` `.mb` | BD-04 | Basemap | `ChipWrap`+`LinmChip` | `FlowRow`+`LinmChip` | **Tiêu chuẩn** · **Vệ tinh** · **Toàn tuyến** · **cấm** OSM.org chip MFE |
| `#map-bd-legend` `.lg` | BD-05 | Legend | chips | chips | Tất cả · Tài sản · Sự cố · **iOS + Hành lang** |
| pin TS / SC | BD-06 | Map pins | annotation | same | `gis/geojson/all` · `gis/geojson/incidents` · **cấm** `incident/incidents` |
| corridor polyline | BD-06 | Hành lang | MapPolyline | Polyline | `gis/geojson/tuyen-duong` |
| focus pin | BD-06 | Ghim detail | highlight | same | `GET asset/road-assets/{id}` · fail → fit · **cấm** fake coords |
| toast | BD-07 | Feedback | `LinmToast` | same | GET fail · Lớp · **cấm** alert |
| Tab 5 shell | BD-08 | Home selected | `LinmTabBar` | same | **cấm** invent (`GAP-TAB-01`) |

### Entry (parent chrome — reuse)

| Demo | Native | Notes |
|------|--------|-------|
| hub tile `#i-scope` Xem trên bản đồ | `LinmHubTile` | `go('ban-do')` |
| hub row Bản đồ tài sản | `LinmListRow` | cùng slug |
| detail Ghim trên bản đồ | PrimaryButton | pass Id |
| incident Bản đồ | Segment / Secondary | shared_action |

**Cấm** raw M3 `NavigationBar` / `TabView` / `AlertDialog` / `UIAlert` khi kit đã map (`GAP-MOB-ACT-05`).

## OMS R1–R11 (Design cite · Dev enforce)

| R | Apply |
|---|-------|
| R1 | Live map — **cấm** screenshot |
| R2 | clip BFF — **cấm** OSM.org/Esri/Google MFE |
| R3–R4e | titles · full fill · host→bar→legend · **cấm** 3D placeholder |
| R5–R5b | zoom CSS · sat maxNative 17 |
| R6–R7c | QCVN pins · line levels · popup-only click |
| R8–R9 | corridor từ geojson |
| R10–R11 | overlay z · Fit clip fill |
| R-LEAVE | N/A map view-only P1 |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T16:45:00.000Z |
| contentHash | sha256:8f0c37d50a25a5c7d1330617ce92d413d49dcc218e20041874f561ab1eb6965a |
| taskId | `task_47b74d1d` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 versionGate=ok -->
