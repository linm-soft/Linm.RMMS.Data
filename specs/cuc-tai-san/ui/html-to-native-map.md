# HTML → native map — cuc-tai-san (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-tai-san` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-tai-san` / `[data-zone=LAY-ASSET]` / `[data-zone-hub=PH-HUB]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `#nav-back` | Back → cuc-dbvn | back button | `IconButton` ArrowBack |
| `#page-title` | Title ≥16 | title | same |
| `#tile-grid` / `.hub-tile` | 6 HubTile | `LinmHubTile` / LazyVGrid | same |
| `.tile-ico` | ActivityIcon | SF / asset | Material / vector |
| `.tile-pending` | Placeholder caption | `Text` secondary | `Text` |
| `#btn-search` | Search CTA | HubCTA / Button | FilledButton |
| `#toast` | Feedback | `LinmToast` | Snackbar |
| `#guest-banner` | Guest hint (proto) | navigate login | same |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `assetTitle` static |
| tileRoad | `#tile-road` `[data-field=road]` | HubTile | LOOKUP `assetRoad` · **no** `to` |
| tileBridge | `#tile-bridge` `[data-field=bridge]` | HubTile | LOOKUP `assetBridge` · no nav |
| tileTunnel | `#tile-tunnel` `[data-field=tunnel]` | HubTile | LOOKUP `assetTunnel` · no nav |
| tileCulvert | `#tile-culvert` `[data-field=culvert]` | HubTile | LOOKUP `assetCulvert` · no nav |
| tileAtgt | `#tile-atgt` `[data-field=atgt]` | HubTile | LOOKUP `assetAtgt` + `assetAtgtSub` · no nav |
| tileOther | `#tile-other` `[data-field=other]` | HubTile | LOOKUP `assetOther` + `assetOtherSub` · no nav |
| tilePending | `.tile-pending` | Text | LOOKUP `placeholder` |
| btnSearch | `#btn-search` `[data-field=assetSearch]` | NavLink | LOOKUP `assetSearch` → `cuc-tai-san-tra-cuu` |
| navBack | `#nav-back` | BackButton | pop → `cuc-dbvn` / twin `/hoat-dong` |
| focus | `?focus=` / hash | Scroll | scrollIntoView tile key |

**API:** none trên slug · **cấm** invent `GET …/cuc/tai-san` · **cấm** invent tile product routes · **cấm** bind road-assets trên hub.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `.hub-tile` | Placeholder | toast pending · **không** push | same |
| tap `#btn-search` | Tra cứu | push `cuc-tai-san-tra-cuu` | same |
| tap `#nav-back` | Parent | pop `cuc-dbvn` | same |
| guest open | Auth | login `next=/cuc/tai-san…` | same |
| `?focus=road`… | Scroll | scrollIntoView | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Sky deep | `#0B4F8A` | `#0B4F8A` | same |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 `#FFFBFE` OK | chrome |
| Tile radius | 14–16 | 12–16 M3 | parity copy |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=cuc-tai-san · generatedAt=2026-11-19T01:40:00.000Z · taskId=task_dd86f308 · contentHash=sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522
