# Dev — Implement iOS — cuc-nghiem-thu-danh-sach-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-nghiem-thu-danh-sach-detail` |
| Title | [Mobile] Chi tiết nghiệm thu (Cục) |
| Role | `dev-ios` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · sheet RO hide-null |
| route_confirm | **route_a** |
| taskId | `task_4659be78` · T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL |
| build | **PASS** · xcodegen + `xcodebuild` dest **iPhone 17 Pro** |
| updatedAt | `2026-11-19T04:48:33.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:cntdd-detail-ios-ph10-20261119` |
| priorContentHash | `sha256:cntdd-detail-tl-task-20261119-045000` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-nghiem-thu-danh-sach-detail` · `DES-MOB-ACCEPT-DETAIL` · `data-testid=cuc-nghiem-thu-danh-sach-detail` |
| Pattern | PH-10 · LinmDetailField hide-null · **cấm** write / scores / media / invent API |
| Entry | list row `#sc-cuc-nghiem-thu-danh-sach` → push detail + id |
| Back | LinmTopBar **Nghiệm thu** + chevron → list |
| API | `GET patrol/nghiem-thu/{id}` · `FetchNghiemThuDetailUseCase` · retry same |
| Fields | code/template/route/km/status/result/resultNote/inspectedAt/workStarted/workEnded/assignee/zone/fieldInfo/note · hide-null |

## Files

| Layer | Path |
|-------|------|
| View / VM / State | `Presentation/Features/CucNghiemThuDanhSachDetail/*` |
| List wire | `App/AppRouter.swift` · `cucNghiemThuDanhSachDetailId` + `@StateObject` detail VM |
| Use case | `Domain/UseCases/NghiemThuUseCases.swift` · `FetchNghiemThuDetailUseCase` (reuse) |
| Domain / DTO | `NghiemThuDetail` · `NghiemThuDtoMapper.detail` (reuse) |
| Copy | `Presentation/Shared/LinmCopy.swift` · `accept.detail.*` |

## Verify

- xcodegen · **BUILD SUCCEEDED** (iPhone 17 Pro)
- BFF reuse catch-all · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev
