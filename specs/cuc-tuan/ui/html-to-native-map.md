# HTML → native map — cuc-tuan (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-tuan` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-tuan` / `[data-zone=LAY-PAT]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `[data-zone-hub=PH-HUB]` / `#ph-hub` | ShotList hub | VStack HubTiles | Column |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `.nav-back` / `#nav-back` | Back → cuc-dbvn | back button | `IconButton` ArrowBack |
| `#page-title` | Title ≥16 | title | same |
| `.hub-tile` / `#tile-road` / `#tile-inspect` | Hub tiles | `LinmHubTile` | same |
| `.tile-media` | Decorative media | `Image` · **≠** MapKit | `Image` · **≠** OSM |
| `.tile-sub` | Caption 13 | `Text` secondary | `Text` |
| `.chev` | Chevron | `chevron.right` | `ChevronRight` |
| toast | Feedback | `LinmToast` | `LinmToast` / Snackbar |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `patrolTitle` static |
| navBack | `#nav-back` | BackButton | pop → `cuc-dbvn` / twin `/hoat-dong` |
| tileRoad | `#tile-road` | HubTile / NavLink | nav `cuc-tuan-tuan-duong` · LOOKUP `patrolRoad` |
| tileRoadSub | `#tile-road-sub` | Text | LOOKUP `patrolRoadSub` |
| tileRoadMedia | `#tile-road .tile-media` | Image | asset `bg-patrol-a` · decorative |
| tileInspect | `#tile-inspect` | HubTile / NavLink | nav `cuc-tuan-tuan-kiem` · LOOKUP `patrolInspect` |
| tileInspectSub | `#tile-inspect-sub` | Text | LOOKUP `patrolInspectSub` |
| tileInspectMedia | `#tile-inspect .tile-media` | Image | asset `bg-patrol-b` · decorative |

**API:** none trên slug · **cấm** invent `GET …/cuc/tuan` · **cấm** invent tile 3+.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#tile-road` | Road list | push `cuc-tuan-tuan-duong` | same |
| tap `#tile-inspect` | Inspect list | push `cuc-tuan-tuan-kiem` | same |
| tap `#nav-back` | Parent | pop `cuc-dbvn` | same |
| guest open | Auth | login `next=/cuc/tuan…` | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Sky deep | `#0B4F8A` | `#0B4F8A` | same |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 `#FFFBFE` OK | chrome |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=cuc-tuan · generatedAt=2026-11-19T03:25:00.000Z · taskId=task_9b671d64 · contentHash=sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa
