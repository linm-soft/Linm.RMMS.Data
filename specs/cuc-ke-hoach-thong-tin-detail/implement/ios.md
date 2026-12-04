# Dev — Implement iOS — cuc-ke-hoach-thong-tin-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-ke-hoach-thong-tin-detail` |
| Title | [Mobile] Chi tiết kế hoạch RO |
| Role | `dev-ios` · `/agent-dev-ios` · `/dev-ios-swiftui` |
| Status | **done** |
| changeScope | `new_page` · sheet RO |
| route_confirm | **route_a** |
| taskId | `task_def98f30` |
| build | **PASS** · xcodegen + `xcodebuild` dest **iPhone 17 Pro** (id BEAC907F…) |
| updatedAt | `2026-11-18T20:33:21.000Z` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-ke-hoach-thong-tin-detail` · `DES-MOB-PLAN-INFO-DETAIL` · `data-testid=cuc-ke-hoach-thong-tin-detail` |
| Entry | list `#sc-cuc-ke-hoach-thong-tin` rowTap → `cucKeHoachThongTinDetailId` push |
| Back | LinmTopBar leadingText **Thông tin chung** → pop list |
| API | `GET maintenance/work-orders/{id}` · Retry=same · **cấm** write / PATCH progress |

## Files

| Layer | Path |
|-------|------|
| View | `Presentation/Features/CucKeHoachThongTinDetail/CucKeHoachThongTinDetailView.swift` |
| VM / State | `…/CucKeHoachThongTinDetailViewModel.swift` · `CucKeHoachThongTinDetailUiState.swift` |
| Use case | `GetWorkOrderUseCase.executeOutcome` · `Domain/UseCases/MntProgressUseCases.swift` |
| Domain / DTO | `WorkOrderDetail` widen · `Data/Dto/MntProgressDto.swift` |
| List wire | `CucKeHoachThongTinViewModel.setOnOpenDetail` · `App/AppRouter.swift` |
| Copy | `Presentation/Shared/LinmCopy.swift` · `planInfo.detail*` / `planInfo.field.*` |

## Bind

| Field | Rule |
|-------|------|
| code / title / route / workType / status | empty → `—` · LOOKUP workType/status · label 13 / value ≥16 |
| dueAt / progress / team / assignee | dueAt display · progress `{n}%` display-only · empty→— |
| note | `note \|\| description` |
| empty / retry / toast / loading | 404·null·missing id · Thử lại · danger toast · busy overlay |

## Verify

- xcodegen generate · **BUILD SUCCEEDED** (iPhone 17 Pro)
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev

## Debt

- Deep-link `/cuc/ke-hoach/thong-tin/{id}` still opens list only (list path live)
- Local `LinmDetailField` helper (kit public chưa ship)

## Version meta

| skillVersion | rulesVersion | schemaVersion |
|--------------|--------------|---------------|
| 2026.11.15.2 | 2026.11.15.2 | 1 |
