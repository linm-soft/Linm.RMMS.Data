# HTML → native map — tai-san (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-tai-san` · control-hint · real-data §B · PO  
**Cấm** WebView bọc HTML · clone px CSS · invent hub API.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-tai-san` | Hub root | `NavigationStack` push screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` / `#btn-reload` | Chrome nav | `LinmTopBar` | same kit |
| `#guest-gate` / `#guest-login` | Auth empty | EmptyChrome + `LinmPrimaryButton` | same |
| `#ah-loading` | Inline loading | `Text` / Progress tiny | same |
| `#wallet` `[data-zone=AH-02..04]` | Wallet Live | `LinmWalletCard` | same |
| `.section` / `#sec-*` | Section labels | `LinmSectionLabel` | same |
| `.hub-tile` / `#tile-*` | 5 hub tiles | `LinmHubTile` | same |
| `#row-gis` `[data-zone=AH-06]` | GIS row | `LinmListRow` | same |
| `#ah-07` / `#pending-*` | Draft pending | Section + Row + Primary | same |
| `#toast` | Feedback | `LinmToast` | Snackbar / kit toast |

## B — Field bind (cite real-data §B)

| uiField | HTML id / zone | controlHint | Native bind |
|---------|----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `title` |
| navBack | `#nav-back` | BackButton | → `trang-chu` |
| btnReload | `#btn-reload` | IconButton | re-GET 3 |
| guestGate | `#guest-gate` | EmptyChrome | `hasAccessToken` false |
| guestLogin | `#guest-login` | PrimaryButton | → `/trang-chu` |
| walletEyebrow | `#wallet-eyebrow` AH-02 | Text | LOOKUP |
| walletTitle | `#wallet-title` AH-03 | Text | GET `integration/road-routes/search` first row / `—` |
| walletSub | `#wallet-sub` AH-04 | Text | GET `integration/asset-types` `totalCount` fmt |
| tileKcht | `#tile-kcht` | HubTile | toast · path `tai-san-ket-cau` |
| tileList | `#tile-list` | HubTile | toast · `tai-san-danh-sach` |
| tileCollect | `#tile-collect` | HubTile | toast · `tai-san-thu-thap` |
| tileAi | `#tile-ai` | HubTile | toast · `tai-san-ai` |
| tileAdjust | `#tile-adjust` | HubTile | toast · `tai-san-dieu-chinh` |
| rowGis | `#row-gis` AH-06 | ListRow | **nav** `ban-do` |
| pendingItem | `#pending-item` AH-07 | ListRow | GET candidates Draft · toast HITL |
| pendingCta | `#pending-cta` | PrimaryButton | toast · `tai-san-ai` |

**API in-slug:** 3 GET URL-MAP only · **cấm** invent `GET …/asset-hub` · **cấm** bind road-assets list trên hub.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#nav-back` / `#guest-login` | → trang-chu | pop / push | same |
| tap `#btn-reload` | re-GET 3 | reload wallet+cand | same |
| tap `#tile-*` / `#pending-*` | sibling pending | `LinmToast` VN | same |
| tap `#row-gis` | GIS | push `ban-do` | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Deep | `#086A9A` | `#086A9A` | wallet |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 surface OK | chrome |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=tai-san · generatedAt=2026-11-19T13:20:00.000Z · taskId=task_dbab16ca
