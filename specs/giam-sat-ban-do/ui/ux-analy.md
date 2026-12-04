# UX analy — giam-sat-ban-do

**Sources:** prototype dual `#sc-giam-sat-ban-do` · `ui/design.md` · PO compact · DA controlHint + real-data §A+§B  
**Gate:** `/mobile-ui-ux-analy` §1–§9 · **REQUIRED** trước `design_confirm` / Dev  
**Slash:** `/mobile-ui-ux-analy` · task `task_2f6eec60` · `2026-11-19T05:15:00.000Z`  
**Analy reuse:** hash skip · **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`)

## 1. IA

Login → Tab shell · Giám sát list → segment **Bản đồ** → push `#sc-giam-sat-ban-do`.  
`tabs: none` trên surface map. Shell tab **giữ**. **Cấm** reorder Tab (`GAP-TAB-01`).

```
giam-sat (list owner)
  segment Bản đồ → #sc-giam-sat-ban-do DES-MOB-GSBD   ← this pack
    ← back → pop list
    → sheet list/detail + query ≤62d
    → pin/track từ GET check-ins · OSRM-01
    → photo gallery RO · cấm camera/upload
  peer ban-do-tuan = clip/tiles only · cấm fork field UX (Ghim/legend Fit)
```

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-GSBD `#sc-giam-sat-ban-do` | Giám sát tuần đường | Nav text back **Giám sát** | Icon back | basemap · locate · sheet |
| DES-MOB-OMS-GSBD | OMS host | `GisClipMapView` | same MapLibre | tracks · pins |
| DES-MOB-GSBD-SHEET | Sheet | bottom sheet | same | list↔detail · query |
| DES-MOB-TABBAR | Tab shell | shell | shell | **cấm** invent |

## 3. Zone

### DES-MOB-GSBD / `#sc-giam-sat-ban-do`

| Zone | Demo | Map | SwiftUI | Compose |
|------|------|-----|---------|---------|
| GSBD-01 Nav | Back · title | A `.nav-bar` / `.top-bar` | `LinmTopBar` | same |
| GSBD-02 Segment | List · Map on | A `.seg` | `LinmSegment` | same |
| GSBD-03 Map | Leaflet stand-in | A `#map-gsbd-host` | `GisClipMapView` | same |
| GSBD-04 Basemap | Tiêu chuẩn · Vệ tinh | A `#mb-clip` `#mb-sat` | `LinmChip` | `FlowRow`+Chip |
| GSBD-05 Locate | Vị trí của tôi | A `#mb-locate` | `LinmChip` | same |
| GSBD-06 Query | search · dates · Hôm nay | A sheet query | Search/Date | same |
| GSBD-07 Tabs | Danh sách · Chi tiết | A sheet seg | SegmentTab | same |
| GSBD-08 List | userHead · caRow | A `#sheet-list` | ListRow | same |
| GSBD-09 Overlay | track · pin | Leaflet layers | Polyline/Pin | same |
| GSBD-10 Detail | hit* · photos | A `#sheet-detail` | Text + Gallery | same |
| GSBD-11 Empty/Toast | float · toast | A `#empty-float` | Empty + Toast | same |

**States:** default overlay · select/fit · pin detail · empty · locate me-dot · OSRM fail straight · deny toast · **cấm** Fit chip · **cấm** fake pin · **cấm** full-screen block · **cấm** alert · **cấm** Ghim/camera.

## 4. Copy SSOT

Giám sát tuần đường · Danh sách điểm tuần · Bản đồ · Tiêu chuẩn · Vệ tinh · Vị trí của tôi · Tìm người, tuyến, điểm · Từ ngày · Đến ngày · Hôm nay · Danh sách · Chi tiết · Thu gọn · Mở rộng · Chưa có ca trong khoảng ngày.

Toast: lỗi mạng · range >62d · locate deny · OSRM optional. **Cấm** chữ «GPS» trên máy · **cấm** Toàn tuyến · **cấm** Ghim.

## 5. Brand

Tokens primary `#0C84C0` · track `#0A84FF` · pin green/user-tint · warn `#FCB43C`. **Cấm** skin Ministry.

## 6. Type

Nav title **17** · segment/chip/sheet tab **13** · list row title **15** · detail body **15** · empty **15** (`GAP-TYP-01`).

## 7. Signal / pict

**N/A** signal trên map. Pict: `#i-chevron-left` · `#i-search` · `#i-mappin` (pin glyph overlay only) — **cấm** invent · **cấm** Material Filled lệch metaphor (`GAP-MOB-ICON-02`).

## 8. Dual parity

Cùng zones GSBD-00..11 · cùng basemap Tiêu chuẩn+Vệ tinh+locate · cùng sheet list/detail+query · cùng OSRM/PHOTO/EMPTY AC · **cấm** OSM.org · **cấm** Fit · **cấm** field Ghim/legend.  
DEFER platform-OK: iOS back text vs Android icon.

## 9. A11y ids

| Id | Element |
|----|---------|
| `sc-giam-sat-ban-do` | root |
| `btn-gsbd-back` | back |
| `seg-gsbd-list` `seg-gsbd-map` | segment |
| `map-gsbd-host` | map |
| `mb-clip` `mb-sat` | basemap |
| `mb-locate` | locate |
| `gsbd-search` `gsbd-from` `gsbd-to` `btn-today` | query |
| `sheet-tab-list` `sheet-tab-detail` `sheet-toggle` | sheet chrome |
| `sheet-list` `ca-row-*` | list |
| `sheet-detail` `hit-photos` | detail |
| `empty-float` | empty |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T05:15:00.000Z |
| contentHash | sha256:giam-sat-ban-do-control-hint-20261118 |
| taskId | `task_2f6eec60` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 -->
