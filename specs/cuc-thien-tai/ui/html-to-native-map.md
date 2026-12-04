# HTML → native map — cuc-thien-tai (hub)

**Parent:** `/mobile-ui-ux-analy` · `/html-to-native-design`  
**Sources:** `ui/prototype/ios|android/index.html` `#sc-cuc-thien-tai` · control-hint · real-data §B  
**Cấm** WebView bọc HTML · clone px CSS.

## A — Chrome / zone

| Demo HTML | Ý nghĩa | SwiftUI | Compose |
|-----------|---------|---------|---------|
| `#sc-cuc-thien-tai` / `[data-zone=LAY-STORM]` / `[data-zone-hub=PH-HUB]` | Hub root | `NavigationStack` screen | `Scaffold` / Nav host |
| `.topbar` | Top chrome | `LinmTopBar` | `TopAppBar` kit |
| `#nav-back` | Back → cuc-dbvn | back button | `IconButton` ArrowBack |
| `#page-title` | Title ≥16 | title | same |
| `#hero-photo` | Decorative storm | `Image` asset | same |
| `#row-list` / `.hub-row` | 4 PlaceholderRow | `LinmListRow` / LazyVStack | same |
| `#row-doc` `[data-placeholder=1]` | Placeholder doc | ListRow no nav | same |
| `#row-forecast` | Placeholder forecast | same | same |
| `#row-work` | Placeholder work | same | same |
| `#row-result` | Placeholder result | same | same |
| `.row-pending` | Pending caption | `Text` secondary | `Text` |
| `#toast` | Feedback | `LinmToast` | Snackbar |
| `#guest-banner` | Guest hint (proto) | navigate login | same |

## B — Field bind (cite real-data §B)

| uiField | HTML id / class | controlHint | Native bind |
|---------|-----------------|-------------|-------------|
| pageTitle | `#page-title` | Text | LOOKUP `stormTitle` static |
| heroPhoto | `#hero-photo` `[data-asset=bg-storm-hq.jpg]` | Image | asset decorative · **≠** map |
| rowDoc | `#row-doc` `[data-field=stormDoc]` `[data-placeholder=1]` | PlaceholderRow | LOOKUP `stormDoc` + `stormDocSub` · **no** `to` |
| rowDocSub | `#row-doc-sub` | Text | LOOKUP `stormDocSub` |
| rowForecast | `#row-forecast` `[data-field=stormForecast]` | PlaceholderRow | LOOKUP `stormForecast` · **no** `to` |
| rowForecastSub | `#row-forecast-sub` | Text | LOOKUP `stormForecastSub` |
| rowWork | `#row-work` `[data-field=stormWork]` | PlaceholderRow | LOOKUP `stormWork` · **no** `to` |
| rowWorkSub | `#row-work-sub` | Text | LOOKUP `stormWorkSub` |
| rowResult | `#row-result` `[data-field=stormResult]` | PlaceholderRow | LOOKUP `stormResult` · **no** `to` |
| rowResultSub | `#row-result-sub` | Text | LOOKUP `stormResultSub` |
| pendingCopy | `.row-pending` | Text | LOOKUP `placeholder` |
| navBack | `#nav-back` | BackButton | pop → `cuc-dbvn` / twin `/hoat-dong` |
| focus | `?focus=stormDoc\|stormForecast\|stormWork\|stormResult` (+ short) | Scroll | scrollIntoView matching `#row-*` |

**API:** none trên slug · **cấm** invent `GET …/cuc/thien-tai` · **cấm** invent row `to` · **cấm** bind Forecast* / reports/disasters trên hub.

## C — Action / JS

| Demo action | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| tap `#row-*` | Placeholder | toast pending · **không** push | same |
| tap `#nav-back` | Parent | pop `cuc-dbvn` | same |
| guest open | Auth | login `next=/cuc/thien-tai` | same |
| `?focus=stormDoc\|…` | Scroll | scrollIntoView row | same |
| `window.alert` | — | **cấm** | **cấm** |

## D — Tokens

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | device chrome OK |
| Primary | `#0C84C0` | `#0C84C0` | same |
| Sky deep | `#0B4F8A` | `#0B4F8A` | same |
| Surface | `#F2F2F7` | `#F2F2F7` / M3 `#FFFBFE` OK | chrome |
| Row radius | 14–16 | 12–16 M3 | parity copy |
| Pending | `#9A6700` / `#FFF4E5` | same | all 4 rows |

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.18.1 · feature=cuc-thien-tai · generatedAt=2026-11-19T05:42:15.000Z · taskId=task_755e2468 · contentHash=sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
