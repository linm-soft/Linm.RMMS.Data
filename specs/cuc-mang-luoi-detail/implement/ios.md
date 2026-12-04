# Dev — Implement iOS — cuc-mang-luoi-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-mang-luoi-detail` |
| Title | [Mobile] Chi tiết tuyến RO |
| Role | `dev-ios` · `/agent-dev-ios` · `/dev-ios-swiftui` |
| Status | **done** |
| changeScope | `new_page` · sheet RO |
| route_confirm | **route_a** |
| taskId | `task_e4cbed69` |
| build | **PASS** · xcodegen + `xcodebuild` dest **iPhone 17 Pro Max** |
| updatedAt | `2026-11-18T17:44:57.000Z` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-mang-luoi-detail` · `DES-MOB-CUC-NET-DETAIL` · `data-testid=cuc-mang-luoi-detail` |
| Entry | `openCucMangLuoiDetail(id)` / `cucMangLuoiDetailId` · parent list sibling ships later |
| Back | LinmTopBar leadingText **Mạng lưới** + chevron → pop |
| API | `GET integration/road-routes/{id}` · Retry=same · **cấm** write |

## Files

| Layer | Path |
|-------|------|
| View | `Presentation/Features/CucMangLuoiDetail/CucMangLuoiDetailView.swift` |
| VM / State | `…/CucMangLuoiDetailViewModel.swift` · `CucMangLuoiDetailUiState.swift` |
| Use case | `Domain/UseCases/FetchRoadRouteByIdUseCase.swift` |
| Domain | `Domain/Entities/RoadRouteDetailModels.swift` |
| Repo | `IntegrationRepository` + `IntegrationRepositoryImpl.fetchRoadRouteById` |
| DTO | `Data/Dto/RoadRouteDetailDto.swift` |
| DI / Nav | `App/AppContainer.swift` · `App/AppRouter.swift` |
| Copy | `Presentation/Shared/LinmCopy.swift` · `docs/mobile-strings.json` |

## Bind

| Field | Rule |
|-------|------|
| code / name / routeKind / roadClass | empty → `—` · label 13 / value ≥16 |
| parent | show khi `parentCode`\|\|`parentName` · `{code} — {name}` |
| notes | show khi trim non-empty |
| empty / retry / toast / loading | 404·null·missing id · Thử lại · danger toast · busy overlay |

## Verify

- xcodegen generate · **BUILD SUCCEEDED** (iPhone 17 Pro Max)
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev

## Debt

- Parent list `#sc-cuc-mang-luoi` blocked @ analy — entry wire khi list ship (`openCucMangLuoiDetail`)
- `LinmDetailField` kit public chưa có → local detailField 13/≥16 (map cite)

## Version meta

| skillVersion | rulesVersion | schemaVersion |
|--------------|--------------|---------------|
| 2026.11.15.2 | 2026.11.15.2 | 1 |
