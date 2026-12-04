# UX analy — cuc-tai-san-tra-cuu (mobile list · Tra cứu tài sản)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-tai-san-tra-cuu-control-hint.md` · `cuc-tai-san-tra-cuu-real-data.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface `#F2F2F7` · card `#FFFFFF`/`#FFFBFE` · label `#1C1C1E` · caption `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `list`

## 1. IA

```
(entry hub cuc-tai-san assetSearch / deep-link /cuc/tai-san/tra-cuu)
  → guest → login next=/cuc/tai-san/tra-cuu
  → signed-in → #sc-cuc-tai-san-tra-cuu DES-MOB-ASSET-SEARCH-LIST PH-01..05 data-testid=cuc-tai-san-tra-cuu  ← this pack
  → search submit → GET asset/road-assets?search&page=1&pageSize=20
  → row tap → cuc-tai-san-tra-cuu-detail /{id}
  → pager prev/next → GET page±1
  → empty/error → Thử lại re-GET
  → Back → pop cuc-tai-san
  → twin /hoat-dong/tai-san/tra-cuu share page (pending_confirm)
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
```

**Cấm** invent tab · Kind B filter · FAB · gộp detail body · start pending_confirm (GAP-MOB-ACT-06).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-ASSET-SEARCH-LIST `#sc-cuc-tai-san-tra-cuu` | Tra cứu, thống kê tài sản | TopBar back+title | TopAppBar back+title | search · cards · pager |
| DES-MOB-ASSET-SEARCH-SEARCH | Search PH-02 | search field + Tìm | M3 search + Tìm | submit GET |
| DES-MOB-ASSET-SEARCH-CARD | Asset card | inset card | M3 elevated card | push detail |
| DES-MOB-ASSET-SEARCH-PAGER | Pager PH-05 | prev/next | same | page GET |

## 3. Zone

### DES-MOB-ASSET-SEARCH-LIST `#sc-cuc-tai-san-tra-cuu`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| TopBar title | Tra cứu, thống kê tài sản ≥16 | A `#page-title` / `.nav-title` | `LinmTopBar` | TopAppBar |
| Back | Quay lại → cuc-tai-san | A `#nav-back` | interactive pop | predictive back |
| Search | placeholder Tìm mã / loại / tuyến ≥16 | B `#search-input` PH-02 | `LinmSearchField` | same |
| Search btn | Tìm | B `#search-btn` | Button | same |
| List cards | code · name · type · route | B `#list` `.card` PH-03 | `LazyVStack` cards | `LazyColumn` |
| Empty | Không có tài sản phù hợp. | B `#empty-panel` PH-04 | EmptyChrome | same |
| Error | Không tải được danh sách tài sản. | B `#error-panel` PH-04 | Text + retry | same |
| Retry | Thử lại | B `.retry` | Button | same |
| Loading | Đang tải… | B `#loading` | ProgressView | CircularProgress |
| Pager | Trang 1/3 · ‹ › | B `#pager` PH-05 | HStack buttons | same |

**States:**

| State | Hành vi |
|-------|---------|
| default (signed-in) | GET page=1 · cards + pager |
| loading | «Đang tải…» · **cấm** fake demoItems SSOT |
| empty | empty copy + Thử lại |
| error / offline | error copy + Thử lại · **cấm** hardcode list |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form write) |
| guest | Navigate login `next=/cuc/tai-san/tra-cuu` · **cấm** `alert` |
| row tap | push detail sibling (pending_confirm) |
| search submit | page=1 · GET `search` · **cấm** invent type/zone filter |

## 4. Copy SSOT

Tra cứu, thống kê tài sản · Tìm mã / loại / tuyến · Tìm · Không có tài sản phù hợp. · Không tải được danh sách tài sản. · Thử lại · Đang tải… · Trang {page}/{total} · Tuyến · Quay lại · chip loại via `assetTypeLabel`

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» · device label · proto tap-cycle tín hiệu · «gen realapp» · invent Kind B toolbar labels · Xuất Excel / FAB.

## 5. Brand

Primary `#0C84C0` · surface `#F2F2F7` · white/`#FFFBFE` cards · caption gray · type chip info wash.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím tab indicator.

## 6. Signal

**N/A** trên `#sc-cuc-tai-san-tra-cuu` — không capsule tín hiệu · **không** tap cycle.

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| search | `#i-search` | `magnifyingglass` | `Search` |
| navBack | ‹ / ← | `chevron.left` | `ArrowBack` |
| pager | ‹ › | `chevron.left/right` | `NavigateBefore/Next` |
| chips | text only | — | — |

**Cấm** invent glyph ngoài search/back/pager · Must GAP-MOB-ICON-* = closed.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade list | same |
| Search submit | reload list | same |
| Row tap | push detail / toast route | same |
| Pager | reload page | same |
| Back | pop → cuc-tai-san | same |
| Retry | re-GET | same |

**Cấm** noise infinite pulse trên card.

## 9. GAP / Dev checklist (parity)

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-MOB-DES-PFX-01 | Dual path `ios/` · `android/` | Keep |
| GAP-TAB-01 | tabs none | Keep |
| GAP-DES-DEMO-RESCAN-01 | hash skip · no re-scan | Keep |
| GAP-MOB-ACT-02 | 1 action / screen · no child form | Keep |
| GAP-FILTER-WRAP-02 | N/A phone search · không Kind B bar | Keep |

- [ ] Dual prototype path `ios/` · `android/`
- [ ] Copy LOOKUP dual same · type title/card ≥16 · meta/chip **13**
- [ ] Auth gate guest → login next · signed-in GET road-assets
- [ ] pageSize=20 · **cấm** invent type/zone Kind B
- [ ] Empty/error + retry · **cấm** demoItems SSOT
- [ ] Row → detail sibling only · **cấm** invent CRUD/FAB/export

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.15.2 · feature=cuc-tai-san-tra-cuu · generatedAt=2026-11-19T04:45:00.000Z · taskId=task_48f9f8f4 · contentHash=sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
