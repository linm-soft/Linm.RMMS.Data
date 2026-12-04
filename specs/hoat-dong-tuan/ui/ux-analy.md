# UX analy — hoat-dong-tuan (mobile hub · Tuần đường / Tuần kiểm)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/hoat-dong-tuan-control-hint.md` · `hoat-dong-tuan-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`  
**Twin cite:** `cuc-tuan` (share PatrolActivityPage · không overwrite)

## 1. IA

```
(entry /hoat-dong/tuan · auth required · twin /cuc/tuan)
  → guest → login next=/hoat-dong/tuan
  → #sc-hoat-dong-tuan DES-MOB-HDTU LAY-PAT PH-HUB   ← this pack
  → tileRoad → hoat-dong-tuan-tuan-duong (pending_confirm)
  → tileInspect → hoat-dong-tuan-tuan-kiem (pending_confirm)
  → navBack → hoat-dong
  → tabs: none trên content
  → không child form / sheet / Lưu / FAB / filter
  → twin cuc-tuan done · cite only
```

**Cấm** invent tab · invent tile 3+ · reorder 2 tiles · gộp list/detail body · auto start siblings.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-HDTU `#sc-hoat-dong-tuan` | Hoạt động Tuần đường và Tuần kiểm đường bộ | TopBar + ShotList HIG | TopAppBar + M3 cards OK | 2 tiles |
| DES-MOB-HDTU-HUB `PH-HUB` | Hub tiles | LinmHubTile | same kit | nav |
| DES-MOB-HDTU-TILE-ROAD | Tuần đường | media a · sub · › | same copy | → tuan-duong |
| DES-MOB-HDTU-TILE-INSPECT | Tuần kiểm | media b · sub · › | same copy | → tuan-kiem |

## 3. Zone

### DES-MOB-HDTU `#sc-hoat-dong-tuan`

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
| guest | navigate login `next=/hoat-dong/tuan` · **cấm** `alert` |

## 4. Copy SSOT

Hoạt động Tuần đường và Tuần kiểm đường bộ · Tuần đường · Ghi nhận, quản lý kết quả tuần đường, xử lý hư hỏng, đảm bảo giao thông · Tuần kiểm · Kiểm tra, đánh giá hiện trạng, chất lượng công tác quản lý, bảo trì đường bộ · Quay lại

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
| Sibling | pending_confirm · **cấm** auto start |
| Twin | cite `cuc-tuan` · không overwrite |

## 7. Kit map

| controlHint | Kit | Note |
|-------------|-----|------|
| Text title | `LinmTopBar` | LOOKUP `patrolTitle` |
| BackButton | `LinmTopBar` | → `hoat-dong` |
| HubTile | `LinmHubTile` | id road/inspect · pic a/b |
| Text caption | caption 13 | LOOKUP sub |
| Image media | decorative | bg-patrol-a/b · ≠ Map |

## 8. Dual parity

| Check | iOS | Android |
|-------|-----|---------|
| 2 tiles + copy | same | same |
| Zones LAY-PAT / PH-HUB | same ids | same ids |
| Frame | 390×844 | 412×915 |
| reviewUrl | `#sc-hoat-dong-tuan` | `#sc-hoat-dong-tuan` |

## 9. DoR

- [x] IA lock · đúng 2 tiles
- [x] dual prototype ios|android
- [x] html-to-native-map
- [x] real-data §A+§B bind · api none
- [x] hashSkip · **cấm** re-scan demo
- [x] design_confirm approve (autoApprove=ON)
- [x] twin cite · sibling pending_confirm noted

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.15.2 · feature=hoat-dong-tuan · generatedAt=2026-11-20T10:20:00.000Z · taskId=task_d31c1140 · contentHash=sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 · status=confirmed
