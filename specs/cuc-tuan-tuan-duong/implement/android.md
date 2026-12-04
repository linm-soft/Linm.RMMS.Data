# Implement Android — cuc-tuan-tuan-duong

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong` |
| task | `T-AND-CTTD` · `task_85a62abe` |
| status | **done** |
| screen | `#sc-cuc-tuan-tuan-duong` · DES-MOB-CTTD · PH-01..05 |
| API | `GET patrol/sessions?patrolType=Tuần đường&search&page&pageSize=20` via Mobile.Bff |
| twin | `hoat-dong-tuan-tuan-duong` = same surface (deep link share) · **cấm** fork |
| Step 4b | **N/A** (SA) |
| build | `./gradlew :app:assembleDebug` · **PASS** |
| updatedAt | `2026-11-19T06:55:00.000Z` |

## Files

| Area | Path |
|------|------|
| Screen / VM / UiState | `presentation/feature/cuctuantuanduong/*` |
| Use case | `domain/usecase/FetchPatrolRoadSessionsUseCase.kt` |
| Repo | `PatrolRepository.fetchRoadSessions` · `PatrolRepositoryImpl` |
| API | `ApiService.patrolSessions` + `search` query |
| DTO map | `PatrolDtoMapper.roadRow` · `fromKm`/`toKm`/`assigneeCode` |
| Nav | `MainTabScreen` route `cuc-tuan-tuan-duong` · `FeatureDeepLink` · twin |
| Copy | `LinmCopy` keys `cttd.*` |

## Behavior

- Search submit → page=1 · pager size 20 · empty/error+retry · **cấm** mock
- Row tap → toast detail sibling stub
- Entry: deep link `/cuc/tuan/tuan-duong` (+ twin)

## Debt

- Detail sibling ngoài pack · toast stub
- Hub `cuc-tuan` tile entry deferred
