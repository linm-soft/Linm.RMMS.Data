# HTML → native map — hoat-dong (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-hoat-dong` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-hoat-dong` / `[data-zone=LAY-HUB]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `.nav-back` / `#nav-back` | Back → trang-chu | back button | `IconButton` ArrowBack |
| `#page-title-l1` / `#page-title-l2` | Titles ≥16 | title stack | same |
| `#hero-photo` / `.hero` | Decorative hero | `Image` · **≠** MapKit | `Image` · **≠** OSM |
| `.rows` / `.hub-row` | Hub rows | `LinmListRow` / list | same |
| `.row-ico` | ActivityIcon | SF / asset | Material / vector |
| `.row-sub` | Caption 13 | `Text` secondary | `Text` |
| `.chev` | Chevron | `chevron.right` | `ChevronRight` |
| toast | Feedback | `LinmToast` | `LinmToast` / Snackbar |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitleL1 | `#page-title-l1` | Text | LOOKUP `rootLine1` static |
| pageTitleL2 | `#page-title-l2` | Text | LOOKUP `rootLine2` |
| heroPhoto | `#hero-photo` | ImageHero | asset `bg-home-hq.jpg` · decorative |
| rowPlan | `#row-plan` | HubRow | nav `hoat-dong-ke-hoach` |
| rowPlanSub | `#row-plan-sub` | Text | LOOKUP `rootPlanSub` |
| rowPatrol | `#row-patrol` | HubRow | nav `hoat-dong-tuan` |
| rowPatrolSub | `#row-patrol-sub` | Text | LOOKUP `rootPatrolSub` |
| rowAccept | `#row-accept` | HubRow | nav `hoat-dong-nghiem-thu` |
| rowAcceptSub | `#row-accept-sub` | Text | LOOKUP `rootAcceptSub` |
| rowStorm | `#row-storm` | HubRow | nav `hoat-dong-thien-tai` |
| rowStormSub | `#row-storm-sub` | Text | LOOKUP `rootStormSub` |
| rowSafety | `#row-safety` | HubRow | nav `hoat-dong-atgt` |
| rowSafetySub | `#row-safety-sub` | Text | LOOKUP `rootSafetySub` |
| rowReport | `#row-report` | HubRow | nav `hoat-dong-bao-cao` |
| rowReportSub | `#row-report-sub` | Text | LOOKUP `rootReportSub` |
| navBack | `#nav-back` | BackButton | pop → `trang-chu` |
| guestGate | (auth) | Navigate | login `next=/cuc/dbvn` |

**API:** none trên slug · **cấm** invent `GET …/hoat-dong` · **cấm** invent row tài sản (GAP-LAY-HUB-7).

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#row-plan` | Plan hub | push `hoat-dong-ke-hoach` | same |
| tap `#row-patrol` | Patrol hub | push `hoat-dong-tuan` | same |
| tap `#row-accept` | Accept hub | push `hoat-dong-nghiem-thu` | same |
| tap `#row-storm` | Storm hub | push `hoat-dong-thien-tai` | same |
| tap `#row-safety` | Safety hub | push `hoat-dong-atgt` | same |
| tap `#row-report` | Report hub | push `hoat-dong-bao-cao` | same |
| tap `#nav-back` | Parent | pop `trang-chu` | same |
| guest open | Auth | login `next=/cuc/dbvn` | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Sky deep | `#0B4F8A` | `#0B4F8A` | same |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 `#FFFBFE` OK | chrome |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=hoat-dong · generatedAt=2026-11-20T04:50:00.000Z · taskId=task_e8b6f419 · contentHash=sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
