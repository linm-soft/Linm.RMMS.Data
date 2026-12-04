# Design — cuc-tuan-tuan-kiem (mobile list · Tuần kiểm)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem` |
| title | [Design] [Mobile] [Cục tuần] -> Tuần kiểm |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_8e3dd5cf`) |
| packKind | **`list`** |
| changeScope | `new_page` |
| stack | `native_dual` |
| formPattern | **N/A** (RO list · session picker + search + findings + journal + pager · no write) |
| grid_standard | **`mobile_list_readonly`** · Kind B full **N/A** · **cấm** LinErpListFilterBar / export / FAB / DES-GRID CRUD |
| kit_missing_confirm | **N/A** — reuse kit dual (`LinmTopBar` · Select/Picker · `LinmSearchField` · `LinmList` / `LinmListRow` · Chip · `EmptyChrome` · `LinmSecondaryButton`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web SSOT `PatrolInspectListPage.tsx` · URL `/cuc/tuan/tuan-kiem` · twin `/hoat-dong/tuan/tuan-kiem` reuse |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · hash skip `contentHash` control-hint-20261119 / real-data-20261119 · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| updatedAt | `2026-11-19T02:25:00.000Z` |
| taskId | `task_8e3dd5cf` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-tuan-tuan-kiem.md` |
| DEM | `specs/cuc-tuan-tuan-kiem/ui/prototype/{ios,android}/index.html` |
| MAP | `ui/html-to-native-map.md` |
| DA | `_data-analy/cuc-tuan-tuan-kiem-control-hint.md` · `cuc-tuan-tuan-kiem-real-data.md` · `cuc-tuan-tuan-kiem-bff-endpoints.md` · `cuc-tuan-tuan-kiem-action-tree.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / invent Kind B / invent `api/v1/cuc-tuan-tuan-kiem` / typed CRUD / export CTA / findings-without-session.  
**Hash skip:** inventory + controlHint + real-data §A+§B từ DA — **cấm** re-scan demo HTML / crawl CTX (`GAP-DES-DEMO-RESCAN-01`).

## 1. Pattern

| Surface | Push list `#sc-cuc-tuan-tuan-kiem` · **không** Modal/Sheet embed detail · **không** segment · **không** FAB |
| Action this slug | GET sessions `patrolType=Tuần kiểm` · pick session → GET findings + reviewed-journal-lines · client search · pager · empty/error/retry · row tap → sibling detail nav-only |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | `GET patrol/sessions` · `GET patrol/findings?sessionId=` · `GET …/reviewed-journal-lines` · findings pageSize **20** · prefix `mobile-bff/api/v1` · **cấm** invent path |
| Filter | 1 picker row PH-01 + 1 search row PH-02 · **cấm** multi-chip filter · **cấm** export |
| Session gate | **HARD** — search + findings + journal **chỉ** khi `sessionId` set · **cấm** findings GET thiếu sessionId |
| Row tap | navigate `cuc-tuan-tuan-kiem-detail` · **không** CRUD / embed sheet trên list · journal **không** nav detail P1 |
| Twin | `hoat-dong-tuan-tuan-kiem` = **shared_action** same surface · **cấm** fork |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi | PH |
|------------|--------|---------------|-----|
| `DES-MOB-CTTK` `#sc-cuc-tuan-tuan-kiem` | Tuần kiểm | TopBar · picker · search · findings · journal · pager · empty/error | PH-00..05 |
| `DES-MOB-CTTK-SESSION` | Phiên tuần kiểm | Select · change → page=1 · clear search · reload findings+journal | PH-01 |
| `DES-MOB-CTTK-SEARCH` | Tìm | SearchField + **Tìm** · client haystack · page=1 | PH-02 |
| `DES-MOB-CTTK-ROW` | Phát hiện | code · hangMuc · kind/status Chip · KM · hạn · tap → detail | PH-02 |
| `DES-MOB-CTTK-JOURNAL` | Nhật ký đã duyệt | kind · narrative · review Chip · at · km · **static** | PH-03 |
| `DES-MOB-CTTK-NEED` | Need session | Chọn phiên tuần kiểm để xem phát hiện. | PH-04 |
| `DES-MOB-CTTK-EMPTY` | Empty | Không có phát hiện phù hợp. · Thử lại | PH-04 |
| `DES-MOB-CTTK-ERROR` | Error | Không tải được dữ liệu tuần kiểm. + toast · Thử lại | PH-04 |
| `DES-MOB-CTTK-PAGER` | Pager | Trước · Trang {page}/{total} · Sau · size 20 | PH-05 |

### IA lock

```
(auth) … → cuc-tuan → tile «Tuần kiểm»
  → push #sc-cuc-tuan-tuan-kiem DES-MOB-CTTK  ← this pack
     twin entry: hoat-dong-tuan → same surface (shared_action)
  → Appear = GET patrol/sessions?patrolType=Tuần kiểm&page=1&pageSize=50
  → No sessionId = needSession (PH-04) · ẩn search/findings/journal/pager
  → Pick session = set sessionId · page=1 · clear search
       → GET findings?sessionId=&page=1&pageSize=20
       → GET …/reviewed-journal-lines
  → Search submit = client haystack filter · page=1 (không invent server filter Kind B)
  → Pager = page±1 · GET findings
  → 0 findings = empty copy · journal empty riêng
  → fail/offline = error + toast + Thử lại · cấm fake 200 / mock rows
  → Tap finding = nav cuc-tuan-tuan-kiem-detail (sibling · không implement trong pack)
  → Journal row = RO static · không nav P1
  → Back = pop cuc-tuan / hoat-dong-tuan
```

**Cấm** invent tab / FAB / export / filter sheet / CRUD CTA · watermark Gói · device label · «Có mạng».

## 3. Field inventory (kit dual · cite control-hint CTTK-*)

| Field | VN | Kit dual | SF ↔ Material | Notes |
|-------|----|----------|---------------|-------|
| navBack | (hub) | `LinmTopBar` leading | `chevron.left` ↔ `ArrowBack` | pop `cuc-tuan` / twin hub |
| title | Tuần kiểm | `LinmTopBar` title | — | fixed · ≥16/17 |
| sessionPicker | Phiên tuần kiểm | Select / Picker 16 | — | PH-01 · GET sessions |
| searchInput | Tìm mã / hạng mục / loại | `LinmSearchField` 16 | `magnifyingglass` ↔ `Search` | PH-02 · gated |
| searchBtn | Tìm | TextButton / Button | — | submit → page=1 |
| findingsTitle | Phát hiện | SectionTitle 16 | — | PH-02 |
| listHost | Danh sách phát hiện | `LinmList` | — | GET findings |
| rowCode | (mã) | Text **13** | — | `code` |
| rowHangMuc | (hạng mục) | Text **≥16** | — | `hangMuc` |
| rowKind | (loại) | Chip **13** | — | `findingKind` |
| rowStatus | (status) | Chip **13** | — | `status` |
| rowKm | KM | Text **13** | — | kmFrom–kmTo |
| rowDue | Hạn xử lý | Text **13** | — | `dueAt` ICT |
| journalTitle | Nhật ký đã duyệt | SectionTitle 16 | — | PH-03 |
| journalHost | Danh sách nhật ký | `LinmList` | — | reviewed-journal-lines |
| journalKind | (loại) | Text **13** | — | `kind` |
| journalNarrative | (nội dung) | Text **≥16** | — | `narrative` |
| journalReview | (review) | Chip **13** | — | `review` |
| journalAt | Thời điểm | Text **13** | — | `at` ICT |
| journalKm | KM | Text **13** | — | `kmText` |
| needSession | Chọn phiên tuần kiểm để xem phát hiện. | `EmptyChrome` ≥16 | — | PH-04 |
| emptyState | Không có phát hiện phù hợp. | `EmptyChrome` ≥16 | — | PH-04 |
| journalEmpty | Chưa có dòng nhật ký đã duyệt. | `EmptyChrome` ≥16 | — | PH-03 |
| errorState | Không tải được dữ liệu tuần kiểm. | Text ≥16 | — | + toast |
| retryBtn | Thử lại | `LinmSecondaryButton` 16 | — | re-GET |
| pagerPrev / Next | Trước / Sau | IconButton | chevron ↔ NavigateBefore/Next | PH-05 |
| pagerLabel | Trang {page}/{total} | Text **13** | — | |
| loading | Đang tải… | Progress | — | `aria-busy` |

### Demo sample rows (prototype only · **cấm** ship `demoItems` SSOT)

| code | hangMuc | kind | status | km | due |
|------|---------|------|--------|-----|-----|
| TK-F-1101 | Mặt đường nứt | Hư hỏng | Mở | 12+100–12+150 | 2026-11-25 |
| TK-F-1102 | Biển báo mờ | ATGT | Đang xử lý | 14+000 | 2026-11-30 |
| TK-F-1103 | Rãnh thoát nước | Thoát nước | Đóng | 8+200–8+300 | — |

| journal kind | narrative | review | at | km |
|--------------|-----------|--------|-----|-----|
| Kiểm tra | Đã duyệt hiện trường đoạn QL.1 | Đã duyệt | 2026-11-10 09:15 | 12+000 |
| Ghi chú | Bổ sung ảnh hiện trạng | Đã duyệt | 2026-11-11 14:40 | 14+000 |

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| primary | `#0C84C0` | nav / search btn / accent |
| deep | `#086A9A` | pressed / chip text |
| info wash | `#E8F4FB` | status chip bg |
| surface iOS | `#F2F2F7` | page |
| surface Android | `#FFFBFE` | page |
| card | `#FFFFFF` | list cards |
| muted | `#8E8E93` | meta 13 |

**Cấm** skin đỏ CCCD · M3 tím indicator.

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact iOS | `ui/prototype/ios/index.html` · board **`ios/index.html`** |
| Artifact Android | `ui/prototype/android/index.html` · board **`android/index.html`** |
| List zones | mobile_list_readonly · PH-00..05 · **không** A–D Kind B |
| Form zones | N/A |
| SSOT | control-hint + real-data §B · filter-bar = picker + search · export **none** · session gate HARD |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |
| States | `?needSession=1` · `?empty=1` · `?fail=1` · `?loading=1` · hash `#needSession` / `#empty` / `#error` / `#loading` |

### Wire (list — mobile_list_readonly)

```
[TopBar]  Back → cuc-tuan · title «Tuần kiểm»
[Picker]  Phiên tuần kiểm · Select
[Search]  placeholder «Tìm mã / hạng mục / loại» · btn «Tìm»  (gated)
[Section] Phát hiện
[List]    cards: code · hangMuc · kind/status chips · KM · Hạn xử lý
[Section] Nhật ký đã duyệt
[Journal] cards: kind · narrative · review · at · km
[Pager]   Trước · Trang {page}/{total} · Sau
[Need]    Chọn phiên tuần kiểm để xem phát hiện.
[Empty]   Không có phát hiện phù hợp. + Thử lại
[Error]   Không tải được dữ liệu tuần kiểm. + Thử lại
```

## 6. Device AC (from PO · AC-CTTK-01..11)

| Factor | P1 |
|--------|-----|
| GPS / camera / map / biometric / push | N/A |
| offline | error + toast + retry · **cấm** hardcode list |
| leave dirty | N/A |
| typography | label/meta **13** · title/field **≥16** |
| session gate | findings/journal/search **chỉ** khi sessionId · **cấm** GET thiếu sessionId |
| twin | same surface · same GET · **cấm** fork |
| detail | nav-only sibling · **không** embed · journal static |

## 7. Confirm

| Gate | Result |
|------|--------|
| design_confirm | **approve** (autoApprove=ON) |
| dual prototype | PASS |
| ux-analy §1–§9 | PASS |
| html-to-native-map | PASS |
| Kind B invent / export | **none** |
| hash skip | yes · `GAP-DES-DEMO-RESCAN-01` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T02:25:00.000Z` |
| contentHash | sha256:cuc-tuan-tuan-kiem-design-20261119 |
| taskId | `task_8e3dd5cf` |
| hashSkip | yes · control-hint-20261119 · `GAP-DES-DEMO-RESCAN-01` |
