# UX analy — ban-do-tuan

**Sources:** prototype dual `#sc-ban-do-tuan` · `ui/design.md` · PO compact · DA controlHint + real-data §A+§B  
**Gate:** `/mobile-ui-ux-analy` §1–§9 · **REQUIRED** trước `design_confirm` / Dev  
**Slash:** `/mobile-ui-ux-analy` · task `task_31acc4f2` · `2026-11-19T02:45:00.000Z`  
**Analy reuse:** hash skip · **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`)

## 1. IA

Login → Tab 5 · Tuần đường hub → **push** Bản đồ tuần `#sc-ban-do-tuan`.  
`tabs: none` trên surface map. Shell tab **giữ** (field selected). **Cấm** reorder Tab 5 (`GAP-TAB-01`).

```
Tuần đường (selected) → patrol-home
  push → #sc-ban-do-tuan DES-MOB-BDT   ← this pack (slug owner)
  peer patrol-map = shared_action reuse · cấm fork
    ← back → pop hub
    → Ghi điểm tuần = sibling sheet · cấm POST trên map
    → Ghim = GPS + opt GET gis/chainage label · cấm POST chainage
    → basemap Tiêu chuẩn·Vệ tinh · locate · legend ×4
```

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-BDT `#sc-ban-do-tuan` | Ca đang chạy | Nav text back **Tuần đường** | Icon back | Ghi điểm tuần · Ghim · locate |
| DES-MOB-OMS-BDT | OMS host | `GisClipMapView` | same MapLibre clip | Basemap · isolate |
| DES-MOB-BDT-PIN | Ghim | `LinmPrimaryButton` + `#i-mappin` | same | GPS + opt chainage label |
| DES-MOB-TABBAR | Tab 5 | shell | shell | **cấm** invent |

## 3. Zone

### DES-MOB-BDT / `#sc-ban-do-tuan`

| Zone | Demo | Map | SwiftUI | Compose |
|------|------|-----|---------|---------|
| BDT-01..03 Nav | Tuần đường · Ca đang chạy · Ghi điểm tuần | A `.nav-bar` / `.top-bar` | `LinmTopBar` | same |
| BDT-04 Map | Leaflet live stand-in · native MapLibre clip | A `#map-bdt-host` `#map-patrol` | `GisClipMapView` | same |
| BDT-05 Next | Điểm tiếp theo · Km… | A `.map-next-card` | overlay Text | same |
| BDT-06 Pin | Ghim vị trí hiện tại | A `#btn-pin-here` `#i-mappin` | Primary + MapPinGlyph | same |
| BDT-07 Bar | Tiêu chuẩn · Vệ tinh | A `#mb-clip` `#mb-sat` | `ChipWrap` + `LinmChip` | `FlowRow` + `LinmChip` |
| BDT-08 Locate | Vị trí của tôi | A `#mb-locate` | `LinmChip` | same · **cấm** Fit |
| BDT-09 Legend | 4 isolate | A `#lg-all`…`#lg-next` | ChipWrap | FlowRow |
| BDT-10 Popup | Vị trí của bạn | MapPopup | popup | same |
| BDT-11 Toast | lỗi / Ghim | toast | `LinmToast` | same |
| Tab | Tab 5 field | shell | `LinmTabBar` | same |

**States:** default overlay · isolate · GET fail map mở · locate me-dot · pin-here GPS+opt chainage · deny toast · sibling check-in · **cấm** Fit · **cấm** fake pin · **cấm** full-screen block · **cấm** alert.

## 4. Copy SSOT

Ca đang chạy · Tuần đường · Ghi điểm tuần · Điểm tiếp theo · Ghim vị trí hiện tại · Tiêu chuẩn · Vệ tinh · Vị trí của tôi · Tất cả · Hành trình · Đã ghi điểm tuần · Điểm kế tiếp · Vị trí của bạn.

Toast: sibling check-in · **Ghim · GPS + lý trình (opt)** · locate · deny/timeout. **Cấm** chữ «GPS» trên máy · **cấm** Toàn tuyến.

## 5. Brand

Tokens primary `#0C84C0` · track `#0A84FF` · pin done green · next orange. **Cấm** skin Ministry.

## 6. Type

Nav title **17** · overlay eyebrow / chip / legend **13** · next title / primary CTA **≥16** (`GAP-TYP-01`).

## 7. Signal / pict

**N/A** trên map (hub owns signal). Pict: `#i-mappin` · `#i-chevron-left` — **cấm** invent.

## 8. Dual parity

Cùng zones BDT-00..11 · cùng `#i-mappin` · cùng Tiêu chuẩn+Vệ tinh+locate · cùng legend ×4 · cùng Ghim GPS+opt chainage · **cấm** Fit · **cấm** OSM.org chip.  
DEFER platform-OK: iOS back text vs Android icon.

Must: `/review-demo-design-mobile` → `ui/review/demo-parity.md`.

## 9. A11y ids

| Id | Element |
|----|---------|
| `sc-ban-do-tuan` | root |
| `btn-map-back` | back |
| `btn-map-checkin` | nav Ghi điểm tuần |
| `map-bdt-host` / `map-patrol` | map |
| `btn-pin-here` | pin |
| `mb-clip` `mb-sat` | basemap |
| `mb-locate` | locate |
| `lg-all` `lg-track` `lg-done` `lg-next` | legend |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T02:45:00.000Z |
| contentHash | sha256:ban-do-tuan-control-hint-20261118 |
| taskId | `task_31acc4f2` |
