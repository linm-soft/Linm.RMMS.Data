# Dev — Implement Android — cuc-tuan-tuan-kiem

> Status: **done** · 2026-11-19T02:33:37.000Z · task `task_b5bd95de` · T-AND-CTTK  
> Skill: `/agent-dev-android` · `/dev-android-compose` · twin reuse `hoat-dong-tuan-tuan-kiem`

| | |
|--|--|
| Feature | `cuc-tuan-tuan-kiem` |
| Screen | `testTag=sc-cuc-tuan-tuan-kiem` · DES-MOB-CTTK · PH-00..05 |
| Detail | `sc-cuc-tuan-tuan-kiem-detail` · nav-only stub |
| Twin | same Compose surface · `/hoat-dong/tuan/tuan-kiem` |

## APIs (BFF proxy · **cấm** invent)

| Call | Path |
|------|------|
| Sessions picker | `GET patrol/sessions?patrolType=Tuần kiểm&page=1&pageSize=50` |
| Findings | `GET patrol/findings?sessionId={guid}&page=&pageSize=20` |
| Journal RO | `GET patrol/sessions/{sessionId}/reviewed-journal-lines` |

## Behavior

- Session gate HARD · client haystack · pager 20 · empty/error+retry · **cấm** mock
- Auto-pick single session · parallel findings+journal
- Row tap → `cuc-tuan-tuan-kiem-detail/{id}` stub

## Files

- `presentation/feature/cuctuantuankiem/*` · `cuctuantuankiemdetail/*`
- `domain/model/CucTuanTuanKiemModels.kt` · usecases · `PatrolRepository` + Impl
- `ApiService` findings + reviewed-journal-lines · `PatrolDto` / mapper
- `FeatureDeepLink` · `MainTabScreen` · `AppNavHost` · `MainActivity` · `LinmCopy` (`cttk.*`)

## VERIFY

- `./gradlew :app:assembleDebug` PASS

## Debt

- Detail stub only · journal `data` modeled as bare array (matches WebService `IReadOnlyList`)
- TrangChu tile toast-sibling · entry = deep link
