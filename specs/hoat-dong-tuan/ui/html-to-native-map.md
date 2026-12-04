# HTML → native map — hoat-dong-tuan (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-hoat-dong-tuan` · control-hint · real-data §B  
**Twin cite:** `cuc-tuan` (share page · không overwrite)  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-hoat-dong-tuan` / `[data-zone=LAY-PAT]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `[data-zone-hub=PH-HUB]` / `#ph-hub` | ShotList hub | VStack HubTiles | Column |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `.nav-back` / `#nav-back` | Back → hoat-dong | back button | `IconButton` ArrowBack |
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
| navBack | `#nav-back` | BackButton | pop → `hoat-dong` |
| tileRoad | `#tile-road` | HubTile / NavLink | nav `hoat-dong-tuan-tuan-duong` · LOOKUP `patrolRoad` |
| tileRoadSub | `#tile-road-sub` | Text | LOOKUP `patrolRoadSub` |
| tileRoadMedia | `#tile-road .tile-media` | Image | asset `bg-patrol-a` · decorative |
| tileInspect | `#tile-inspect` | HubTile / NavLink | nav `hoat-dong-tuan-tuan-kiem` · LOOKUP `patrolInspect` |
| tileInspectSub | `#tile-inspect-sub` | Text | LOOKUP `patrolInspectSub` |
| tileInspectMedia | `#tile-inspect .tile-media` | Image | asset `bg-patrol-b` · decorative |

**API:** none trên slug · **cấm** invent `GET …/hoat-dong/tuan` · **cấm** invent tile 3+ · **cấm** bind GET patrol/* trên hub.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#tile-road` | Road list | push `hoat-dong-tuan-tuan-duong` | same |
| tap `#tile-inspect` | Inspect list | push `hoat-dong-tuan-tuan-kiem` | same |
| tap `#nav-back` | Parent | pop `hoat-dong` | same |
| guest open | Auth | login `next=/hoat-dong/tuan` | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Sky deep | `#0B4F8A` | `#0B4F8A` | same |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 `#FFFBFE` OK | chrome |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=hoat-dong-tuan · generatedAt=2026-11-20T10:20:00.000Z · taskId=task_d31c1140 · contentHash=sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
