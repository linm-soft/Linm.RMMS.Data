# Dev — Implement iOS — giam-sat-tuan-kiem

| Field | Value |
|-------|-------|
| feature | `giam-sat-tuan-kiem` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| changeScope | `new_page` · `#sc-giam-sat-tuan-kiem` · BY-URL `/giam-sat/tuan-kiem` |
| packKind | `list` |
| taskId | `task_c5eae7e7` |
| updatedAt | `2026-11-20T14:30:00.000Z` |
| contentHash | `sha256:giam-sat-tuan-kiem-ios-20261120` |
| priorTlHash | `sha256:giam-sat-tuan-kiem-tl-task-20261120` |

## Done

- `SuperviseInspectView` wraps shared `SuperviseView` · `SuperviseInspectDefaults` (`patrolType=Tuần kiểm` · `sc-giam-sat-tuan-kiem` · `supervise.title.inspect`)
- VM lock via `SuperviseViewModel(lockedPatrolType:)` · GET `patrol/check-ins` + type · summary · rich cards · filter sheet · load-more · Empty/Error
- Deep link `/giam-sat/tuan-kiem` (+ `?group&from&to`) · TrangChu card `superviseInspect` · guest→login `nextPath=/giam-sat/tuan-kiem`
- Seg map → `#sc-giam-sat-ban-do` · card → supervise-detail cite · **cấm** invent API / omit type / mfeStdUrl

## Files

- `Presentation/Features/SuperviseInspect/SuperviseInspectView.swift`
- `Domain/Entities/SuperviseModels.swift` · `SuperviseInspectDefaults`
- `App/AppRouter.swift` · `App/FeatureDeepLink.swift`
- `Presentation/Features/TrangChu/TrangChuViewModel.swift`
- `Presentation/Shared/LinmCopy.swift` · `supervise.title.inspect`

## VERIFY

- `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro'` → **BUILD SUCCEEDED**

## Debt

- Detail owner `giam-sat-detail` pending_confirm · stub cite OK
- Step 4b / BFF invent · N/A (proxy `patrol/check-ins`)
