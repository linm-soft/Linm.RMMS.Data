# UX analy — giam-sat-ban-do-camera

**Sources:** prototype dual `#sc-giam-sat-ban-do-camera` · `ui/design.md` · PO compact · DA controlHint + real-data §A+§B  
**Gate:** `/mobile-ui-ux-analy` §1–§9 · **REQUIRED** trước `design_confirm` / Dev  
**Slash:** `/mobile-ui-ux-analy` · task `task_9e77d03f` · `2026-11-19T07:20:00.000Z`  
**Analy reuse:** hash skip · **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`)

## 1. IA

Login → Tab shell · `trang-chu` tile **Bản đồ camera** → push `#sc-giam-sat-ban-do-camera`.  
Unauth → gate Đăng nhập.  
`tabs: none` trên surface map. Shell tab **giữ**. **Cấm** reorder Tab (`GAP-TAB-01`).

```
trang-chu (HomeTile gridCameraMap)
  → #sc-giam-sat-ban-do-camera DES-MOB-GSCAM   ← this pack
    ← back → close slide first · else pop
    → sheet search/list/page + pin overlay
    → select → live slide HLS + detail RO
    → empty/fail → sheet empty + toast · map mở
  peer gis-camera-map = cameras+clip only · cấm wall/KPI
  peer giam-sat-ban-do = cấm patrol overlay
```

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-GSCAM `#sc-giam-sat-ban-do-camera` | Bản đồ camera | Nav chevron back | Icon back | basemap · locate · sheet · live |
| DES-MOB-OMS-GSCAM | OMS host | `GisClipMapView` | same MapLibre | CAM pins · me-dot |
| DES-MOB-GSCAM-SHEET | Sheet | bottom sheet | same | search · list · Xem thêm |
| DES-MOB-GSCAM-LIVE | Live slide | slide over map | same | HLS · hit* · Đóng |
| DES-MOB-GSCAM-GATE | Gate | EmptyState | same | Đăng nhập |
| DES-MOB-TABBAR | Tab shell | shell | shell | **cấm** invent |

## 3. Zone

### DES-MOB-GSCAM / `#sc-giam-sat-ban-do-camera`

| Zone | Demo | Map | SwiftUI | Compose |
|------|------|-----|---------|---------|
| GSCAM-01 Nav | Back · title | A `.nav-bar` / `.top-bar` | `LinmTopBar` | same |
| GSCAM-02 Gate | guest · login | A `#gate-gscam` | Empty + Button | same |
| GSCAM-03 Map | Leaflet stand-in | A `#map-gscam-host` | `GisClipMapView` | same |
| GSCAM-04 Basemap | Tiêu chuẩn · Vệ tinh | A `#mb-clip` `#mb-sat` | `LinmChip` | `FlowRow`+Chip |
| GSCAM-05 Locate | Vị trí của tôi | A `#mb-locate` | `LinmChip` | same · hide if slide |
| GSCAM-06 Overlay | CAM pins | Leaflet markers | MapPin | same · online/offline |
| GSCAM-07 Sheet | search · list · more | A `#gscam-sheet` | Search + ListRow | same |
| GSCAM-08 Live | video + hit* | A `#live-slide` | VideoPlayer + Text | same |
| GSCAM-09 Empty/Toast | empty · toast | A `#empty-sheet` | Empty + Toast | same |

**States:** default pins · select/flyTo+live · locate me-dot · empty · fail toast · gate · live fail · **cấm** fake pin · **cấm** full-screen block · **cấm** alert · **cấm** wall KPI · **cấm** patrol track.

## 4. Copy SSOT

Bản đồ camera · Tiêu chuẩn · Vệ tinh · Vị trí của tôi · Tìm camera, tuyến, lý trình · Xem thêm · Đóng · Live · Mã · Tuyến · Km · GPS · Trạng thái · Trực tuyến · Mất kết nối · Chưa có tọa độ · Chưa có camera · Đăng nhập để xem bản đồ camera · Đăng nhập.

Toast: lỗi mạng · locate deny · live fail · Retry. **Cấm** chữ «GPS» làm chip label · **Cấm** OSM · **Cấm** Toàn tuyến · **Cấm** Ghim.

## 5. Brand

Tokens primary `#0C84C0` · pin online `#34C759` · offline `#8E8E93` · me-dot `#0A84FF` · warn `#FCB43C`. **Cấm** skin Ministry · **cấm** wall chrome.

## 6. Type

Nav title **17** · chip **13** · search/list **15** · detail body **15** · empty **15** · slide title **17** (`GAP-TYP-01`).

## 7. Signal / pict

**N/A** signal trên map. Pict: `#i-chevron-left` · `#i-search` · `#i-cam` (pin glyph) · `#i-close` — **cấm** invent · **cấm** Material Filled lệch metaphor (`GAP-MOB-ICON-02`).

## 8. Dual parity

Cùng zones GSCAM-00..09 · cùng basemap Tiêu chuẩn+Vệ tinh+locate · cùng sheet search/list/page · cùng live slide · cùng EMPTY/AUTH AC · **cấm** OSM.org · **cấm** wall · **cấm** patrol.  
DEFER platform-OK: iOS chevron vs Android icon back · LIVE-01 HLS player native.

## 9. A11y ids

| Id | Element |
|----|---------|
| `sc-giam-sat-ban-do-camera` | root |
| `btn-gscam-back` | back |
| `gate-gscam` `btn-gscam-login` | gate |
| `map-gscam-host` | map |
| `mb-clip` `mb-sat` | basemap |
| `mb-locate` | locate |
| `gscam-search` `count-label` | sheet query |
| `gscam-sheet` `cam-row-*` `btn-more` | list |
| `live-slide` `live-pane` `btn-close-slide` | live |
| `hit-code` `hit-route` `hit-km` `hit-gps` `hit-status` | detail |
| `empty-sheet` | empty |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:20:00.000Z |
| contentHash | sha256:giam-sat-ban-do-camera-control-hint-20261119 |
| taskId | `task_9e77d03f` |
| status | confirmed |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 versionGate=ok -->
