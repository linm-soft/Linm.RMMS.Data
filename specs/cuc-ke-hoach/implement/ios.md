# Dev — Implement iOS — cuc-ke-hoach

> Status: **done** · task `task_aba2930f` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0

| | |
|--|--|
| Feature | `cuc-ke-hoach` |
| Path | `Presentation/Features/CucKeHoach/*` |
| Route | `/cuc/ke-hoach` · `#sc-cuc-ke-hoach` · `data-testid=cuc-ke-hoach` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: planTitle · planInfo HubRow · 4 zone accordion (zone1 default open) · 12 PlaceholderRow kids no-op + pendingCopy
- Parent `CucDbvn.rowPlan` → push CucKeHoach (auth gate `next=/cuc/ke-hoach`) · DELTA toast→nav
- planInfo → `cuc-ke-hoach-thong-tin` (sibling shipped)
- Deep link `/cuc/ke-hoach` · optional `?focus=` open zone + scroll kid · loginNextPath consume
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review frame 390×844 Must=0 · no watermark/Gói · **cấm** invent kid BY-URL

## Files

- `CucKeHoachView.swift` · `CucKeHoachViewModel.swift` · `CucKeHoachUiState.swift`
- Wire: `CucDbvnViewModel` · `AppRouter` · `FeatureDeepLink`

## Debt

- Twin `hoat-dong-ke-hoach` pending_confirm (cấm auto start)
- 12 kid screens still placeholder (by design)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
