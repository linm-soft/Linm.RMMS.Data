# HTML → native map — cuc-thong-tin (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-thong-tin` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-thong-tin` / `[data-zone=LAY-M2]` | Info hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` / `#nav-back` | Back → cuc | `LinmTopBar` back | TopAppBar navIcon |
| `#page-title` / `.nav-title` | Title ≥16 | `navigationTitle` / topBar | TopAppBar title |
| `#band-photo` / `.band` | Decorative road band | `Image` · **≠** MapKit GIS | `Image` · **≠** OSM |
| `.rows` / `.hub-row` | Hub rows | `LinmListRow` / List | `LazyColumn` + card row |
| `.row-ico` | Row pictogram | SF / asset RoadMark… | Material / vector |
| `.row-title` | Label ≥16 | `Text` primary | `Text` |
| `.row-sub` | Caption 13 | `Text` secondary | `Text` |
| `.chev` | Chevron | `chevron.right` | `ChevronRight` |
| toast | Feedback | `LinmToast` | `LinmToast` / Snackbar |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `infoTitle` static |
| bandPhoto | `#band-photo` | Image | asset `bg-info-road.jpg` · decorative |
| rowNet | `#row-net` | HubRow | nav `cuc-mang-luoi` · LOOKUP `net` |
| rowNetSub | `#row-net-sub` | Text | LOOKUP `netSub` |
| rowWorks | `#row-works` | HubRow | nav `cuc-tai-san` · LOOKUP `works` |
| rowWorksSub | `#row-works-sub` | Text | LOOKUP `worksSub` |
| rowMap | `#row-map` | HubRow | nav `cuc-ban-do-so` · LOOKUP `map` · `data-field=map` |
| rowMapSub | `#row-map-sub` | Text | LOOKUP `mapSub` |
| navBack | `#nav-back` | BackButton | pop → `cuc` |

**API:** none trên slug · **cấm** invent `GET …/cuc/thong-tin`.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| appear guest | Auth gate | navigate login next | same |
| tap `#row-net` | Net hub | push `cuc-mang-luoi` | same |
| tap `#row-works` | Works hub | push `cuc-tai-san` | same |
| tap `#row-map` | Map hub | push `cuc-ban-do-so` | same |
| tap `#nav-back` | Back | pop `cuc` | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Surface | `#F2F2F7` | `#FFFBFE` / `#F2F2F7` OK | chrome |
| Card | `#FFFFFF` | `#FFFFFF` | same |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=cuc-thong-tin · generatedAt=2026-11-19T00:00:00.000Z · taskId=task_565ef830 · contentHash=sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba
