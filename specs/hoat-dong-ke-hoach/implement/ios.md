# Dev — Implement iOS — hoat-dong-ke-hoach

> Status: **done** · task `task_65a43ab0` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9

| | |
|--|--|
| Feature | `hoat-dong-ke-hoach` |
| Path | `Presentation/Features/HoatDongKeHoach/*` |
| Route | `/hoat-dong/ke-hoach` · `#sc-hoat-dong-ke-hoach` · `data-testid=hoat-dong-ke-hoach` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: planTitle · planInfo HubRow · 4 zone accordion (zone1 default open) · 12 PlaceholderRow kids no-op + pendingCopy
- Parent `HoatDong.rowPlan` → push HoatDongKeHoach (auth gate `next=/hoat-dong/ke-hoach`) · DELTA toast→nav
- planInfo → toast sibling `hoat-dong-ke-hoach-thong-tin` (pending_confirm · **cấm** invent route)
- Deep link `/hoat-dong/ke-hoach` · optional `?focus=` open zone + scroll kid · loginNextPath consume
- Twin cite `cuc-ke-hoach` PlanHub pattern · **cấm** overwrite CucKeHoach
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review frame 390×844 Must=0 · **cấm** invent kid BY-URL · **cấm** mfeStdUrl

## Files

- `HoatDongKeHoachView.swift` · `HoatDongKeHoachViewModel.swift` · `HoatDongKeHoachUiState.swift`
- Wire: `HoatDongViewModel` · `AppRouter` · `FeatureDeepLink`

## Debt

- Sibling `hoat-dong-ke-hoach-thong-tin` pending_confirm (cấm auto start) · planInfo toast only
- 12 kid screens still placeholder (by design)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
