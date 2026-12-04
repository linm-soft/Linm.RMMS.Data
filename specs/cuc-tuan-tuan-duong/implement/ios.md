# Implement iOS — cuc-tuan-tuan-duong

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong` |
| task | `T-IOS-CTTD` · `task_85a62abe` |
| status | **done** |
| screen | `#sc-cuc-tuan-tuan-duong` · DES-MOB-CTTD · PH-01..05 |
| API | `GET patrol/sessions?patrolType=Tuần đường&search&page&pageSize=20` via Mobile.Bff |
| twin | `hoat-dong-tuan-tuan-duong` = same surface (deep link share) · **cấm** fork |
| Step 4b | **N/A** (SA) |
| build | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **PASS** |
| updatedAt | `2026-11-19T06:55:00.000Z` |

## Files

| Area | Path |
|------|------|
| View / VM / UiState | `Presentation/Features/CucTuanTuanDuong/*` |
| Use case | `Domain/UseCases/FetchPatrolRoadSessionsUseCase.swift` |
| Repo | `PatrolRepository.fetchRoadSessions` · `PatrolRepositoryImpl` |
| DTO map | `PatrolDtoMapper.roadRow` · `fromKm`/`toKm`/`assigneeCode` |
| Nav | `AppRouter` · `FeatureDeepLink.isCucTuanTuanDuong` · twin path |
| Copy | `LinmCopy` keys `cttd.*` |

## Behavior

- Search submit → page=1 · pager size 20 · empty/error+retry · **cấm** mock
- Row tap → toast detail sibling stub (`cuc-tuan-tuan-duong-detail` ngoài pack)
- Entry: deep link `/cuc/tuan/tuan-duong` (+ twin) · hub `cuc-tuan` tile deferred sibling

## Debt

- Detail screen sibling not in pack · toast stub
- Hub `cuc-tuan` tile entry deferred (deep link OK for QA)
