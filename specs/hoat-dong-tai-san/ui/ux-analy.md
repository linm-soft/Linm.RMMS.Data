# UX analy — hoat-dong-tai-san (mobile hub · Quản lý tài sản KCHT)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/hoat-dong-tai-san-control-hint.md` · `hoat-dong-tai-san-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7` · pending `#9A6700` wash  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry /hoat-dong/tai-san · auth required)
  → guest → login next=/hoat-dong/tai-san…
  → #sc-hoat-dong-tai-san DES-MOB-HOAT-DONG-TAI-SAN LAY-ASSET PH-HUB data-testid=hoat-dong-tai-san   ← this pack
  → tileRoad|Bridge|Tunnel|Culvert|Atgt|Other → no-op placeholder
  → btnSearch → hoat-dong-tai-san-tra-cuu
  → ?focus= → scroll tile · không route mới
  → navBack → hoat-dong (/hoat-dong)
  → tabs: none trên content
  → không child form / sheet / Lưu / invent tile routes
  → peer cuc-tai-san cite only · GAP-LAY-HUB-7 không row root
```

**Cấm** invent tab · invent tile product screens · reorder tiles lệch web · gộp tra-cuu body · overwrite peer.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-HOAT-DONG-TAI-SAN `#sc-hoat-dong-tai-san` | Quản lý tài sản kết cấu hạ tầng | TopBar + tile grid HIG | TopAppBar + M3 grid OK | 6 tiles + search |
| DES-MOB-HOAT-DONG-TAI-SAN-HUB `PH-HUB` | Tile hub | 2-col HubTile | same copy | display |
| DES-MOB-HOAT-DONG-TAI-SAN-CTA | Tra cứu | primary HubCTA | FilledButton OK | nav list |

## 3. Zone

### DES-MOB-HOAT-DONG-TAI-SAN `#sc-hoat-dong-tai-san`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| Back | Quay lại | A `#nav-back` | `LinmTopBar` back | same |
| Title | Quản lý tài sản kết cấu hạ tầng ≥16 | A `#page-title` | title | same |
| Tile road | Tuyến đường · pending | B `#tile-road` | `LinmHubTile` | same |
| Tile bridge | Cầu · pending | B `#tile-bridge` | tile | same |
| Tile tunnel | Hầm · pending | B `#tile-tunnel` | tile | same |
| Tile culvert | Cống · pending | B `#tile-culvert` | tile | same |
| Tile atgt | Hệ thống ATGT · sub · pending | B `#tile-atgt` | tile | same |
| Tile other | Tài sản khác · sub · pending | B `#tile-other` | tile | same |
| Pending | Chưa có màn hình. 13 | B `.tile-pending` | caption | same |
| Search CTA | Tra cứu, thống kê tài sản ≥16 | C `#btn-search` | HubCTA | FilledButton |

**States:**

| State | Hành vi |
|-------|---------|
| default | 6 tiles + CTA · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A home API · sibling fail = blocker feature đó |
| offline | hub **vẫn mở** sau auth · **cấm** full-screen block |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form) |
| guest | navigate login `next=/hoat-dong/tai-san…` · **cấm** `alert` |
| tap tile | toast optional pending · **không** push |
| tap search | push `hoat-dong-tai-san-tra-cuu` |
| unknown `?focus=` | không scroll · hub đủ |

## 4. Copy SSOT

Quản lý tài sản kết cấu hạ tầng · Tuyến đường · Cầu · Hầm · Cống · Hệ thống ATGT · Tài sản khác · Chưa có màn hình. · Tra cứu, thống kê tài sản · Quay lại

Sub ATGT / khác: giữ LOOKUP `assetAtgtSub` / `assetOtherSub` (web SSOT) — **cấm** hard-code lệch.

**Cấm trên máy:** «Có mạng» · device label · «· Android» title · foot Gói · invent tile route label · proto tap-cycle tín hiệu · invent FAB/export.

## 5. Brand

Primary `#0C84C0` · sky wash `#0B4F8A`/`#2A9AD4` · white cards · caption gray · surface `#F2F2F7` · pending amber wash.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím indicator.

## 6. Signal

| Signal | Rule |
|--------|------|
| Tap target | ≥44×44 iOS · ≥48 dp Android |
| Title / tile / CTA | ≥16 |
| Pending caption | 13 |
| Contrast | label trên white / surface đạt |

## 7. Dual parity

Cùng copy VN · cùng 6 tile id · cùng pending · cùng `data-field=assetSearch` · cùng zones `LAY-ASSET`/`PH-HUB`/`#sc-hoat-dong-tai-san` · cùng auth · cùng icons ActivityIcon.  
Chrome only: status bar / TopBar vs TopAppBar / corner radius.  
Peer chrome parity `cuc-tai-san` (route/back/CTA twin khác · UI cùng).

## 8. A11y

| Item | Rule |
|------|------|
| Back | `aria-label` Quay lại |
| Tiles | role article/button disabled-feel · announce title + pending |
| Search | button · announce CTA |
| Focus | scrollIntoView · không trap |

## 9. Handoff

| Next | Artifact |
|------|----------|
| SA | api none · không migration hub · sibling list giữ road-assets |
| Dev | LOOKUP + nav CTA twin · auth · **không** invent tile `to` |
| QA | AC-AUTH/OPEN/TILE/CTA/FOCUS/BACK · dual proto reviewUrl |
| Review | design_confirm=approve · compact |

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.15.2 · feature=hoat-dong-tai-san · generatedAt=2026-11-20T08:15:30.000Z · taskId=task_54d2ed11 · contentHash=sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec · status=done
