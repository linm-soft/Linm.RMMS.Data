# Dev — Implement iOS — cuc-ke-hoach-thong-tin

| Field | Value |
|-------|-------|
| Feature | `cuc-ke-hoach-thong-tin` |
| Title | [Mobile] Thông tin chung (PlanInfo list) |
| Role | `dev-ios` · `/agent-dev-ios` · `/dev-ios-swiftui` |
| Status | **done** |
| changeScope | `new_page` · list RO |
| route_confirm | **route_a** |
| taskId | `task_81bcab29` · T-IOS-PLAN-INFO-LIST |
| build | **PASS** · xcodegen + `xcodebuild` dest **iPhone 17 Pro** |
| updatedAt | `2026-11-19T02:15:00.000Z` |
| skillVersion | `2026.11.15.2` |
| contentHash | `sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-ke-hoach-thong-tin` · `DES-MOB-PLAN-INFO-LIST` · `data-testid=cuc-ke-hoach-thong-tin` |
| Entry | deep link `/cuc/ke-hoach/thong-tin` · `openCucKeHoachThongTin()` · hub planInfo wires later |
| Back | LinmTopBar **Kế hoạch** + chevron → pop |
| API | `GET maintenance/work-orders?search&page&pageSize=20` · retry same · **cấm** workType= / progress PATCH / GET `{id}` |
| Pattern | PH-02 search+Tìm · cards · pager · empty/error/retry · row → toast sibling stub |

## Files

| Layer | Path |
|-------|------|
| View / VM / State | `Presentation/Features/CucKeHoachThongTin/*` |
| Domain DELTA | `WorkOrderPage` · `WorkOrderItem` + workType/dueAt/progressPercent · `FetchWorkOrdersUseCase.executePaged` |
| Repo | `MaintenanceRepository.fetchWorkOrders(search:page:pageSize:)` → `WorkOrderPage` |
| DTO | `WorkOrderItemDto.progressPercent` |
| Nav | `App/AppRouter.swift` · `App/FeatureDeepLink.swift` |
| Copy | `Presentation/Shared/LinmCopy.swift` · `docs/mobile-strings.json` |

## Verify

- xcodegen · **BUILD SUCCEEDED** (iPhone 17 Pro)
- BFF reuse · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev

## Debt

- Hub `#sc-cuc-ke-hoach` planInfo row chưa ship → entry = deep link + `openCucKeHoachThongTin`
- Detail sibling `cuc-ke-hoach-thong-tin-detail` → toast stub only
- Twin `hoat-dong-ke-hoach-thong-tin` share page · pending_confirm

## Version meta

| skillVersion | rulesVersion | schemaVersion |
|--------------|--------------|---------------|
| 2026.11.15.2 | 2026.11.15.2 | 1 |
