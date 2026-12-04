# HTML → native map — cuc-tai-san-tra-cuu (list RO)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-tai-san-tra-cuu` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS · LinErpListFilterBar.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-tai-san-tra-cuu` / `[data-testid=cuc-tai-san-tra-cuu]` | List root PH-01..05 | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Back → cuc-tai-san | `LinmTopBar` back | TopAppBar navIcon |
| `#page-title` / `.nav-title` | Title ≥16 | `navigationTitle` / topBar | TopAppBar title |
| `#search-form` / PH-02 | Phone search | form + submit | same |
| `#search-input` | SearchText ≥16 | `LinmSearchField` | `OutlinedTextField` / search |
| `#search-btn` | Tìm | Button | Button |
| `#list` / `.card` PH-03 | Asset cards | `LazyVStack` / List | `LazyColumn` |
| `.card-code` / `[data-field=code]` | Mã 13 | `Text` secondary | `Text` |
| `.card-title` / `[data-field=name]` | Tên ≥16 | `Text` primary | `Text` |
| `.chip` type | Chip 13 | Chip / capsule | `AssistChip` / Text |
| `.meta` route | Meta 13 | `Text` secondary | `Text` |
| `#empty-panel` / `#error-panel` PH-04 | Empty / error | EmptyChrome | same |
| `.retry` | Thử lại | Button | Button |
| `#loading` | Đang tải… | ProgressView | CircularProgressIndicator |
| `#pager` PH-05 | Pagination | HStack | Row |
| toast | Feedback | `LinmToast` | Snackbar / `LinmToast` |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `assetSearch.title` |
| search | `#search-input` | SearchText | query → GET `search` · **cấm** Kind B type/zone |
| searchBtn | `#search-btn` | Button | submit page=1 |
| items[].code | `[data-field=code]` | Text | GET `code` |
| items[].name | `[data-field=name]` | Text | GET `name` \|\| `code` |
| items[].type | `[data-field=type]` | Chip | GET `type` → `assetTypeLabel` |
| items[].route | `[data-field=route]` | Text | GET `routeName`/`route` → `shownRouteName` |
| pager | `#pager-label` | Pagination | page / total · pageSize=20 |
| empty | `#empty-msg` | EmptyChrome | LOOKUP empty |
| errorMsg | `#error-msg` | Text | LOOKUP loadError |
| btnRetry | `.retry` | Button | re-GET |
| navBack | `#nav-back` | BackButton | pop → `cuc-tai-san` |

**API:** `GET asset/road-assets` · **cấm** invent path · **cấm** bind GET `{id}` trên list.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| appear guest | Auth gate | navigate login next | same |
| appear signed-in | Load list | GET page=1 | same |
| submit `#search-form` | Search | GET search page=1 | same |
| tap `.card` | Open detail | push `cuc-tai-san-tra-cuu-detail` | same |
| `#pager-prev` / `#pager-next` | Page | GET page±1 | same |
| `.retry` | Retry | re-GET | same |
| `#nav-back` | Back | pop `cuc-tai-san` | same |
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

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=cuc-tai-san-tra-cuu · generatedAt=2026-11-19T04:45:00.000Z · taskId=task_48f9f8f4 · contentHash=sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
