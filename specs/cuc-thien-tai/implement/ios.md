# Dev — Implement iOS — cuc-thien-tai

> Status: **done** · task `task_b262ea61` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba

| | |
|--|--|
| Feature | `cuc-thien-tai` |
| Path | `Presentation/Features/CucThienTai/*` |
| Route | `/cuc/thien-tai` · `#sc-cuc-thien-tai` · `data-testid=cuc-thien-tai` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: `stormTitle` · 4 rows + subs · `placeholder` · hero `BgStormHq` (`bg-storm-hq.jpg`)
- 4 PlaceholderRow no-op · **cấm** invent `to` / listDeferred / Forecast*
- Parent `CucDbvn.rowStorm` → push hub · auth gate `next=/cuc/thien-tai`
- Deep link `/cuc/thien-tai` · `?focus=stormDoc|stormForecast|stormWork|stormResult` (+ short aliases) scroll
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review: LAY-STORM · PH-HUB · hero + 4 pending · **cấm** invent API · mfeStdUrl · gộp twin

## Files

- `CucThienTaiView.swift` · `CucThienTaiViewModel.swift` · `CucThienTaiUiState.swift`
- Asset: `Assets.xcassets/BgStormHq.imageset`
- Wire: `CucDbvnViewModel` · `AppRouter` · `FeatureDeepLink`

## Debt

- Twin `hoat-dong-thien-tai` pending_confirm (cấm auto start / fork)
- listDeferred 4 kid routes — do not mount (placeholder intentional)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
