# HTML → native map — tai-san-ket-cau (hub type-grid)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-tai-san-ket-cau` · control-hint · real-data §B · PO  
**Cấm** WebView bọc HTML · clone px CSS · invent kcht API · hardcode 32/36.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-tai-san-ket-cau` | Hub root | `NavigationStack` push screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Chrome nav | `LinmTopBar` | same kit |
| `#guest-gate` / `#guest-login` | Auth empty | EmptyChrome + `LinmPrimaryButton` | same |
| `#ak-loading` | Inline loading | `Text` / Progress tiny | same |
| `#ak-03` / `#search` | Client search | `LinmSearchField` | same |
| `#ak-04` / `.tiles` | Type grid | LazyVGrid / Lazy | same |
| `.hub-tile` / `#typeTile-*` | Tile AK-06 | `LinmHubTile` + `LinmAssetKchtPict` | same |
| `#ak-05-empty` / `#ak-05-filter` / `#ak-05-error` | Empty/error | EmptyChrome + Button | same |
| `#btn-retry` | Re-GET | Button secondary | same |
| `#toast` | Feedback | `LinmToast` | Snackbar / kit toast |

## B — Field bind (cite real-data §B)

| uiField | HTML id / zone | controlHint | Native bind |
|---------|----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `title` |
| navBack | `#nav-back` | BackButton | → `tai-san` |
| guestGate | `#guest-gate` | EmptyChrome | `hasAccessToken` false |
| guestLogin | `#guest-login` | PrimaryButton | → `/trang-chu` |
| search | `#search` AK-03 | SearchText | local fold name/code · **không** query API |
| loading | `#ak-loading` | Text | first load |
| tile.code | `data-code` / `#typeTile-{code}` | Id | GET `integration/asset-types` · filter empty code |
| tile.name | `.hub-tile .t` | HubTile label | same GET `name` |
| tile.icon | `.ico` / pict | Icon | local code→`LinmAssetKchtPict` |
| empty | `#ak-05-empty` | EmptyChrome | 0 types |
| emptyFilter | `#ak-05-filter` | EmptyChrome | filter 0 |
| error | `#ak-05-error` | Text | GET fail |
| btnRetry | `#btn-retry` | Button | re-GET |
| toastLoadErr | `#toast` | Toast | LOOKUP `loadError` |

**API in-slug:** 1 GET URL-MAP only · **cấm** invent `GET …/asset/kcht` · **cấm** POST/PUT/DELETE loại.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#nav-back` | → tai-san | pop | same |
| tap `#guest-login` | → trang-chu | push / pop | same |
| input `#search` | client fold | filter in-memory | same |
| tap `#typeTile-*` | → list `?type=` | push `tai-san-danh-sach` | same |
| tap `#btn-retry` | re-GET | reload types | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Deep | `#086A9A` | `#086A9A` | pict |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 surface OK | chrome |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=tai-san-ket-cau · generatedAt=2026-11-19T15:30:00.000Z · taskId=task_48689364
