# UX analy — cuc-tuan (mobile hub · Tuần đường / Tuần kiểm)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-tuan-control-hint.md` · `cuc-tuan-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry /cuc/tuan · auth required · twin /hoat-dong/tuan)
  → guest → login next=/cuc/tuan…
  → #sc-cuc-tuan DES-MOB-CUC-TUAN LAY-PAT PH-HUB   ← this pack
  → tileRoad → cuc-tuan-tuan-duong
  → tileInspect → cuc-tuan-tuan-kiem
  → navBack → cuc-dbvn · twin /hoat-dong
  → tabs: none trên content
  → không child form / sheet / Lưu / FAB / filter
  → twin hoat-dong-tuan pending_confirm · cấm auto start
```

**Cấm** invent tab · invent tile 3+ · reorder 2 tiles · gộp list/detail body.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-TUAN `#sc-cuc-tuan` | Hoạt động Tuần đường và Tuần kiểm đường bộ | TopBar + ShotList HIG | TopAppBar + M3 cards OK | 2 tiles |
| DES-MOB-CUC-TUAN-HUB `PH-HUB` | Hub tiles | LinmHubTile | same kit | nav |
| DES-MOB-CUC-TUAN-TILE-ROAD | Tuần đường | media a · sub · › | same copy | → tuan-duong |
| DES-MOB-CUC-TUAN-TILE-INSPECT | Tuần kiểm | media b · sub · › | same copy | → tuan-kiem |

## 3. Zone

### DES-MOB-CUC-TUAN `#sc-cuc-tuan`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| Back | Quay lại | A `#nav-back` | `LinmTopBar` back | same |
| Title | Hoạt động Tuần đường… ≥16 | A `#page-title` | title | same |
| Hub | PH-HUB 2 tiles | A `#ph-hub` | `LinmHubTile` stack | same |
| Tile road | Tuần đường · sub · media a · › | B `#tile-road` | HubTile | same |
| Tile inspect | Tuần kiểm · sub · media b · › | B `#tile-inspect` | HubTile | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | title + 2 tiles · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A hub API · sibling fail = blocker feature đó |
| offline | hub **vẫn mở** sau auth · **cấm** full-screen block |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form) |
| guest | navigate login `next=/cuc/tuan…` · **cấm** `alert` |

## 4. Copy SSOT

Hoạt động Tuần đường và Tuần kiểm đường bộ · Tuần đường · Ghi nhận, quản lý kết quả tuần đường… · Tuần kiểm · Kiểm tra, đánh giá hiện trạng… · Quay lại

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» / foot Gói · device label · proto tap-cycle tín hiệu · «gen realapp» · invent tile 3 · label lệch LOOKUP.

## 5. Brand

Primary `#0C84C0` · sky wash `#0B4F8A`/`#2A9AD4` · white cards · caption gray · surface `#F2F2F7`.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím indicator.

## 6. Signal

| Signal | Rule |
|--------|------|
| Auth | token required trước hub |
| API | **none** trên slug |
| Offline | static hub OK |
| Nav | 2 live `to` only |
| Twin | pending_confirm · không enqueue |

## 7. Kit map

| controlHint | Kit | Note |
|-------------|-----|------|
| Text title | `LinmTopBar` | LOOKUP `patrolTitle` |
| BackButton | `LinmTopBar` | → cuc-dbvn / twin |
| HubTile | `LinmHubTile` | id road/inspect · pic a/b |
| Text caption | caption 13 | LOOKUP sub |
| Image media | decorative | bg-patrol-a/b · ≠ Map |

## 8. Dual parity

| Check | iOS | Android |
|-------|-----|---------|
| 2 tiles + copy | same | same |
| Zones LAY-PAT / PH-HUB | same ids | same ids |
| Frame | 390×844 | 412×915 |
| reviewUrl | `#sc-cuc-tuan` | `#sc-cuc-tuan` |

## 9. DoR

- [x] IA lock · đúng 2 tiles
- [x] dual prototype ios|android
- [x] html-to-native-map
- [x] hash skip · không re-scan demo
- [x] design_confirm approve (autoApprove)

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.15.2 · feature=cuc-tuan · generatedAt=2026-11-19T03:25:00.000Z · taskId=task_9b671d64 · contentHash=sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa
