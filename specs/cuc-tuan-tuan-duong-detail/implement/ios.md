# Dev — Implement iOS — cuc-tuan-tuan-duong-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-tuan-tuan-duong-detail` |
| Title | [Mobile] Chi tiết tuần đường |
| Role | `dev-ios` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · sheet RO hide-null |
| route_confirm | **route_a** |
| taskId | `task_bd588b24` · T-IOS-CTTD-LIST-WIRE + T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL |
| build | **PASS** · xcodegen + `xcodebuild` dest **iPhone 17 Pro** |
| updatedAt | `2026-11-19T08:15:00.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:a3daad73+cttd-detail-ios-ph10-20261119` |
| priorContentHash | `sha256:a3daad73+cttd-detail-tl-sheet-ro-20261119` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-tuan-tuan-duong-detail` · `DES-MOB-CTTDD` · `data-testid=cuc-tuan-tuan-duong-detail` |
| Pattern | PH-10 · LinmDetailField hide-null · **cấm** gộp `#sc-patrol-history-detail` / CRUD / check-in / map |
| Entry | list row `#sc-cuc-tuan-tuan-duong` · deep link `/cuc/tuan/tuan-duong/{id}` (+ twin share) |
| Back | LinmTopBar **Tuần đường** + chevron → list |
| API | `GET patrol/sessions/{id}` · `FetchPatrolRoadSessionByIdUseCase` · retry same |
| Fields | code/type/route/km/status/plannedDate/startedAt/user/zone/checkIns/coverage/note · hide-null |

## Files

| Layer | Path |
|-------|------|
| View / VM / State | `Presentation/Features/CucTuanTuanDuongDetail/*` |
| List wire | `App/AppRouter.swift` · `setOnOpenDetail` → `cucTuanTuanDuongDetailId` |
| Domain | `Domain/Entities/CucTuanTuanDuongModels.swift` · `CucTuanTuanDuongDetail` |
| Use case | `Domain/UseCases/FetchPatrolRoadSessionByIdUseCase.swift` |
| Repo | `PatrolRepository.fetchRoadSessionById` · same GET |
| Mapper | `Data/Dto/PatrolDto.swift` · `roadDetail` |
| Copy | `Presentation/Shared/LinmCopy.swift` · `cttd.detail.*` |

## Verify

- xcodegen · **BUILD SUCCEEDED** (iPhone 17 Pro)
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev
