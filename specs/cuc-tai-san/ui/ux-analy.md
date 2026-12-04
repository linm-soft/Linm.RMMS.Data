# UX analy — cuc-tai-san (mobile hub · Quản lý tài sản KCHT)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-tai-san-control-hint.md` · `cuc-tai-san-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7` · pending `#9A6700` wash  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry /cuc/tai-san · auth required)
  → guest → login next=/cuc/tai-san…
  → #sc-cuc-tai-san DES-MOB-CUC-TAI-SAN LAY-ASSET PH-HUB data-testid=cuc-tai-san   ← this pack
  → tileRoad|Bridge|Tunnel|Culvert|Atgt|Other → no-op placeholder
  → btnSearch → cuc-tai-san-tra-cuu
  → ?focus= → scroll tile · không route mới
  → navBack → cuc-dbvn / twin /hoat-dong
  → tabs: none trên content
  → không child form / sheet / Lưu / invent tile routes
```

**Cấm** invent tab · invent tile product screens · reorder tiles lệch web · gộp tra-cuu body.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-TAI-SAN `#sc-cuc-tai-san` | Quản lý tài sản kết cấu hạ tầng | TopBar + tile grid HIG | TopAppBar + M3 grid OK | 6 tiles + search |
| DES-MOB-CUC-TAI-SAN-HUB `PH-HUB` | Tile hub | 2-col HubTile | same copy | display |
| DES-MOB-CUC-TAI-SAN-CTA | Tra cứu | primary HubCTA | FilledButton OK | nav list |

## 3. Zone

### DES-MOB-CUC-TAI-SAN `#sc-cuc-tai-san`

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
| guest | navigate login `next=/cuc/tai-san…` · **cấm** `alert` |
| tap tile | toast optional pending · **không** push |
| tap search | push `cuc-tai-san-tra-cuu` |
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

Cùng copy VN · cùng 6 tile id · cùng pending · cùng `data-field=assetSearch` · cùng zones `LAY-ASSET`/`PH-HUB`/`#sc-cuc-tai-san` · cùng auth · cùng icons ActivityIcon.  
Chrome only: status bar / TopBar vs TopAppBar / corner radius.

## 8. A11y

| Item | Rule |
|------|------|
| Back | `aria-label` Quay lại |
| Tiles | role article/button disabled-feel · announce title + pending |
| Search | button · announce CTA |
| Focus | scrollIntoView · không trap |

## 9. Handoff

| Next | Need |
|------|------|
| SA | api none · Step 4b N/A · sibling list giữ road-assets |
| TL/Dev | bind LOOKUP · nav CTA · **cấm** invent tile routes |
| QA | auth · 6 pending · CTA → tra-cuu · offline open · focus scroll |

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.15.2 · feature=cuc-tai-san · generatedAt=2026-11-19T01:40:00.000Z · taskId=task_dd86f308 · contentHash=sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522 · hashSkip=yes
