# UX analy — cuc-tuan-tuan-kiem (mobile list · Tuần kiểm)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-tuan-tuan-kiem-control-hint.md` · `cuc-tuan-tuan-kiem-real-data.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface `#F2F2F7` · card `#FFFFFF`/`#FFFBFE` · label `#1C1C1E` · caption `#8E8E93` · info wash `#E8F4FB`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `list`

## 1. IA

```
(entry hub cuc-tuan / deep-link /cuc/tuan/tuan-kiem)
  → guest → login next=/cuc/tuan/tuan-kiem
  → signed-in → #sc-cuc-tuan-tuan-kiem DES-MOB-CTTK PH-00..05 data-testid=cuc-tuan-tuan-kiem  ← this pack
  → twin /hoat-dong/tuan/tuan-kiem → same surface (shared_action · cấm fork)
  → appear → GET patrol/sessions?patrolType=Tuần kiểm&page=1&pageSize=50
  → no sessionId → needSession PH-04 · ẩn search/findings/journal/pager
  → pick session → GET findings?sessionId=&page=1&pageSize=20 + GET reviewed-journal-lines
  → search submit → client haystack · page=1
  → pager prev/next → GET findings page±1
  → finding tap → cuc-tuan-tuan-kiem-detail (sibling nav-only · không embed)
  → journal row → static RO · không nav P1
  → empty/error → Thử lại re-GET
  → Back → pop cuc-tuan / hoat-dong-tuan
  → tabs: none · không child form / sheet / export (GAP-MOB-ACT-02)
```

**Cấm** invent tab · Kind B filter · FAB · export · gộp detail body · findings-without-session · start detail pack trong task list.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CTTK `#sc-cuc-tuan-tuan-kiem` | Tuần kiểm | TopBar back+title | TopAppBar back+title | picker · search · findings · journal · pager |
| DES-MOB-CTTK-SESSION | Picker PH-01 | native Select | M3 Dropdown | set sessionId |
| DES-MOB-CTTK-SEARCH | Search PH-02 | search field + Tìm | M3 search + Tìm | client filter |
| DES-MOB-CTTK-ROW | Finding card | inset card | M3 elevated card | push detail |
| DES-MOB-CTTK-JOURNAL | Journal card | inset card | M3 elevated card | static |
| DES-MOB-CTTK-PAGER | Pager PH-05 | prev/next | same | page GET |
| DES-MOB-CTTK-NEED / EMPTY / ERROR | States PH-04 | EmptyChrome | same | Thử lại (empty/error) |

## 3. Zone

### DES-MOB-CTTK `#sc-cuc-tuan-tuan-kiem`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| TopBar title | Tuần kiểm ≥16 | A `#page-title` / `.nav-title` | `LinmTopBar` | TopAppBar |
| Back | Quay lại → cuc-tuan | A `#nav-back` | interactive pop | predictive back |
| Session picker | Phiên tuần kiểm ≥16 | B `#session-picker` PH-01 | Picker / Menu | ExposedDropdown |
| Search | placeholder Tìm mã / hạng mục / loại ≥16 | B `#search-input` PH-02 | `LinmSearchField` | same |
| Search btn | Tìm | B `#search-btn` | Button | same |
| Findings title | Phát hiện | B `#findings-title` | SectionTitle | same |
| Finding cards | code · hangMuc · kind · status · km · due | B `#list` `.card` PH-02 | `LazyVStack` cards | `LazyColumn` |
| Journal title | Nhật ký đã duyệt | B `#journal-title` PH-03 | SectionTitle | same |
| Journal cards | kind · narrative · review · at · km | B `#journal` `.j-card` | `LazyVStack` | `LazyColumn` |
| Need session | Chọn phiên tuần kiểm để xem phát hiện. | B `#need-session-panel` PH-04 | EmptyChrome | same |
| Empty | Không có phát hiện phù hợp. | B `#empty-panel` PH-04 | EmptyChrome | same |
| Error | Không tải được dữ liệu tuần kiểm. | B `#error-panel` PH-04 | Text + retry | same |
| Retry | Thử lại | B `.retry` | Button | same |
| Loading | Đang tải… | B `#loading` | ProgressView | CircularProgress |
| Pager | Trang 1/2 · ‹ › | B `#pager` PH-05 | HStack buttons | same |

**States:**

| State | Hành vi |
|-------|---------|
| default signed-in · no session | needSession · picker only |
| session selected | GET findings + journal · cards + pager |
| loading | «Đang tải…» · **cấm** fake demoItems SSOT |
| empty | empty copy + Thử lại (session set · 0 findings) |
| error / offline | error copy + toast + Thử lại · **cấm** hardcode list |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form write) |
| guest | Navigate login `next=/cuc/tuan/tuan-kiem` · **cấm** `alert` |
| finding tap | push `cuc-tuan-tuan-kiem-detail` (sibling · nav-only) |
| journal tap | no-op P1 (static) |
| search submit | page=1 · client haystack · **cấm** invent type/zone filter |
| twin | same chrome + bind · **cấm** fork UI/DTO |

## 4. Copy SSOT

Tuần kiểm · Phiên tuần kiểm · Tìm mã / hạng mục / loại · Tìm · Phát hiện · Nhật ký đã duyệt · Chọn phiên tuần kiểm để xem phát hiện. · Không có phát hiện phù hợp. · Chưa có dòng nhật ký đã duyệt. · Không tải được dữ liệu tuần kiểm. · Thử lại · Đang tải… · Trang {page}/{total} · KM · Hạn xử lý · Quay lại

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» · device label · proto tap-cycle tín hiệu · invent Kind B toolbar · Xuất Excel / FAB.

## 5. Brand

Primary `#0C84C0` · surface `#F2F2F7` · white/`#FFFBFE` cards · caption gray · chip info wash `#E8F4FB` / deep text.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím tab indicator.

## 6. Signal

| Signal | Rule |
|--------|------|
| session gate | findings/journal/search hidden until sessionId |
| toast | error / offline / retry / nav feedback · không alert |
| loading | aria-busy · Progress |
| pager | disabled prev on page 1 · next on last |
| dual | copy + zone ids **same** iOS/Android · chrome radius/font OK |

## 7. A11y / hit

| Control | Min |
|---------|-----|
| Back / Tìm / Pager / Retry / cards | ≥44 iOS · ≥48 Android |
| Search / Picker | ≥16 font · label ẩn OK nếu placeholder đủ |
| Chips | text 13 · contrast deep on wash |

## 8. Out / cấm

export · FAB · Kind B filter sheet · findings-without-session · invent API · ERP.* · mfeStdUrl · WebView · mock SSOT rows · CRUD · journal detail nav P1 · re-scan demo (`GAP-DES-DEMO-RESCAN-01`)

## 9. Gate

| Check | Result |
|-------|--------|
| dual chrome copy | PASS |
| session gate | PASS |
| PH-00..05 zones | PASS |
| real-data §B bind | PASS |
| export / Kind B | none |
| design_confirm | approve (autoApprove) |

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=cuc-tuan-tuan-kiem · generatedAt=2026-11-19T02:25:00.000Z · taskId=task_8e3dd5cf · contentHash=sha256:cuc-tuan-tuan-kiem-ux-analy-20261119 · hashSkip=yes
