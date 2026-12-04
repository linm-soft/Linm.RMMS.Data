# HTML → native map — giam-sat-tai-san (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-supervise-asset-dash` · control-hint · real-data §B · PO  
**Cấm** WebView bọc HTML · clone px CSS · invent hub API · mfeStdUrl · ERP.*

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-supervise-asset-dash` | Hub root GSTS-00 | `NavigationStack` push screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Chrome nav GSTS-01 | `LinmTopBar` | same kit |
| `#guest-gate` / `#guest-login` | Auth empty GSTS-02 | EmptyChrome + `LinmPrimaryButton` | same |
| `#seg` / `#seg-list` / `#seg-map` | Segment GSTS-03 | SegmentedControl kit | same |
| `#total` / `#total-label` / `#total-count` | Total dash GSTS-04 | Text / Wallet-lite | same |
| `#type-list` / `.type-row` | Type rows GSTS-05 | `LinmListRow` / RichCard | same |
| `#empty` | Empty GSTS-06 | EmptyState | same |
| `#error` / `#btn-retry` | Error GSTS-07 | Error + Primary | same |
| `#loading` | Inline loading | Text / Progress tiny | same |
| `#toast` | Nav feedback | `LinmToast` | Snackbar / kit toast |

## B — Field bind (cite real-data §B)

| uiField | HTML id / zone | controlHint | Native bind |
|---------|----------------|-------------|-------------|
| pageTitle | `#page-title` | NavTitle | LOOKUP `Thông tin tài sản` |
| navBack | `#nav-back` | BackButton | → `giam-sat` |
| guestMsg | `#guest-msg` GSTS-02 | Text | local auth |
| guestLogin | `#guest-login` | PrimaryButton | → `/dang-nhap` |
| segList | `#seg-list` GSTS-03 | Segment | local (this) |
| segMap | `#seg-map` | Segment | **nav** `ban-do` |
| totalLabel | `#total-label` GSTS-04 | Text | LOOKUP |
| totalCount | `#total-count` | Text | GET `gis/summary-by-type` → `totalCount` / sum |
| typeRow | `.type-row` GSTS-05 | ListRow/RichCard | `items[]` · `type` · `count` · `assetCode?` |
| typeName | `.type-name` | Text | derived `assetTypeLabel(type)` LABEL-01 |
| typeIcon | `.type-icon` | AssetIcon | `assetCode` / fallback |
| typeCount | `.type-count` | Text | `count` |
| emptyTitle | `#empty-title` GSTS-06 | EmptyState | items empty |
| errMsg | `#err-msg` GSTS-07 | Text | GET fail |
| btnRetry | `#btn-retry` | PrimaryButton | re-GET |

**API in-slug:** `GET gis/summary-by-type` only · **cấm** invent `giam-sat-tai-san` · **cấm** primary `asset/road-assets/summary-by-type` · **cấm** POST.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#nav-back` | → giam-sat | pop | same |
| tap `#guest-login` | → dang-nhap | push | same |
| tap `#seg-map` | → ban-do | push | same |
| tap `.type-row` | → list?type= | push `tai-san-danh-sach?type=` | same |
| tap `#btn-retry` | re-GET | reload | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Deep | `#086A9A` | `#086A9A` | icon chip / accent |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 surface OK | chrome |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=giam-sat-tai-san · generatedAt=2026-11-20T02:05:00.000Z · taskId=task_1308c045
