# HTML → native map — cuc (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc` / `[data-zone=LAY-M1]` | Hub root | `NavigationStack` root / screen | `Scaffold` / Nav host |
| `.sky` / `.phone` | Sky surface | `ZStack` + gradient | `Box` + `Brush` |
| `.logo-ring` | Logo brand | `Image("logo")` | `Image` / painter |
| `.brand-org` | Org title ≥16 | `LinmSectionTitle` | same kit |
| `.brand-org-en` | Org EN 13 | `Text` `.caption` | `Text` style caption |
| `.flag-line` | Decorative bar | `Rectangle` / `Divider` | same |
| `.home-map` | Decorative map stage | `Image` · **≠** MapKit GIS | `Image` · **≠** OSM |
| `.brand-mark` | AI-RMMS hero | `LinmBrandMark` / `Text` large | same |
| `.doors` / `.door` | Hub doors | `LinmHubTile` / custom row | same |
| `.door-ico` | Door pictogram | SF / asset | Material / vector |
| `.door-lock` | Auth cue work | `Image(systemName: lock.fill)` | `Icon Lock` |
| `.door-sub` | workSub 13 | `Text` secondary | `Text` |
| `.chev` | Chevron | `chevron.right` | `ChevronRight` |
| `.tabbar` | Shell tabs | `ShellTabBar` shared_kit | same |
| toast | Feedback | `LinmToast` | `LinmToast` / Snackbar |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| brandOrg | `#brand-org` / `.brand-org` | Text | LOOKUP `org` static |
| brandOrgEn | `#brand-org-en` | Text | LOOKUP `orgEn` |
| brandMark | `#brand-mark` | Text / Display | LOOKUP `mark` |
| logoRing | `#logo-ring` | Image | asset logo |
| homeMap | `#home-map` | Image | asset map-bg · decorative |
| doorInfo | `#door-info` | HubDoor | nav `cuc-thong-tin` · auth |
| doorWork | `#door-work` | HubDoor | nav `cuc-dbvn` · auth · Lock |
| doorWorkSub | `#door-work-sub` | Text | LOOKUP `workSub` |
| doorHot | `#door-hot` | HubDoor | nav `cuc-duong-day-nong` |

**API:** none trên slug · **cấm** invent `GET …/cuc/home`.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#door-info` | Info hub | push / login next | same |
| tap `#door-work` | Work hub | push / login next | same |
| tap `#door-hot` | Hotline | push public | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Sky deep | `#0B4F8A` | `#0B4F8A` | same |
| Surface underlay | `#E8F4FB` | `#E8F4FB` / M3 `#FFFBFE` OK | chrome |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=cuc · generatedAt=2026-11-18T14:57:34.000Z · taskId=task_39fa3e60
