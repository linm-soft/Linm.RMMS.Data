# Dev — Implement Android — giam-sat-tk-gs-td

> Status: **done** · 2026-11-20 · task `task_99d3ca6e` · `/agent-dev-android`

| | |
|--|--|
| Feature | `giam-sat-tk-gs-td` |
| Screen | `#sc-giam-sat-tk-gs-td` · `SuperviseRoadJournalScreen` |
| BY-URL | `/giam-sat/tk-gs-td` |
| API | `GET patrol/check-ins?patrolType=Tuần đường&pageSize=500&sort=asc` · `POST …/receiver-sign` · `POST …/clear` |
| Build | `./gradlew assembleDebug` **PASS** |

## Decisions

- Dedicated journal package `superviseroadjournal` (≠ `SuperviseRoadScreen` list+map).
- Chat↔card · filter from/to · group person · summary · sign sheet + Canvas PNG pad.
- Bulk 500 × ≤3 · sort=asc · patrolType lock · guest gate · cap hint.
- Row tap → toast detail pending · ADMIN clear via RoleGate package.
- Step 4b BE shared with iOS · BFF proxy reuse · **cấm** mfeStdUrl / e2e ở Dev.

## Files

- `presentation/feature/superviseroadjournal/SuperviseRoadJournalScreen.kt`
- `presentation/feature/superviseroadjournal/SuperviseRoadJournalViewModel.kt`
- `presentation/feature/superviseroadjournal/SuperviseRoadJournalUiState.kt`
- `domain/model/SuperviseModels.kt` · use cases · repository
- `data/remote/ApiService.kt` · `PatrolCheckInDto.kt` · `SuperviseRepositoryImpl.kt` · mapper
- `presentation/navigation/FeatureDeepLink.kt` · `MainTabScreen.kt` · `MainActivity.kt`
- `presentation/copy/LinmCopy.kt`

## Tasks

| id | status |
|----|--------|
| T-GSTJ-AND-LIST | **done** |
| T-GSTJ-FILTER | **done** |
| T-GSTJ-SIGN-UI | **done** |
| T-GSTJ-NAV | **done** (detail stub toast) |
| T-GSTJ-QA | queued |

## Debt

- Detail sibling pending · pad redraw stored PNG · kit promote
