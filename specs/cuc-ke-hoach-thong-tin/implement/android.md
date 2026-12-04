# Dev — Implement Android — cuc-ke-hoach-thong-tin

| Field | Value |
|-------|-------|
| Feature | `cuc-ke-hoach-thong-tin` |
| Title | [Mobile] Thông tin chung (PlanInfo list) |
| Role | `dev-android` · `/agent-dev-android` · `/dev-android-compose` |
| Status | **done** |
| changeScope | `new_page` · list RO |
| route_confirm | **route_a** |
| taskId | `task_81bcab29` · T-AND-PLAN-INFO-LIST |
| build | **PASS** · `./gradlew :app:assembleDebug` |
| updatedAt | `2026-11-19T02:15:00.000Z` |
| skillVersion | `2026.11.15.2` |
| contentHash | `sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-ke-hoach-thong-tin` · `DES-MOB-PLAN-INFO-LIST` · `testTag=sc-cuc-ke-hoach-thong-tin` |
| Entry | deep link `/cuc/ke-hoach/thong-tin` · nav `cuc-ke-hoach-thong-tin` · hub planInfo wires later |
| Back | LinmTopBar **Kế hoạch** → pop |
| API | `GET maintenance/work-orders?search&page&pageSize=20` · parity iOS · **cấm** workType= / progress PATCH / GET `{id}` |
| Pattern | PH-02 search+Tìm · cards · pager · empty/error/retry · row → toast sibling stub |

## Files

| Layer | Path |
|-------|------|
| Screen / VM / State | `presentation/feature/cuckehoachthongtin/*` |
| Domain DELTA | `WorkOrderPage` · `WorkOrderItem` fields · `FetchWorkOrdersUseCase.paged` |
| Repo / API | `MaintenanceRepository.fetchWorkOrders(search,page,pageSize)` · `ApiService.workOrders(search=)` |
| Nav | `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `MainTabScreen` route `cuc-ke-hoach-thong-tin` |
| Copy | `presentation/copy/LinmCopy.kt` · `docs/mobile-strings.json` |

## Verify

- `./gradlew :app:assembleDebug` **PASS**
- Mobile.Bff `dotnet build` **PASS** · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev

## Debt

- Hub `#sc-cuc-ke-hoach` planInfo row chưa ship → deep link entry
- Detail sibling toast stub · twin share pending_confirm

## Version meta

| skillVersion | rulesVersion | schemaVersion |
|--------------|--------------|---------------|
| 2026.11.15.2 | 2026.11.15.2 | 1 |
