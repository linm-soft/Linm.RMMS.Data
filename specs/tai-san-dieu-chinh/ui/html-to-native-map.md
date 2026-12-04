# HTML → native map — tai-san-dieu-chinh (list + soft DELETE modal)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-tai-san-dieu-chinh` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS · LinErpListFilterBar · invent PUT · hard delete.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-tai-san-dieu-chinh` / `[data-testid=tai-san-dieu-chinh]` | List+modal root AA-03…AA-08 | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Back → tai-san | `LinmTopBar` back | TopAppBar navIcon |
| `#page-title` / `.nav-title` | Title ≥16 | `navigationTitle` / topBar | TopAppBar title |
| `#guest-panel` | Guest gate | EmptyChrome + CTA | same |
| `#guest-login` | Đăng nhập → trang-chu | Button | Button |
| `#search-wrap` / AA-03 | Phone search debounce | `LinmSearchField` | search field |
| `#search-input` | SearchText ≥16 | bind debounce 320ms | same |
| `#list` / `.card` AA-04 | Asset cards | `LazyVStack` / List | `LazyColumn` |
| `.card-title` / `[data-field=code]` | Mã ≥16 | `Text` primary | `Text` |
| `.meta` type · route | Meta 13 | `Text` secondary | `Text` |
| `.btn-edit` AA-07 | Sửa → peer | Button | TextButton |
| `.btn-remove` AA-06 | Bớt → modal | Button | TextButton |
| `#empty-panel` / `#error-panel` AA-05 | Empty / error | EmptyChrome | same |
| `.retry` | Thử lại | Button | Button |
| `#loading` | Đang tải… | ProgressView | CircularProgressIndicator |
| `#pager` | Pagination pageSize 50 | HStack | Row |
| `#confirm-modal` AA-08 | Soft-delete confirm | Dialog | AlertDialog |
| `#md-title` / `#md-body` | Confirm copy | Text | Text |
| `#md-cancel` / `#md-confirm` | Hủy / Bớt | Buttons | Buttons |
| `#toast` | Feedback | `LinmToast` | Snackbar / `LinmToast` |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `title` |
| search | `#search-input` | SearchText | query → GET `search` · debounce 320ms · **cấm** Kind B |
| items[].code | `[data-field=code]` | Text | GET `code` |
| items[].type | `[data-field=type]` | Text | GET `type` |
| items[].route | `[data-field=route]` | Text | GET `routeName` \|\| `route` |
| items[].id | `.card[data-id]` | — | DELETE path / Sửa nav |
| page / pageSize | `#pager-label` | Pagination | page · pageSize=**50** |
| empty / emptyFilter | `#empty-msg` | EmptyChrome | LOOKUP empty / emptyFilter |
| errorMsg | `#error-msg` | Text | LOOKUP loadError |
| btnRetry | `.retry` | Button | re-GET |
| btnEdit | `.btn-edit` | Button | nav `/tai-san/danh-sach?id=` · **cấm** PUT |
| btnRemove | `.btn-remove` | Button | open AA-08 · cache id+code |
| mdTitle / mdBody | `#md-title` / `#md-body` | Modal | LOOKUP confirm.* · `{code}` |
| mdCancel / mdConfirm | `#md-cancel` / `#md-confirm` | Button | close / DELETE `{id}` soft |
| toastOk / toastFail | `#toast` | Toast | after DELETE 200 / fail |
| navBack | `#nav-back` | BackButton | → `tai-san` |
| guestLogin | `#guest-login` | PrimaryButton | → `/trang-chu` |

**API:** `GET asset/road-assets` · `DELETE asset/road-assets/{id}` · write field=DELETE path id only · **cấm** invent path.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| appear guest | Auth gate | Empty + login · no GET | same |
| appear signed-in | Load list | GET page=1 size 50 | same |
| input `#search-input` debounce | Search | GET search page=1 | same |
| tap `.btn-edit` | Sửa peer | navigate `tai-san-danh-sach?id=` | same |
| tap `.btn-remove` | Open confirm | present AA-08 | same |
| `#md-cancel` | Close modal | dismiss · giữ list | same |
| `#md-confirm` | Soft DELETE | DELETE · toast · refresh | same |
| `#pager-prev` / `#pager-next` | Page | GET page±1 | same |
| `.retry` | Retry | re-GET list | same |
| `#nav-back` | Back hub | pop `tai-san` | same |
| `window.alert` / system confirm | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Danger | `#F03C30` | `#F03C30` | Bớt / mdConfirm |
| Surface | `#F2F2F7` | `#FFFBFE` / `#F2F2F7` OK | chrome |
| Card | `#FFFFFF` | `#FFFBFE` | chrome OK |
| Search radius | 10 | 28 pill | chrome OK · copy same |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.18.1 · feature=tai-san-dieu-chinh · generatedAt=2026-11-19T16:05:00.000Z · taskId=task_dfe05c96 · contentHash=sha256:tsdc-ch-20261119a
