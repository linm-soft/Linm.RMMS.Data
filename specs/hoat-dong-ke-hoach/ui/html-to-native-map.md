# HTML → native map — hoat-dong-ke-hoach (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-hoat-dong-ke-hoach` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-hoat-dong-ke-hoach` / `[data-zone=LAY-PLAN]` / `[data-zone-hub=PH-HUB]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `.nav-back` / `#nav-back` | Back → hoat-dong | back button | `IconButton` ArrowBack |
| `#page-title` | Title ≥16 | title + cal | same |
| `#row-plan-info` | HubRow planInfo | `LinmListRow` | same |
| `.zone` / `#zone-{n}` | Accordion zone | DisclosureGroup / Accordion | `ExpandableCard` / Column |
| `.zone-head` | Accordion header | Button + chevron | same |
| `.kid` / `.kid-routine` / `.kid-periodic` / `.kid-emergency` | Placeholder kids | PlaceholderRow | same |
| `.pending-copy` | Caption pending | `Text` secondary 13 | same |
| `.row-ico` / `.zone-ico` | ActivityIcon | SF / asset | Material / vector |
| `.chev` | Chevron | SF | Material |
| toast | Feedback | `LinmToast` | `LinmToast` / Snackbar |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `planTitle` static |
| rowPlanInfo | `#row-plan-info` | HubRow | LOOKUP `planInfo` · nav `hoat-dong-ke-hoach-thong-tin` |
| zone1 | `#zone-1` | Accordion | LOOKUP `planZone1` · local open |
| zone2 | `#zone-2` | Accordion | LOOKUP `planZone2` · local open |
| zone3 | `#zone-3` | Accordion | LOOKUP `planZone3` · local open |
| zone4 | `#zone-4` | Accordion | LOOKUP `planZone4` · local open |
| kidRoutine | `.kid-routine` | PlaceholderRow | LOOKUP `planRoutine` · **no route** |
| kidPeriodic | `.kid-periodic` | PlaceholderRow | LOOKUP `planPeriodic` · **no route** |
| kidEmergency | `.kid-emergency` | PlaceholderRow | LOOKUP `planEmergency` · **no route** |
| pendingCopy | `.pending-copy` | Text | LOOKUP/FB `placeholder` |
| navBack | `#nav-back` | BackButton | pop → `hoat-dong` |
| focus | `data-focus` / query | — | `URLSearchParams.focus` |

**API:** none trên slug · **cấm** invent `GET …/hoat-dong/ke-hoach` · **cấm** bind work-orders · **cấm** invent kid NavLink.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#row-plan-info` | Plan info list | push `hoat-dong-ke-hoach-thong-tin` | same |
| tap `.zone-head` | Toggle accordion | local open state | same |
| tap `.kid` | Placeholder | **no-op** | **no-op** |
| `?focus=…` | Deep focus | open zone + scroll | same |
| tap `#nav-back` | Parent | pop `hoat-dong` | same |
| guest open | Auth | login `next=/hoat-dong/ke-hoach` | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Sky deep | `#0B4F8A` | `#0B4F8A` | same |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 `#FFFBFE` OK | chrome |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.15.2 · feature=hoat-dong-ke-hoach · generatedAt=2026-11-20T06:45:00.000Z · taskId=task_65f8e5f1 · contentHash=sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
