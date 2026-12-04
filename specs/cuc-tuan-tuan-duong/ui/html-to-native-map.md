# HTML → native map — cuc-tuan-tuan-duong (list RO)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-tuan-tuan-duong` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS · LinErpListFilterBar · invent export.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-tuan-tuan-duong` / `[data-testid=cuc-tuan-tuan-duong]` | List root PH-01..05 | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Back → cuc-tuan | `LinmTopBar` back | TopAppBar navIcon |
| `#page-title` / `.nav-title` | Title ≥16 | `navigationTitle` / topBar | TopAppBar title |
| `#search-form` / PH-02 | Phone search | form + submit | same |
| `#search-input` | SearchField ≥16 | `LinmSearchField` | `OutlinedTextField` / search |
| `#search-btn` | Tìm | Button | Button |
| `#list` / `.card` PH-03 | Session cards | `LazyVStack` / List | `LazyColumn` |
| `[data-field=code]` | Mã 13 | `Text` secondary | `Text` |
| `[data-field=route]` | Tuyến ≥16 | `Text` primary | `Text` |
| `[data-field=status]` / `.chip` | Status Chip 13 | Chip | AssistChip / Text |
| `[data-field=date]` | Ngày tuần 13 | `Text` secondary | `Text` |
| `[data-field=user]` | Người tuần 13 | `Text` secondary | `Text` |
| `[data-field=km]` | KM 13 | `Text` secondary | `Text` |
| `#empty-panel` / `#error-panel` PH-04 | Empty / error | EmptyChrome | same |
| `.retry` | Thử lại | Button | Button |
| `#loading` | Đang tải… | ProgressView | CircularProgressIndicator |
| `#pager` PH-05 | Pagination | HStack | Row |
| toast | Feedback | `LinmToast` | Snackbar / `LinmToast` |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | NavTitle | fixed «Tuần đường» |
| searchInput | `#search-input` | SearchField | query → GET `search` · **cấm** Kind B |
| searchBtn | `#search-btn` | TextButton | submit page=1 |
| listHost | `#list` | List | GET `patrol/sessions` |
| rowCode | `[data-field=code]` | Text | GET `code` |
| rowRoute | `[data-field=route]` | Text | GET `routeName`/`route` |
| rowStatus | `[data-field=status]` | Chip | GET `status` |
| rowDate | `[data-field=date]` | Text | GET `plannedDate`/`startedAt` |
| rowUser | `[data-field=user]` | Text | GET displayName/userName/assignee |
| rowKm | `[data-field=km]` | Text | GET `fromKm`/`toKm` |
| pager | `#pager-label` | Text / IconButton | page / totalPages · pageSize=20 |
| emptyState | `#empty-msg` | EmptyState | LOOKUP empty |
| errorState | `#error-msg` | EmptyState | LOOKUP loadError |
| retryBtn | `.retry` | SecondaryButton | re-GET |
| navBack | `#nav-back` | BackButton | pop → `cuc-tuan` / twin hub |
| row tap | `.card` | ListRow | push `cuc-tuan-tuan-duong-detail` |

**API:** `GET patrol/sessions?patrolType=Tuần đường` · prefix `mobile-bff/api/v1` · **cấm** invent path · **cấm** write trên list · **cấm** bind GET `{id}` body trên list (chỉ nav).

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| appear guest | Auth gate | navigate login next | same |
| appear signed-in | Load list | GET page=1 | same |
| submit `#search-form` | Search | GET search page=1 | same |
| tap `.card` | Open detail | push `cuc-tuan-tuan-duong-detail` | same |
| `#pager-prev` / `#pager-next` | Page | GET page±1 | same |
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
| Chip | `#E8F4FB` / `#086A9A` | same | status |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.18.1 · feature=cuc-tuan-tuan-duong · generatedAt=2026-11-19T00:00:00.000Z · taskId=task_e5d7a856 · contentHash=sha256:cuc-tuan-tuan-duong-html-map-20261119
