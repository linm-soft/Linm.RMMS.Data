# UX analy — tai-san-danh-sach (mobile list · Danh sách tài sản)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/tai-san-danh-sach-control-hint.md` · `tai-san-danh-sach-real-data.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface `#F2F2F7` · card `#FFFFFF`/`#FFFBFE` · label `#1C1C1E` · caption `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `list`

## 1. IA

```
(entry hub tai-san tileList / deep-link /tai-san/danh-sach · optional ?type= ?zone=)
  → guest → Empty + Đăng nhập → /trang-chu · no GET
  → signed-in → #sc-tai-san-danh-sach DES-MOB-ASSET-LIST AL-03..AL-13 data-testid=tai-san-danh-sach  ← this pack
  → search debounce 320ms → GET asset/road-assets?search&page=1&pageSize=50
  → row tap → same-slug ?id= · GET /{id} · DES-MOB-ASSET-DETAIL AL-11
  → pin AL-12 → /ban-do?focus={id} (reuse)
  → detail back → clear id · list
  → pager prev/next → GET page±1 pageSize=50
  → empty/error → Thử lại re-GET · **cấm** demoItems
  → Back (list) → pop tai-san
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
```

**Cấm** invent tab · Kind B filter · FAB · export · PUT · enqueue detail sibling · start SA/Dev (GAP-PKT-ROLE-01).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-ASSET-LIST `#sc-tai-san-danh-sach` | Danh sách tài sản | TopBar back+title | TopAppBar back+title | search · cards · pager |
| DES-MOB-ASSET-LIST-SEARCH | Search AL-03 | search field debounce | M3 search debounce | GET search |
| DES-MOB-ASSET-LIST-CARD | Asset row AL-06 | inset card | M3 elevated card | `?id=` |
| DES-MOB-ASSET-LIST-PAGER | Pager | prev/next | same | page GET · size 50 |
| DES-MOB-ASSET-DETAIL | Chi tiết AL-11 | form RO | same | pin map |
| DES-MOB-ASSET-PIN | Pin AL-12 | primary CTA | same | `/ban-do?focus=` |

## 3. Zone

### DES-MOB-ASSET-LIST `#sc-tai-san-danh-sach`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| TopBar title | Danh sách tài sản ≥16 | A `#page-title` | `LinmTopBar` | TopAppBar |
| Back | Quay lại → tai-san / clear id | A `#nav-back` | interactive pop | predictive back |
| Guest | Đăng nhập để xem… + CTA | B `#guest-panel` | EmptyChrome | same |
| Search | Tìm mã / loại / tuyến… ≥16 | B `#search-input` AL-03 | `LinmSearchField` | same |
| List cards | name · type · code·route·km | B `#list` `.card` AL-04/06 | `LazyVStack` | `LazyColumn` |
| Empty | Không có tài sản / Không tìm thấy… | B `#empty-panel` AL-05 | EmptyChrome | same |
| Error | Không tải được danh sách | B `#error-panel` AL-05 | Text + retry | same |
| Retry | Thử lại | B `.retry` | Button | same |
| Loading | Đang tải… | B `#loading` | ProgressView | CircularProgress |
| Pager | Trước / Sau · Trang {n} | B `#pager` | HStack | Row |
| Detail RO | detail.* fields | B `#detail-panel` AL-11 | ReadonlyField | same |
| Pin map | Xem trên bản đồ | B `#pin-map` AL-12 | Button | same |
| Detail empty | notFound / loadError | B `#detail-empty` AL-13 | EmptyChrome | same |

**States:**

| State | Hành vi |
|-------|---------|
| default (signed-in) | GET page=1 pageSize=50 · cards + pager |
| loading | «Đang tải…» · **cấm** fake demoItems SSOT |
| empty / emptyFilter | empty copy · retry chỉ khi error |
| error / offline | error copy + Thử lại · **cấm** hardcode list |
| guest | Empty + Đăng nhập → `/trang-chu` · **cấm** GET · **cấm** `alert` |
| row tap | same-slug `?id=` · GET detail |
| detail | RO fields · pin enable nếu có lat/lng |
| detail 404 / loadError | AL-13 + retry |
| search debounce | page=1 · GET `search` · **cấm** invent type/zone chips |
| leave dirty | **N/A** |
| GPS / camera | **N/A** request (display-only GPS trên detail) |

## 4. Copy SSOT

Danh sách tài sản · Tìm mã / loại / tuyến… · Không có tài sản · Không tìm thấy… · Không tải được danh sách · Thử lại · Đang tải… · Trước · Sau · Quay lại · Đăng nhập để xem danh sách tài sản. · Đăng nhập · Chi tiết · Tên tài sản · Tên loại · Mã TS · Trạng thái · Cập nhật lần cuối · KM · Định vị · Tuyến · Xem trên bản đồ · Không tìm thấy tài sản · Không tải được chi tiết · chip loại via `assetTypeLabel`

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» · device label · «gen realapp» · invent Kind B toolbar · Xuất Excel / FAB.

## 5. Brand

Primary `#0C84C0` · surface `#F2F2F7` · white/`#FFFBFE` cards · caption gray · type chip info wash.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím tab indicator.

## 6. Signal

**N/A** trên `#sc-tai-san-danh-sach` — không capsule tín hiệu · **không** tap cycle.

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| search | `#i-search` | `magnifyingglass` | `Search` |
| navBack | ‹ / ← | `chevron.left` | `ArrowBack` |
| pager | ‹ › | `chevron.left/right` | `NavigateBefore/Next` |
| pinMap | `#i-map` | `map` | `Map` |
| chips | text only | — | — |

**Cấm** invent glyph ngoài search/back/pager/map · Must GAP-MOB-ICON-* = closed.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade list | same |
| Search debounce | reload list | same |
| Row tap | push-in detail same slug | same |
| Detail back | clear id · list | same |
| Pin map | navigate ban-do | same |
| Pager | reload page | same |
| Back list | pop → tai-san | same |
| Retry | re-GET | same |

## 9. Gate

| Check | Result |
|-------|--------|
| Dual prototype iOS+Android | **PASS** |
| Zones AL-03…AL-13 · `#sc-tai-san-danh-sach` | **PASS** |
| pageSize 50 · debounce search · detail same-slug · pin ban-do | **PASS** |
| Cấm Kind B / FAB / export / PUT / demoItems / mfeStdUrl | **PASS** |
| design_confirm | **approve** (autoApprove=ON) |
| hashSkip / GAP-DES-DEMO-RESCAN-01 | **PASS** (no re-scan) |

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=tai-san-danh-sach · generatedAt=2026-11-19T14:00:00.000Z · taskId=task_61479428 · contentHash=sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44
