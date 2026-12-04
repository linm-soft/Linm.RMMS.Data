# UX analy — cuc-ke-hoach-thong-tin (mobile list · Thông tin chung)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-ke-hoach-thong-tin-control-hint.md` · `cuc-ke-hoach-thong-tin-real-data.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface `#F2F2F7` · card `#FFFFFF`/`#FFFBFE` · label `#1C1C1E` · caption `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `list`

## 1. IA

```
(entry hub cuc-ke-hoach planInfo / deep-link /cuc/ke-hoach/thong-tin)
  → guest → login next=/cuc/ke-hoach/thong-tin
  → signed-in → #sc-cuc-ke-hoach-thong-tin DES-MOB-PLAN-INFO-LIST PH-01..05 data-testid=cuc-ke-hoach-thong-tin  ← this pack
  → search submit → GET maintenance/work-orders?search&page=1&pageSize=20
  → row tap → cuc-ke-hoach-thong-tin-detail /{id}
  → pager prev/next → GET page±1
  → empty/error → Thử lại re-GET
  → Back → pop cuc-ke-hoach
  → twin /hoat-dong/ke-hoach/thong-tin share page (pending_confirm)
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
```

**Cấm** invent tab · Kind B filter · FAB · gộp detail body · start pending_confirm (GAP-MOB-ACT-06).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-PLAN-INFO-LIST `#sc-cuc-ke-hoach-thong-tin` | Thông tin chung | TopBar back+title | TopAppBar back+title | search · cards · pager |
| DES-MOB-PLAN-INFO-SEARCH | Search PH-02 | search field + Tìm | M3 search + Tìm | submit GET |
| DES-MOB-PLAN-INFO-CARD | WO card | inset card | M3 elevated card | push detail |
| DES-MOB-PLAN-INFO-PAGER | Pager PH-05 | prev/next | same | page GET |

## 3. Zone

### DES-MOB-PLAN-INFO-LIST `#sc-cuc-ke-hoach-thong-tin`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| TopBar title | Thông tin chung ≥16 | A `#page-title` / `.nav-title` | `LinmTopBar` | TopAppBar |
| Back | Quay lại → cuc-ke-hoach | A `#nav-back` | interactive pop | predictive back |
| Search | placeholder Tìm mã / tiêu đề / tuyến ≥16 | B `#search-input` PH-02 | `LinmSearchField` | same |
| Search btn | Tìm | B `#search-btn` | Button | same |
| List cards | code · title · chips · meta | B `#list` `.card` PH-03 | `LazyVStack` cards | `LazyColumn` |
| Empty | Không có kế hoạch phù hợp. | B `#empty-panel` PH-04 | EmptyChrome | same |
| Error | Không tải được danh sách kế hoạch. | B `#error-panel` PH-04 | Text + retry | same |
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
| guest | Navigate login `next=/cuc/ke-hoach/thong-tin` · **cấm** `alert` |
| row tap | push detail sibling (pending_confirm) |
| search submit | page=1 · GET `search` · **cấm** `workType=` |

## 4. Copy SSOT

Thông tin chung · Tìm mã / tiêu đề / tuyến · Tìm · Không có kế hoạch phù hợp. · Không tải được danh sách kế hoạch. · Thử lại · Đang tải… · Trang {page}/{total} · Tuyến · Hạn · Tiến độ · Quay lại · chip: Sửa chữa / Kiểm tra / Khẩn cấp · Mới / Đang thực hiện / Hoàn thành / Đã hủy

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» · device label · proto tap-cycle tín hiệu · «gen realapp» · invent Kind B toolbar labels · Xuất Excel / FAB.

## 5. Brand

Primary `#0C84C0` · surface `#F2F2F7` · white/`#FFFBFE` cards · caption gray · status wash warn/info/ok.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím tab indicator.

## 6. Signal

**N/A** trên `#sc-cuc-ke-hoach-thong-tin` — không capsule tín hiệu · **không** tap cycle.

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
| Back | pop → cuc-ke-hoach | same |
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
- [ ] Auth gate guest → login next · signed-in GET work-orders
- [ ] pageSize=20 · progress display-only · **cấm** `workType=`
- [ ] Empty/error + retry · **cấm** demoItems SSOT
- [ ] Row → detail sibling only · **cấm** invent CRUD/FAB/export

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.15.2 · feature=cuc-ke-hoach-thong-tin · generatedAt=2026-11-19T02:05:00.000Z · taskId=task_60de8938 · contentHash=sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd
