# HTML → native map — cuc-tuan-tuan-kiem (list RO)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-tuan-tuan-kiem` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS · LinErpListFilterBar · invent export · findings-without-session.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-tuan-tuan-kiem` / `[data-testid=cuc-tuan-tuan-kiem]` | List root PH-00..05 | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Back → cuc-tuan | `LinmTopBar` back | TopAppBar navIcon |
| `#page-title` / `.nav-title` | Title ≥16 | `navigationTitle` / topBar | TopAppBar title |
| `#session-picker` / PH-01 | Session Select | Picker / Menu | ExposedDropdownMenu |
| `#search-form` / PH-02 | Phone search (gated) | form + submit | same |
| `#search-input` | SearchField ≥16 | `LinmSearchField` | `OutlinedTextField` / search |
| `#search-btn` | Tìm | Button | Button |
| `#findings-title` | Section Phát hiện | Text headline | Text |
| `#list` / `.card` PH-02 | Finding cards | `LazyVStack` / List | `LazyColumn` |
| `[data-field=code]` | Mã 13 | `Text` secondary | `Text` |
| `[data-field=hangMuc]` | Hạng mục ≥16 | `Text` primary | `Text` |
| `[data-field=kind]` / `[data-field=status]` / `.chip` | Loại / Status Chip 13 | Chip | AssistChip / Text |
| `[data-field=km]` | KM 13 | `Text` secondary | `Text` |
| `[data-field=due]` | Hạn xử lý 13 | `Text` secondary | `Text` |
| `#journal-title` / `#journal` / `.j-card` PH-03 | Journal RO | `LazyVStack` | `LazyColumn` |
| `[data-field=j-kind]` … `[data-field=j-km]` | Journal fields | Text / Chip | same |
| `#need-session-panel` / `#empty-panel` / `#error-panel` PH-04 | States | EmptyChrome | same |
| `.retry` | Thử lại | Button | Button |
| `#loading` | Đang tải… | ProgressView | CircularProgressIndicator |
| `#pager` PH-05 | Pagination | HStack | Row |
| toast | Feedback | `LinmToast` | Snackbar / `LinmToast` |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | NavTitle | fixed «Tuần kiểm» |
| sessionPicker | `#session-picker` | Select | GET `patrol/sessions?patrolType=Tuần kiểm` → `sessionId` |
| searchInput | `#search-input` | SearchField | client haystack · **cấm** Kind B · gated |
| searchBtn | `#search-btn` | TextButton | submit page=1 |
| listHost | `#list` | List | GET `patrol/findings?sessionId=` |
| rowCode | `[data-field=code]` | Text | GET `code` |
| rowHangMuc | `[data-field=hangMuc]` | Text | GET `hangMuc` |
| rowKind | `[data-field=kind]` | Chip | GET `findingKind` |
| rowStatus | `[data-field=status]` | Chip | GET `status` |
| rowKm | `[data-field=km]` | Text | GET kmFrom/kmTo |
| rowDue | `[data-field=due]` | Text | GET `dueAt` |
| journalHost | `#journal` | List | GET `…/reviewed-journal-lines` |
| journal* | `[data-field=j-*]` | Text/Chip | journal DTO |
| pager | `#pager-label` | Text / IconButton | page / totalPages · pageSize=20 |
| needSession | `#need-session-msg` | EmptyState | chưa chọn session |
| emptyState | `#empty-msg` | EmptyState | LOOKUP empty |
| errorState | `#error-msg` | EmptyState | LOOKUP loadError |
| retryBtn | `.retry` | SecondaryButton | re-GET |
| navBack | `#nav-back` | BackButton | pop → `cuc-tuan` / twin hub |
| finding tap | `.card` | ListRow | push `cuc-tuan-tuan-kiem-detail` |

**API:** `GET patrol/sessions?patrolType=Tuần kiểm` · `GET patrol/findings?sessionId=` · `GET …/reviewed-journal-lines` · prefix `mobile-bff/api/v1` · **cấm** invent path · **cấm** write · **cấm** findings-without-session · **cấm** bind GET `{id}` body trên list (chỉ nav).

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| appear guest | Auth gate | navigate login next | same |
| appear signed-in | Load sessions | GET sessions | same |
| change `#session-picker` | Set session | GET findings + journal · page=1 | same |
| submit `#search-form` | Search | client filter page=1 | same |
| tap `.card` | Open detail | push `cuc-tuan-tuan-kiem-detail` | same |
| tap `.j-card` | — | no-op P1 | no-op P1 |
| `#pager-prev` / `#pager-next` | Page | GET findings page±1 | same |
| `.retry` | Retry | re-GET | same |
| `#nav-back` | Back | pop `cuc-tuan` | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Surface | `#F2F2F7` | `#FFFBFE` / `#F2F2F7` OK | chrome |
| Card | `#FFFFFF` | `#FFFBFE` | chrome OK |
| Search radius | 10 | 28 pill | chrome OK · copy same |
| Picker | system Select | M3 dropdown | chrome OK |
| Chip | `#E8F4FB` / `#086A9A` | same | kind/status/review |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.18.1 · feature=cuc-tuan-tuan-kiem · generatedAt=2026-11-19T02:25:00.000Z · taskId=task_8e3dd5cf · contentHash=sha256:cuc-tuan-tuan-kiem-html-map-20261119
