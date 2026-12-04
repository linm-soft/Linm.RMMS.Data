# HTML → native map — cuc-ke-hoach-thong-tin (list RO)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-ke-hoach-thong-tin` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS · LinErpListFilterBar.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-ke-hoach-thong-tin` / `[data-testid=cuc-ke-hoach-thong-tin]` | List root PH-01..05 | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Back → cuc-ke-hoach | `LinmTopBar` back | TopAppBar navIcon |
| `#page-title` / `.nav-title` | Title ≥16 | `navigationTitle` / topBar | TopAppBar title |
| `#search-form` / PH-02 | Phone search | form + submit | same |
| `#search-input` | SearchText ≥16 | `LinmSearchField` | `OutlinedTextField` / search |
| `#search-btn` | Tìm | Button | Button |
| `#list` / `.card` PH-03 | WO cards | `LazyVStack` / List | `LazyColumn` |
| `.card-code` / `[data-field=code]` | Mã 13 | `Text` secondary | `Text` |
| `.card-title` / `[data-field=title]` | Tiêu đề ≥16 | `Text` primary | `Text` |
| `.chip` workType/status | Chip 13 | Chip / capsule | `AssistChip` / Text |
| `.meta` route/due/progress | Meta 13 | `Text` secondary | `Text` |
| `#empty-panel` / `#error-panel` PH-04 | Empty / error | EmptyChrome | same |
| `.retry` | Thử lại | Button | Button |
| `#loading` | Đang tải… | ProgressView | CircularProgressIndicator |
| `#pager` PH-05 | Pagination | HStack | Row |
| toast | Feedback | `LinmToast` | Snackbar / `LinmToast` |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `planInfo.title` |
| search | `#search-input` | SearchText | query → GET `search` · **cấm** `workType=` |
| searchBtn | `#search-btn` | Button | submit page=1 |
| items[].code | `[data-field=code]` | Text | GET `code` |
| items[].title | `[data-field=title]` | Text | GET `title` \|\| `code` |
| items[].workType | `[data-field=workType]` | Chip | GET → LOOKUP workType.* |
| items[].status | `[data-field=status]` | Chip | GET → LOOKUP status.* |
| items[].routeName | `[data-field=routeName]` | Text | GET `routeName` |
| items[].dueAt | `[data-field=dueAt]` | DateText | GET `dueAt` ICT |
| items[].progressPercent | `[data-field=progressPercent]` | Text | GET `{n}%` · **no PATCH** |
| pager | `#pager-label` | Pagination | page / total · pageSize=20 |
| empty | `#empty-msg` | EmptyChrome | LOOKUP empty |
| errorMsg | `#error-msg` | Text | LOOKUP loadError |
| btnRetry | `.retry` | Button | re-GET |
| navBack | `#nav-back` | BackButton | pop → `cuc-ke-hoach` |

**API:** `GET maintenance/work-orders` · **cấm** invent path · **cấm** bind GET `{id}` trên list.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| appear guest | Auth gate | navigate login next | same |
| appear signed-in | Load list | GET page=1 | same |
| submit `#search-form` | Search | GET search page=1 | same |
| tap `.card` | Open detail | push `cuc-ke-hoach-thong-tin-detail` | same |
| `#pager-prev` / `#pager-next` | Page | GET page±1 | same |
| `.retry` | Retry | re-GET | same |
| `#nav-back` | Back | pop `cuc-ke-hoach` | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Surface | `#F2F2F7` | `#FFFBFE` / `#F2F2F7` OK | chrome |
| Card | `#FFFFFF` | `#FFFBFE` | chrome OK |
| Search radius | 10 | 28 pill | chrome OK · copy same |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=cuc-ke-hoach-thong-tin · generatedAt=2026-11-19T02:05:00.000Z · taskId=task_60de8938 · contentHash=sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd
