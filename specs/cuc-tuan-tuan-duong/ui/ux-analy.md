# UX analy — cuc-tuan-tuan-duong (mobile list · Tuần đường)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-tuan-tuan-duong-control-hint.md` · `cuc-tuan-tuan-duong-real-data.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface `#F2F2F7` · card `#FFFFFF`/`#FFFBFE` · label `#1C1C1E` · caption `#8E8E93` · info wash `#E8F4FB`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `list`

## 1. IA

```
(entry hub cuc-tuan / deep-link /cuc/tuan/tuan-duong)
  → guest → login next=/cuc/tuan/tuan-duong
  → signed-in → #sc-cuc-tuan-tuan-duong DES-MOB-CTTD PH-01..05 data-testid=cuc-tuan-tuan-duong  ← this pack
  → twin /hoat-dong/tuan/tuan-duong → same surface (shared_action · cấm fork)
  → appear → GET patrol/sessions?patrolType=Tuần đường&page=1&pageSize=20
  → search submit → GET search&page=1
  → pager prev/next → GET page±1
  → row tap → cuc-tuan-tuan-duong-detail (sibling nav-only · không embed)
  → empty/error → Thử lại re-GET
  → Back → pop cuc-tuan / hoat-dong-tuan
  → tabs: none · không child form / sheet / export (GAP-MOB-ACT-02)
```

**Cấm** invent tab · Kind B filter · FAB · export · gộp detail body · start detail pack trong task list.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CTTD `#sc-cuc-tuan-tuan-duong` | Tuần đường | TopBar back+title | TopAppBar back+title | search · cards · pager |
| DES-MOB-CTTD-SEARCH | Search PH-02 | search field + Tìm | M3 search + Tìm | submit GET |
| DES-MOB-CTTD-ROW | Session card | inset card | M3 elevated card | push detail |
| DES-MOB-CTTD-PAGER | Pager PH-05 | prev/next | same | page GET |
| DES-MOB-CTTD-EMPTY / ERROR | Empty/Error PH-04 | EmptyChrome | same | Thử lại |

## 3. Zone

### DES-MOB-CTTD `#sc-cuc-tuan-tuan-duong`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| TopBar title | Tuần đường ≥16 | A `#page-title` / `.nav-title` | `LinmTopBar` | TopAppBar |
| Back | Quay lại → cuc-tuan | A `#nav-back` | interactive pop | predictive back |
| Search | placeholder Tìm mã / tuyến / người tuần ≥16 | B `#search-input` PH-02 | `LinmSearchField` | same |
| Search btn | Tìm | B `#search-btn` | Button | same |
| List cards | code · route · status · date · user · km | B `#list` `.card` PH-03 | `LazyVStack` cards | `LazyColumn` |
| Status chip | status 13 | B `.chip` | Chip | AssistChip / Text |
| Empty | Không có phiên tuần đường phù hợp. | B `#empty-panel` PH-04 | EmptyChrome | same |
| Error | Không tải được danh sách tuần đường. | B `#error-panel` PH-04 | Text + retry | same |
| Retry | Thử lại | B `.retry` | Button | same |
| Loading | Đang tải… | B `#loading` | ProgressView | CircularProgress |
| Pager | Trang 1/3 · ‹ › | B `#pager` PH-05 | HStack buttons | same |

**States:**

| State | Hành vi |
|-------|---------|
| default (signed-in) | GET page=1 · cards + pager |
| loading | «Đang tải…» · **cấm** fake demoItems SSOT |
| empty | empty copy + Thử lại |
| error / offline | error copy + toast + Thử lại · **cấm** hardcode list |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form write) |
| guest | Navigate login `next=/cuc/tuan/tuan-duong` · **cấm** `alert` |
| row tap | push `cuc-tuan-tuan-duong-detail` (sibling · nav-only) |
| search submit | page=1 · GET `search` · **cấm** invent type/zone filter |
| twin | same chrome + bind · **cấm** fork UI/DTO |

## 4. Copy SSOT

Tuần đường · Tìm mã / tuyến / người tuần · Tìm · Không có phiên tuần đường phù hợp. · Không tải được danh sách tuần đường. · Thử lại · Đang tải… · Trang {page}/{total} · Ngày tuần · Người tuần · KM · Quay lại

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» · device label · proto tap-cycle tín hiệu · invent Kind B toolbar · Xuất Excel / FAB.

## 5. Brand

Primary `#0C84C0` · surface `#F2F2F7` · white/`#FFFBFE` cards · caption gray · status chip info wash `#E8F4FB` / deep text.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím tab indicator.

## 6. Signal

**N/A** trên `#sc-cuc-tuan-tuan-duong` — không capsule tín hiệu · **không** tap cycle.

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| search | `#i-search` | `magnifyingglass` | `Search` |
| navBack | ‹ / ← | `chevron.left` | `ArrowBack` |
| pager | ‹ › | `chevron.left/right` | `NavigateBefore/Next` |
| status | text chip only | — | — |

**Cấm** invent glyph ngoài search/back/pager · Must GAP-MOB-ICON-* = closed.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade list | same |
| Search submit | reload list | same |
| Row tap | push detail / toast route | same |
| Pager | reload page | same |
| Back | pop → cuc-tuan | same |
| Retry | re-GET | same |

## 9. Gaps closed

| Gap | Status |
|-----|--------|
| GAP-DES-DEMO-RESCAN-01 | closed · hash skip · no re-scan |
| GAP-MOB-REAL-01/02 | closed · §B cite · cấm mock rows |
| Export / Kind B / FAB | none |
| Twin fork | closed · shared_action |
| Detail embed | closed · nav-only sibling |

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=cuc-tuan-tuan-duong · generatedAt=2026-11-19T00:00:00.000Z · taskId=task_e5d7a856 · contentHash=sha256:cuc-tuan-tuan-duong-ux-analy-20261119
