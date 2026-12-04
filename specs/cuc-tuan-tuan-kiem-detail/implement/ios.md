# Dev — Implement iOS — cuc-tuan-tuan-kiem-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-tuan-tuan-kiem-detail` |
| Title | [Mobile] Chi tiết phát hiện tuần kiểm |
| Role | `dev-ios` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · sheet RO hide-null |
| route_confirm | **route_a** |
| taskId | `task_7c763bce` · T-IOS-CTTKD-01 |
| build | **PASS** · xcodegen + `xcodebuild` dest **iPhone 17 Pro** |
| updatedAt | `2026-11-19T03:05:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:cttkd-detail-ios-ph10-20261119` |
| priorContentHash | `sha256:cttkd-detail-tl-task-20261119-025330` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-tuan-tuan-kiem-detail` · `DES-MOB-PATROL-INSPECT-DETAIL` · `data-testid=cuc-tuan-tuan-kiem-detail` |
| Pattern | PH-10 · LinmDetailField hide-null · **cấm** write / recheck / pinMap / invent API |
| Entry | list row `#sc-cuc-tuan-tuan-kiem` · deep link `/cuc/tuan/tuan-kiem/{id}` (+ twin hoat-dong share) |
| Back | LinmTopBar **Tuần kiểm** + chevron → list |
| API | `GET patrol/findings/{id}` · `FetchPatrolFindingByIdUseCase` · retry same |
| Fields | code/findingKind/status/hangMuc/km/side/scope/source/sessionRoute/dueAt/description · hide-null |

## Files

| Layer | Path |
|-------|------|
| View / VM / State | `Presentation/Features/CucTuanTuanKiemDetail/*` |
| List wire | `App/AppRouter.swift` · `cucTuanTuanKiemDetailId` + `@StateObject` detail VM |
| Domain | `Domain/Entities/CucTuanTuanKiemDetailModels.swift` · `CucTuanTuanKiemDetail` |
| Use case | `Domain/UseCases/FetchPatrolFindingByIdUseCase.swift` |
| Repo | `PatrolRepository.fetchFindingById` |
| Mapper | `Data/Dto/PatrolDto.swift` · `findingDetail` · side/scope/source |
| Copy | `Presentation/Shared/LinmCopy.swift` · `cttk.detail.*` |

## Verify

- xcodegen · **BUILD SUCCEEDED** (iPhone 17 Pro)
- BFF reuse catch-all · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev
