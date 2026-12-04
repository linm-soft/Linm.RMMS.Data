# Dev — Implement iOS — hoat-dong-tuan

> Status: **done** · task `task_b7e30d59` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4

| | |
|--|--|
| Feature | `hoat-dong-tuan` |
| Path | `Presentation/Features/HoatDongTuan/*` |
| Route | `/hoat-dong/tuan` · `#sc-hoat-dong-tuan` · `data-testid=hoat-dong-tuan` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: `patrolTitle` · `patrolRoad`/`patrolRoadSub` · `patrolInspect`/`patrolInspectSub`
- Đúng **2** `LinmHubTile`: `tile-road` → twin share `cuc-tuan-tuan-duong` · `tile-inspect` → twin share `cuc-tuan-tuan-kiem`
- Parent `HoatDong.rowPatrol` → push HoatDongTuan (auth gate `next=/hoat-dong/tuan`) · DELTA toast→nav
- Deep link `/hoat-dong/tuan` · nested under HoatDong · loginNextPath consume · offline OK sau auth
- Twin share PatrolActivityPage layout với `cuc-tuan` · **cấm** overwrite CucTuan*
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review: LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT · **cấm** tile 3+ · invent API · mfeStdUrl

## Files

- `HoatDongTuanView.swift` · `HoatDongTuanViewModel.swift` · `HoatDongTuanUiState.swift`
- Wire: `HoatDongViewModel` · `AppRouter` · `FeatureDeepLink` (`isHoatDongTuan`)

## Debt

- Sibling `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` pending_confirm (tiles wire twin share lists · **cấm** auto start)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
