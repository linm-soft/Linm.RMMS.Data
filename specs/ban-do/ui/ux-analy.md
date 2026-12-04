# UX analy — ban-do

**Sources:** prototype dual `#sc-ban-do` · `ui/design.md` · PO `po/requirement.md` · DA controlHint + real-data §A+§B  
**Gate:** `/mobile-ui-ux-analy` §1–§9 · **REQUIRED** trước `design_confirm` / Dev  
**Slash:** `/mobile-ui-ux-analy` · task `task_47b74d1d` · `2026-11-18T16:45:00.000Z`  
**Hash skip:** inventory từ DA — **cấm** re-scan demo HTML (`GAP-DES-DEMO-RESCAN-01`)

## 1. IA

Login → Tab 5 · Trang Chủ / asset-hub → **push** Bản đồ tài sản `#sc-ban-do` (route `/ban-do`).  
`tabs: none` trên surface map · shell tab **giữ** (`data-tab="home"`). **Cấm** invent tab (`GAP-TAB-01`).

```
Trang Chủ (selected) → #sc-asset-hub
  push → #sc-ban-do DES-MOB-BD   ← this pack (VN owner)
    ← back → pop hub
    → iOS Lớp toast P1 · search · Hành lang
    → Android Danh sách · không search/corridor chip P1
    → appear GET geojson/all + incidents + tuyen-duong · Fit
```

Entry shared_action: hub tile/row · detail Ghim · incident Bản đồ.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-BD `#sc-ban-do` | Bản đồ tài sản | text back **Tài sản** · trailing **Lớp** · search | icon back · trailing **Danh sách** · **không** search | overlay · toast · pop |
| DES-MOB-OMS-GIS | OMS host | MapLibre / MapKit clip | MapLibre clip | basemap · isolate |
| DES-MOB-TABBAR | Tab 5 | shell home | shell home | **cấm** invent |

## 3. Zone

### DES-MOB-BD / `#sc-ban-do`

| Zone | Id | Demo | SwiftUI | Compose |
|------|-----|------|---------|---------|
| Root | BD-00 | `#sc-ban-do` | Screen | Screen |
| Nav | BD-01 | `.nav-bar` / `.top-bar` | `LinmTopBar` | same |
| Search | BD-02 | `.map-next-card` glass | SearchField | **N/A P1** |
| Map | BD-03 | `#map-bd-host` / `#map-bd` | `GisClipMapView` | same |
| Bar | BD-04 | `#map-bd-bar` | `ChipWrap`+`LinmChip` | `FlowRow`+`LinmChip` |
| Legend | BD-05 | `#map-bd-legend` | chips (+Hành lang iOS) | 3 chips |
| Pins/corridor | BD-06 | overlay | annotation / polyline | same |
| Toast | BD-07 | toast | `LinmToast` | same |
| Tab | BD-08 | Tab 5 | `LinmTabBar` | same |

**States:** default overlay · isolate · GET fail + toast · focus · Lớp toast · search local · Danh sách nav · **cấm** blank map · **cấm** WebView · **cấm** alert · **cấm** invent tab.

## 4. Copy SSOT

Bản đồ tài sản · Tài sản · Lớp · Danh sách · Tìm tài sản, sự cố… · Tiêu chuẩn · Vệ tinh · Toàn tuyến · Tất cả · Tài sản · Sự cố · Hành lang · Xem trên bản đồ · Ghim trên bản đồ.

Toast: **Lớp tài sản / sự cố · chú giải** (iOS) · network via `LinmToast`.  
Popup fallback: **TS-20260810-014 · Cống ngang · QL.1 Km 1556+000** · **SC-2401 · Nứt mặt đường · QL.1 Km 1556+080**.

**Cấm trên máy:** GPS · Offline · Có mạng · Gói N · device label · invent search API.

## 5. Brand

Tokens primary `#0C84C0` · success `#3CB448` · warn `#FCB43C`. Legend TS purple / SC red / corridor cyan. **Cấm** skin Ministry.

## 6. Type

Nav title **17** · chip/legend **13** · search hint **15** · editable native **≥16** · tab **13** (`GAP-TYP-01`).

## 7. Signal / pict

**N/A** signal trên map. **Cấm** «Có mạng» · **cấm** signal tap cycle.  
Pict: `#i-chevron-left` · `#i-search` (iOS) · `#i-scope` — **cấm** invent.

## 8. Dual parity

Cùng title **Bản đồ tài sản** · cùng Tiêu chuẩn/Vệ tinh/Toàn tuyến · cùng Tất cả/Tài sản/Sự cố · cùng map host OMS · cùng entry copy.  
**DEFER platform-OK (PO §7):** iOS Lớp + search + Hành lang · Android Danh sách · back text vs icon · legend hex tint.

Must: `/review-demo-design-mobile` → `ui/review/demo-parity.md`.

## 9. A11y ids

| Id | Element |
|----|---------|
| `sc-ban-do` | root BD-00 |
| `map-bd-host` / `map-bd` | map BD-03 |
| `map-bd-bar` | basemap BD-04 |
| `map-bd-legend` | legend BD-05 |
| `bd-layer-hint` | iOS Lớp |
| `#i-search` / `#i-chevron-left` / `#i-scope` | pict |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:45:00.000Z |
| contentHash | sha256:8f0c37d50a25a5c7d1330617ce92d413d49dcc218e20041874f561ab1eb6965a |
| taskId | `task_47b74d1d` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
