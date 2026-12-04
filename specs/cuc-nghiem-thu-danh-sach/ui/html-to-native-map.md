# HTML → native map — cuc-nghiem-thu-danh-sach (list RO)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-nghiem-thu-danh-sach` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS · LinErpListFilterBar.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-nghiem-thu-danh-sach` / `[data-testid=cuc-nghiem-thu-danh-sach]` | List root PH-01..05 | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Back → cuc-nghiem-thu | `LinmTopBar` back | TopAppBar navIcon |
| `#page-title` / `.nav-title` | Title ≥16 | `navigationTitle` / topBar | TopAppBar title |
| `#search-form` / PH-02 | Phone search | form + submit | same |
| `#search-input` | SearchText ≥16 | `LinmSearchField` | `OutlinedTextField` / search |
| `#search-btn` | Tìm | Button | Button |
| `#list` / `.card` PH-03 | NT cards | `LazyVStack` / List | `LazyColumn` |
| `.card-code` / `[data-field=code]` | Mã 13 | `Text` secondary | `Text` |
| `.card-title` / `[data-field=route]` | Tuyến ≥16 | `Text` primary | `Text` |
| `.chip` status/result | Chip 13 | Chip / capsule | `AssistChip` / Text |
| `.meta` km | Meta 13 | `Text` secondary | `Text` |
| `#empty-panel` / `#error-panel` PH-04 | Empty / error | EmptyChrome | same |
| `.retry` | Thử lại | Button | Button |
| `#loading` | Đang tải… | ProgressView | CircularProgressIndicator |
| `#pager` PH-05 | Pagination | HStack | Row |
| toast | Feedback | `LinmToast` | Snackbar / `LinmToast` |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `accept.title` |
| search | `#search-input` | SearchText | query → GET `search` · **cấm** Kind B status/result |
| searchBtn | `#search-btn` | Button | submit page=1 |
| items[].code | `[data-field=code]` | Text | GET `code` |
| items[].route | `[data-field=route]` | Text | GET `route` \|\| `code` \|\| `—` |
| items[].status | `[data-field=status]` | Chip | GET `status` · ẩn nếu empty |
| items[].resultCode | `[data-field=result]` | Chip | GET `resultCode` · ẩn nếu empty |
| items[].km | `[data-field=km]` | Text | `kmFrom`/`kmTo` + route · chainage helper · ẩn nếu không có |
| pager | `#pager-label` | Pagination | page / total · pageSize=20 |
| empty | `#empty-msg` | EmptyChrome | LOOKUP `accept.empty` |
| errorMsg | `#error-msg` | Text | LOOKUP `loadError` |
| btnRetry | `.retry` | Button | re-GET |
| navBack | `#nav-back` | BackButton | pop → `cuc-nghiem-thu` |

**API:** `GET patrol/nghiem-thu` · **cấm** invent path · **cấm** bind GET `{id}` trên list.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| appear guest | Auth gate | navigate login next | same |
| appear signed-in | Load list | GET page=1 | same |
| submit `#search-form` | Search | GET search page=1 | same |
| tap `.card` | Open detail | push `cuc-nghiem-thu-danh-sach-detail` | same |
| `#pager-prev` / `#pager-next` | Page | GET page±1 | same |
| `.retry` | Retry | re-GET | same |
| `#nav-back` | Back | pop `cuc-nghiem-thu` | same |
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

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=cuc-nghiem-thu-danh-sach · generatedAt=2026-11-19T03:50:00.000Z · taskId=task_ea4e7af0 · contentHash=sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3
