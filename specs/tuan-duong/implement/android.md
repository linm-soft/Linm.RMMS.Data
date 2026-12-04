# Dev — Implement Android — tuan-duong

| Field | Value |
|-------|-------|
| feature | `tuan-duong` |
| packKind | `hub` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| taskId | `task_e8fe13f2` |
| peer | cite `patrol-home` · adapt in-place · dual parity iOS |
| route | `/tuan-duong` · alias `/field/tuan-duong` → Field `#sc-tuan-duong` |
| Step 4b | **SKIP** |
| updatedAt | `2026-11-20T05:15:00.000Z` |

## DoD closed

| Task | Result |
|------|--------|
| T-TD-AND-01 | Shell `#sc-tuan-duong` · kit dual · MainTab Field |
| T-TD-AND-02 | GET×3 parallel · empty live-only · UiState |
| T-TD-AND-03 | POST begin-shift · offline block · GPS pin |
| T-TD-AND-04 | Nav · staff `canAssign` · `./gradlew :app:assembleDebug` **PASS** |

## Surfaces

| Path | Notes |
|------|-------|
| `presentation/feature/patrolhome/*` | Screen/VM/UiState · testTag `sc-tuan-duong` |
| `domain/repository/PatrolRepository.kt` | audience/search/fromDate/toDate |
| `data/repository/PatrolRepositoryImpl.kt` | ApiService bind |
| `domain/usecase/PatrolHomeUseCases.kt` | audience params |
| `presentation/navigation/FeatureDeepLink.kt` | `/field/tuan-duong` |
| `presentation/copy/LinmCopy.kt` | start/staff/checkInFail |

## APIs

Same iOS § App→Bff · **cấm** invent TuanDuongController / ERP.*

## Build

```bash
./gradlew :app:assembleDebug
# → BUILD SUCCESSFUL
```

## Gaps closed

GAP-MOB-TD-HUB-01..05 · e2eQa queued QA only · **cấm** mfeStdUrl
