# HTML → native map — cuc-atgt (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-atgt` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-atgt` / `[data-zone=LAY-ATGT]` / `[data-zone-hub=PH-HUB]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `#nav-back` | Back → cuc-dbvn | back button | `IconButton` ArrowBack |
| `#page-title` | Title ≥16 · shield | title | same |
| `#hero-photo` | Decorative safety | `Image` asset | same |
| `#row-list` / `.hub-row` | 2 PlaceholderRow | `LinmListRow` / LazyVStack | same |
| `#row-report` `[data-placeholder=1]` | Placeholder report | ListRow no nav | same |
| `#row-result` | Placeholder result | same | same |
| `.row-pending` | Pending caption | `Text` secondary | `Text` |
| `#toast` | Feedback | `LinmToast` | Snackbar |
| `#guest-banner` | Guest hint (proto) | navigate login | same |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `safetyTitle` static |
| heroPhoto | `#hero-photo` `[data-asset=bg-safety-hq.jpg]` | Image | asset decorative · **≠** map |
| rowReport | `#row-report` `[data-field=safetyReport]` `[data-placeholder=1]` | PlaceholderRow | LOOKUP `safetyReport` + `safetyReportSub` · **no** `to` |
| rowReportSub | `#row-report-sub` | Text | LOOKUP `safetyReportSub` |
| rowResult | `#row-result` `[data-field=safetyResult]` | PlaceholderRow | LOOKUP `safetyResult` · **no** `to` |
| rowResultSub | `#row-result-sub` | Text | LOOKUP `safetyResultSub` |
| pendingCopy | `.row-pending` | Text | LOOKUP `placeholder` |
| navBack | `#nav-back` | BackButton | pop → `cuc-dbvn` / twin `/hoat-dong` |
| focus | `?focus=safetyReport\|safetyResult` (+ short report/result) | Scroll | scrollIntoView matching `#row-*` |

**API:** none trên slug · **cấm** invent `GET …/cuc/atgt` · **cấm** invent row `to` · **cấm** bind Safety* / listDeferred trên hub.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#row-*` | Placeholder | toast pending · **không** push | same |
| tap `#nav-back` | Parent | pop `cuc-dbvn` | same |
| guest open | Auth | login `next=/cuc/atgt` | same |
| `?focus=safetyReport\|…` | Scroll | scrollIntoView row | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Safety deep | `#0A3D6B` | `#0A3D6B` | same |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 `#FFFBFE` OK | chrome |
| Row radius | 14–16 | 12–16 M3 | parity copy |
| Pending | `#9A6700` / `#FFF4E5` | same | both rows |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.18.1 · feature=cuc-atgt · generatedAt=2026-11-19T07:00:00.000Z · taskId=task_e1eaf23f · contentHash=sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
