# HTML → native map — cuc-nghiem-thu (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-nghiem-thu` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-nghiem-thu` / `[data-zone=LAY-NT]` / `[data-zone-hub=PH-HUB]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `#nav-back` | Back → cuc-dbvn | back button | `IconButton` ArrowBack |
| `#page-title` | Title ≥16 | title | same |
| `#tile-grid` / `.hub-tile` | 2 HubTile RowList | `LinmHubTile` / LazyVStack | same |
| `#tile-accept` | Live accept | HubTile NavLink | same |
| `#tile-pay` `[data-placeholder=1]` | Placeholder pay | HubTile no nav | same |
| `#tile-pay-pending` | Pending caption | `Text` secondary | `Text` |
| `#toast` | Feedback | `LinmToast` | Snackbar |
| `#guest-banner` | Guest hint (proto) | navigate login | same |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `acceptTitle` static |
| tileAccept | `#tile-accept` `[data-field=accept]` | HubTile / NavLink | LOOKUP `acceptList` + `acceptListSub` → `cuc-nghiem-thu-danh-sach` |
| tileAcceptSub | `#tile-accept-sub` | Text | LOOKUP `acceptListSub` |
| tilePay | `#tile-pay` `[data-field=pay]` `[data-placeholder=1]` | HubTile placeholder | LOOKUP `acceptPay` + `acceptPaySub` · **no** `to` |
| tilePaySub | `#tile-pay-sub` | Text | LOOKUP `acceptPaySub` |
| tilePayPending | `#tile-pay-pending` | Text | LOOKUP `placeholder` |
| navBack | `#nav-back` | BackButton | pop → `cuc-dbvn` / twin `/hoat-dong` |
| focus | `?focus=acceptPay\|pay` | Scroll | scrollIntoView `#tile-pay` |

**API:** none trên slug · **cấm** invent `GET …/cuc/nghiem-thu` · **cấm** invent pay route · **cấm** bind `patrol/nghiem-thu` trên hub.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#tile-accept` | Live nav | push `cuc-nghiem-thu-danh-sach` | same |
| tap `#tile-pay` | Placeholder | toast pending · **không** push | same |
| tap `#nav-back` | Parent | pop `cuc-dbvn` | same |
| guest open | Auth | login `next=/cuc/nghiem-thu…` | same |
| `?focus=acceptPay\|pay` | Scroll | scrollIntoView pay | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Sky deep | `#0B4F8A` | `#0B4F8A` | same |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 `#FFFBFE` OK | chrome |
| Tile radius | 14–16 | 12–16 M3 | parity copy |
| Pending | `#9A6700` / `#FFF4E5` | same | pay only |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.18.1 · feature=cuc-nghiem-thu · generatedAt=2026-11-19T05:20:00.000Z · taskId=task_57698ec6 · contentHash=sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e
