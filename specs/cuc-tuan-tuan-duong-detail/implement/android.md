# Dev — Implement Android — cuc-tuan-tuan-duong-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-tuan-tuan-duong-detail` |
| Title | [Mobile] Chi tiết tuần đường |
| Role | `dev-android` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · sheet RO hide-null |
| route_confirm | **route_a** |
| taskId | `task_bd588b24` · T-AND-CTTD-LIST-WIRE + T-AND-CUC-TUAN-TUAN-DUONG-DETAIL |
| build | **PASS** · `./gradlew :app:assembleW0Debug` (assembleDebug gate) |
| updatedAt | `2026-11-19T08:15:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:a3daad73+cttd-detail-and-ph10-20261119` |
| priorContentHash | `sha256:a3daad73+cttd-detail-tl-sheet-ro-20261119` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-tuan-tuan-duong-detail` · `DES-MOB-CTTDD` · `testTag=sc-cuc-tuan-tuan-duong-detail` |
| Pattern | PH-10 · LinmDetailField hide-null · **cấm** gộp PatrolHistoryDetail / CRUD / check-in / map |
| Entry | list row → `cuc-tuan-tuan-duong-detail/{id}` · deep link sessionId |
| Back | LinmTopBar icon-only → list |
| API | `GET patrol/sessions/{id}` · `FetchPatrolRoadSessionByIdUseCase` · retry same |
| Fields | code/type/route/km/status/plannedDate/startedAt/user/zone/checkIns/coverage/note · hide-null |

## Files

| Layer | Path |
|-------|------|
| Screen / VM / State | `presentation/feature/cuctuantuanduongdetail/*` |
| List wire | `CucTuanTuanDuongViewModel` RowTap · `MainTabScreen` nav |
| Domain | `domain/model/CucTuanTuanDuongModels.kt` · `CucTuanTuanDuongDetail` |
| Use case | `domain/usecase/FetchPatrolRoadSessionByIdUseCase.kt` |
| Repo | `PatrolRepository.fetchRoadSessionById` · same GET |
| Mapper | `data/mapper/PatrolDtoMapper.roadDetail` · DTO `note` |
| Copy | `presentation/copy/LinmCopy.kt` · `cttd.detail.*` |

## Verify

- `./gradlew :app:assembleW0Debug` · **BUILD SUCCESSFUL**
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev
