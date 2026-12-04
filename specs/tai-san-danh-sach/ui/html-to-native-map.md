# HTML → native map — tai-san-danh-sach (list+detail RO same-slug)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-tai-san-danh-sach` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS · LinErpListFilterBar · invent PUT.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-tai-san-danh-sach` / `[data-testid=tai-san-danh-sach]` | List+detail root AL-03…AL-13 | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Back list→tai-san · detail→clear id | `LinmTopBar` back | TopAppBar navIcon |
| `#page-title` / `.nav-title` | Title ≥16 / detail.title | `navigationTitle` / topBar | TopAppBar title |
| `#guest-panel` | Guest gate | EmptyChrome + CTA | same |
| `#guest-login` | Đăng nhập → trang-chu | Button | Button |
| `#search-wrap` / AL-03 | Phone search debounce | `LinmSearchField` | search field |
| `#search-input` | SearchText ≥16 | bind debounce 320ms | same |
| `#list` / `.card` AL-04/06 | Asset cards | `LazyVStack` / List | `LazyColumn` |
| `.card-title` / `[data-field=name]` | Tên ≥16 | `Text` primary | `Text` |
| `.chip` type | Chip 13 | Chip | `AssistChip` / Text |
| `.meta` code·route·km | Meta 13 | `Text` secondary | `Text` |
| `#empty-panel` / `#error-panel` AL-05 | Empty / error | EmptyChrome | same |
| `.retry` | Thử lại | Button | Button |
| `#loading` | Đang tải… | ProgressView | CircularProgressIndicator |
| `#pager` | Pagination pageSize 50 | HStack | Row |
| `#detail-panel` AL-11 | Detail RO | Form ReadonlyField | same |
| `[data-field=detail.*]` | RO fields | Text bindings | Text |
| `#pin-map` AL-12 | Pin map CTA | Button | Button |
| `#detail-empty` AL-13 | Detail empty/error | EmptyChrome | same |
| toast | Feedback | `LinmToast` | Snackbar / `LinmToast` |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `title` · detail → `detail.title` |
| search | `#search-input` | SearchText | query → GET `search` · debounce 320ms · **cấm** Kind B chips |
| type / zoneOrgCode | URL only | — | query passthrough · **không** UI chip |
| items[].name | `[data-field=name]` | Text | GET `name` \|\| `code` |
| items[].type | `[data-field=type]` | Chip | GET `type` → `assetTypeLabel` |
| items[].code / route / km | `.meta` / fields | Text | `code` · `routeName` · chainage |
| page / pageSize | `#pager-label` | Pagination | page · pageSize=**50** |
| empty / emptyFilter | `#empty-msg` | EmptyChrome | LOOKUP empty / emptyFilter |
| errorMsg | `#error-msg` | Text | LOOKUP loadError |
| btnRetry | `.retry` | Button | re-GET |
| detail.name…route | `[data-field=detail.*]` | ReadonlyField | GET `/{id}` · **cấm** PUT |
| pinMap | `#pin-map` | Button | nav `/ban-do?focus=` · disable !coords |
| navBack | `#nav-back` | BackButton | list→`tai-san` · detail clear `id` |
| guestLogin | `#guest-login` | PrimaryButton | → `/trang-chu` |

**API:** `GET asset/road-assets` (+ `/{id}`) · **cấm** invent path · write field=—.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| appear guest | Auth gate | Empty + login · no GET | same |
| appear signed-in | Load list | GET page=1 size 50 | same |
| input `#search-input` debounce | Search | GET search page=1 | same |
| tap `.card` | Open detail same-slug | set `?id=` · GET detail | same |
| `#pin-map` | Pin GIS | navigate `ban-do?focus=` | same |
| `#pager-prev` / `#pager-next` | Page | GET page±1 | same |
| `.retry` | Retry | re-GET list/detail | same |
| `#nav-back` list | Back hub | pop `tai-san` | same |
| `#nav-back` detail | Clear id | show list | same |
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

skillId=html-to-native-design · skillVersion=2026.11.18.1 · feature=tai-san-danh-sach · generatedAt=2026-11-19T14:00:00.000Z · taskId=task_61479428 · contentHash=sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44
