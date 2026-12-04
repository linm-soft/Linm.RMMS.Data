# Dev — Implement Android — cuc-tuan-tuan-kiem-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-tuan-tuan-kiem-detail` |
| Title | [Mobile] Chi tiết phát hiện tuần kiểm |
| Role | `dev-android` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · sheet RO hide-null |
| route_confirm | **route_a** |
| taskId | `task_7c763bce` · T-AND-CTTKD-01 |
| build | **PASS** · `./gradlew :app:assembleW0Debug` |
| updatedAt | `2026-11-19T03:05:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:cttkd-detail-android-ph10-20261119` |
| priorContentHash | `sha256:cttkd-detail-tl-task-20261119-025330` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-tuan-tuan-kiem-detail` · `DES-MOB-PATROL-INSPECT-DETAIL` · `data-testid=cuc-tuan-tuan-kiem-detail` |
| Pattern | PH-10 · LinmDetailField hide-null · EmptyChrome + retry · **cấm** write / recheck / invent API |
| Entry | list `cuc-tuan-tuan-kiem` → `cuc-tuan-tuan-kiem-detail/{id}` · twin deep link share |
| Back | LinmTopBar **Tuần kiểm** → pop list |
| API | `GET patrol/findings/{id}` · `FetchPatrolFindingByIdUseCase` · Hilt VM |
| Fields | code/findingKind/status/hangMuc/km/side/scope/source/sessionRoute/dueAt/description · hide-null |

## Files

| Layer | Path |
|-------|------|
| Screen / VM / State | `…/cuctuantuankiemdetail/*` |
| Nav | `MainTabScreen.kt` · route `cuc-tuan-tuan-kiem-detail/{id}` (unchanged path) |
| Domain | `domain/model/CucTuanTuanKiemDetailModels.kt` |
| Use case | `domain/usecase/FetchPatrolFindingByIdUseCase.kt` |
| API | `ApiService.patrolFindingById` · `BffPatrolFindingByIdResponse` |
| Repo / Mapper | `PatrolRepository.fetchFindingById` · `PatrolDtoMapper.findingDetail` |
| Copy | `presentation/copy/LinmCopy.kt` · `cttk.detail.*` |

## Verify

- assembleW0Debug · **PASS**
- BFF reuse catch-all · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev
