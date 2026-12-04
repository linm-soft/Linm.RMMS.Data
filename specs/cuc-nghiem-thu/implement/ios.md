# Dev — Implement iOS — cuc-nghiem-thu

> Status: **done** · task `task_605be44a` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e

| | |
|--|--|
| Feature | `cuc-nghiem-thu` |
| Path | `Presentation/Features/CucNghiemThu/*` |
| Route | `/cuc/nghiem-thu` · `#sc-cuc-nghiem-thu` · `data-testid=cuc-nghiem-thu` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: `acceptTitle` · `acceptList`/`acceptListSub` · `acceptPay`/`acceptPaySub` · `placeholder`
- tileAccept (`LinmHubTile`) → `cuc-nghiem-thu-danh-sach` · tilePay placeholder + pending caption · toast only · **cấm** invent PhPay
- Parent `CucDbvn.rowAccept` → push hub (DELTA list→hub) · auth gate `next=/cuc/nghiem-thu`
- Deep link `/cuc/nghiem-thu` · `?focus=acceptPay|pay` scroll · nested under CucDbvn · **không** collide `/danh-sach*`
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review: LAY-NT · PH-HUB · 1 live + 1 placeholder · **cấm** invent API · mfeStdUrl · gộp list/detail

## Files

- `CucNghiemThuView.swift` · `CucNghiemThuViewModel.swift` · `CucNghiemThuUiState.swift`
- Wire: `CucDbvnViewModel` · `AppRouter` · `FeatureDeepLink`

## Debt

- Twin `hoat-dong-nghiem-thu` pending_confirm (cấm auto start / fork)
- Pay / PhPay deferred (placeholder intentional)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
