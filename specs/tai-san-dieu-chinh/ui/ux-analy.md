# UX analy — tai-san-dieu-chinh (mobile list · Bớt hoặc sửa tài sản)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/tai-san-dieu-chinh-control-hint.md` · `tai-san-dieu-chinh-real-data.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF`/`#FFFBFE` · label `#1C1C1E` · caption `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `list`

## 1. IA

```
(entry hub tai-san tileAdjust / deep-link /tai-san/dieu-chinh · alias /asset/adjust)
  → guest → Empty + Đăng nhập → /trang-chu · no GET
  → signed-in → #sc-tai-san-dieu-chinh DES-MOB-ASSET-ADJUST AA-03..AA-08 data-testid=tai-san-dieu-chinh  ← this pack
  → search debounce 320ms → GET asset/road-assets?search&page=1&pageSize=50
  → Sửa AA-07 → /tai-san/danh-sach?id={id} (reuse peer · cấm PUT)
  → Bớt AA-06 → AA-08 confirm → DELETE soft · toast · refresh list
  → Hủy modal → close · giữ list
  → pager prev/next → GET page±1 pageSize=50
  → empty/error → Thử lại re-GET · **cấm** demoItems
  → DELETE fail → toastFail · giữ row / modal theo UX
  → Back → pop tai-san
  → tabs: none · không child form / FAB / export (GAP-MOB-ACT-02)
```

**Cấm** invent tab · Kind B filter · FAB · export · PUT · hard delete · re-scan demo · start SA/Dev (GAP-PKT-ROLE-01).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-ASSET-ADJUST `#sc-tai-san-dieu-chinh` | Bớt hoặc sửa tài sản | TopBar back+title | TopAppBar back+title | search · cards · pager · modal |
| DES-MOB-ASSET-ADJUST-SEARCH | Search AA-03 | search field debounce | M3 search debounce | GET search |
| DES-MOB-ASSET-ADJUST-CARD | Asset row AA-04 | inset card | M3 elevated card | Sửa · Bớt |
| DES-MOB-ASSET-ADJUST-PAGER | Pager | prev/next | same | page GET · size 50 |
| DES-MOB-ASSET-ADJUST-CONFIRM | Modal AA-08 | dialog | M3 AlertDialog | Hủy / Bớt DELETE |

## 3. Zone

### DES-MOB-ASSET-ADJUST `#sc-tai-san-dieu-chinh`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| TopBar title | Bớt hoặc sửa tài sản ≥16 | A `#page-title` | `LinmTopBar` | TopAppBar |
| Back | Quay lại → tai-san | A `#nav-back` | interactive pop | predictive back |
| Guest | Đăng nhập để bớt hoặc sửa… + CTA | B `#guest-panel` | EmptyChrome | same |
| Search | Tìm mã / loại / tuyến… ≥16 | B `#search-input` AA-03 | `LinmSearchField` | same |
| List cards | code · type · route · Sửa · Bớt | B `#list` `.card` AA-04 | `LazyVStack` | `LazyColumn` |
| btnEdit | Sửa | B `.btn-edit` AA-07 | Button | TextButton |
| btnRemove | Bớt | B `.btn-remove` AA-06 | Button | TextButton |
| Empty | Không có tài sản… / Không tìm thấy… | B `#empty-panel` AA-05 | EmptyChrome | same |
| Error | Không tải được danh sách | B `#error-panel` AA-05 | Text + retry | same |
| Retry | Thử lại | B `.retry` | Button | same |
| Loading | Đang tải… | B `#loading` | ProgressView | CircularProgress |
| Pager | Trước / Sau · Trang {n} | B `#pager` | HStack | Row |
| Confirm | Xác nhận bớt · {code} · Hủy/Bớt | B `#confirm-modal` AA-08 | Dialog | AlertDialog |
| Toast | deleteOk / deleteFail | B `#toast` | `LinmToast` | Snackbar |

**States:**

| State | Hành vi |
|-------|---------|
| default (signed-in) | GET page=1 pageSize=50 · cards + pager |
| loading | «Đang tải…» · **cấm** fake demoItems SSOT |
| empty / emptyFilter | empty copy · retry chỉ khi error |
| error / offline | error copy + Thử lại · **cấm** hardcode list |
| guest | Empty + Đăng nhập → `/trang-chu` · **cấm** GET · **cấm** `alert` |
| Sửa | nav peer `tai-san-danh-sach?id=` · **cấm** PUT |
| Bớt open | AA-08 · bind `{code}` · block Hủy while deleting |
| Bớt confirm | DELETE soft · toastOk · refresh · close modal |
| Bớt fail | toastFail · giữ row · **cấm** fake ok |
| search debounce | page=1 · GET `search` · **cấm** invent Kind B |
| leave dirty | **N/A** |
| GPS / camera / map | **N/A** trên slug (Sửa peer có pin) |

## 4. Copy SSOT

Bớt hoặc sửa tài sản · Tìm mã / loại / tuyến… · Không có tài sản đang hoạt động · Không tìm thấy… · Không tải được danh sách · Thử lại · Đang tải… · Trước · Sau · Quay lại · Đăng nhập để bớt hoặc sửa tài sản. · Đăng nhập · Sửa · Bớt · Xác nhận bớt tài sản · Bớt (soft-delete) tài sản {code}? Thao tác có thể hoàn tác phía quản trị. · Hủy · Đã bớt tài sản · Không bớt được tài sản. Thử lại.

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» · device label · «gen realapp» · invent Kind B toolbar · Xuất Excel / FAB · hard delete copy.

## 5. Brand

Primary `#0C84C0` · danger `#F03C30` · surface `#F2F2F7` · white/`#FFFBFE` cards · caption gray.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím tab indicator.

## 6. Signal

**N/A** trên `#sc-tai-san-dieu-chinh` — không capsule tín hiệu · **không** tap cycle.

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| search | `#i-search` | `magnifyingglass` | `Search` |
| navBack | ‹ / ← | `chevron.left` | `ArrowBack` |
| pager | ‹ › | `chevron.left/right` | `NavigateBefore/Next` |
| Sửa / Bớt | text only | — | — |

**Cấm** invent glyph ngoài search/back/pager · Must GAP-MOB-ICON-* = closed.

## 8. Motion

| Motion | Spec |
|--------|------|
| List appear | fade/slide 200ms |
| Modal AA-08 | present/dismiss 200–250ms |
| Toast | show 2s · fade |
| Search debounce | 320ms · **không** spinner mỗi key nếu loading list |

**Cấm** confetti · spring ồn · fake progress khi DELETE fail.

## 9. A11y / device

| Item | Spec |
|------|------|
| Tap target | ≥44×44 |
| Typography | label 13 · body ≥16 · modal title 17 |
| Guest | no GET · CTA Đăng nhập |
| Offline | error + retry · toastFail on DELETE |
| Alert | **cấm** native system alert cho Bớt |
| Leave dirty | N/A |

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=tai-san-dieu-chinh · generatedAt=2026-11-19T16:05:00.000Z · taskId=task_dfe05c96 · contentHash=sha256:tsdc-ch-20261119a · hashSkip=yes
