# HTML → native map — cuc-dbvn (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-dbvn` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-dbvn` / `[data-zone=LAY-HUB]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `.nav-back` / `#nav-back` | Back → cuc | back button | `IconButton` ArrowBack |
| `#page-title-l1` / `#page-title-l2` | Titles ≥16 | title stack | same |
| `#view-chip` | Optional role chip | Chip / Button | same |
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
| heroPhoto | `#hero-photo` | Image | asset `bg-home-hq.jpg` · decorative |
| rowPlan | `#row-plan` | HubRow | nav `cuc-ke-hoach` |
| rowPlanSub | `#row-plan-sub` | Text | LOOKUP `rootPlanSub` |
| rowPatrol | `#row-patrol` | HubRow | nav `cuc-tuan` |
| rowPatrolSub | `#row-patrol-sub` | Text | LOOKUP `rootPatrolSub` |
| rowAccept | `#row-accept` | HubRow | nav `cuc-nghiem-thu` |
| rowAcceptSub | `#row-accept-sub` | Text | LOOKUP `rootAcceptSub` |
| rowStorm | `#row-storm` | HubRow | nav `cuc-thien-tai` |
| rowStormSub | `#row-storm-sub` | Text | LOOKUP `rootStormSub` |
| rowSafety | `#row-safety` | HubRow | nav `cuc-atgt` |
| rowSafetySub | `#row-safety-sub` | Text | LOOKUP `rootSafetySub` |
| rowReport | `#row-report` | HubRow | nav `cuc-bao-cao` |
| rowReportSub | `#row-report-sub` | Text | LOOKUP `rootReportSub` |
| viewChip | `#view-chip` | Chip | const `CUC_VIEW_LABEL` · optional `canPickRole` |
| navBack | `#nav-back` | BackButton | pop → `cuc` |

**API:** none trên slug · **cấm** invent `GET …/cuc/dbvn` · **cấm** invent `rootAsset`.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#row-plan` | Plan hub | push `cuc-ke-hoach` | same |
| tap `#row-patrol` | Patrol hub | push `cuc-tuan` | same |
| tap `#row-accept` | Accept hub | push `cuc-nghiem-thu` | same |
| tap `#row-storm` | Storm hub | push `cuc-thien-tai` | same |
| tap `#row-safety` | Safety hub | push `cuc-atgt` | same |
| tap `#row-report` | Report hub | push `cuc-bao-cao` | same |
| tap `#view-chip` | Role gate | push `web-rmms-role-gate` | same |
| tap `#nav-back` | Parent | pop `cuc` | same |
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

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=cuc-dbvn · generatedAt=2026-11-19T03:58:00.000Z · taskId=task_71edd013 · contentHash=sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54
