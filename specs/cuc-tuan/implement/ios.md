# Dev — Implement iOS — cuc-tuan

> Status: **done** · task `task_35356a78` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa

| | |
|--|--|
| Feature | `cuc-tuan` |
| Path | `Presentation/Features/CucTuan/*` |
| Route | `/cuc/tuan` · `#sc-cuc-tuan` · `data-testid=cuc-tuan` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: `patrolTitle` · `patrolRoad`/`patrolRoadSub` · `patrolInspect`/`patrolInspectSub`
- Đúng **2** `LinmHubTile`: `tile-road` → `cuc-tuan-tuan-duong` · `tile-inspect` → `cuc-tuan-tuan-kiem`
- Parent `CucDbvn.rowPatrol` → push CucTuan (auth gate `next=/cuc/tuan`) · DELTA toast→nav
- Deep link `/cuc/tuan` · nested under CucDbvn · loginNextPath consume · offline OK sau auth
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review: LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT · **cấm** tile 3+ · invent API · mfeStdUrl

## Files

- `CucTuanView.swift` · `CucTuanViewModel.swift` · `CucTuanUiState.swift`
- Wire: `CucDbvnViewModel` · `AppRouter` · `FeatureDeepLink`

## Debt

- Twin `hoat-dong-tuan` pending_confirm (cấm auto start / fork)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
