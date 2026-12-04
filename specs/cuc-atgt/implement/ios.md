# Dev — Implement iOS — cuc-atgt

> Status: **done** · task `task_cecead0a` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1

| | |
|--|--|
| Feature | `cuc-atgt` |
| Path | `Presentation/Features/CucAtgt/*` |
| Route | `/cuc/atgt` · `#sc-cuc-atgt` · `data-testid=cuc-atgt` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: `safetyTitle` · 2 rows + subs · `placeholder` · hero `BgSafetyHq` (`bg-safety-hq.jpg`)
- 2 PlaceholderRow no-op · **cấm** invent `to` / listDeferred / Safety*
- Parent `CucDbvn.rowSafety` → push hub · auth gate `next=/cuc/atgt`
- Deep link `/cuc/atgt` · `?focus=safetyReport|safetyResult` (+ short aliases) scroll
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review: LAY-ATGT · PH-HUB · hero + 2 pending · **cấm** invent API · mfeStdUrl · gộp twin

## Files

- `CucAtgtView.swift` · `CucAtgtViewModel.swift` · `CucAtgtUiState.swift`
- Asset: `Assets.xcassets/BgSafetyHq.imageset`
- Wire: `CucDbvnViewModel` · `AppRouter` · `FeatureDeepLink`

## Debt

- Twin `hoat-dong-atgt` pending_confirm (cấm auto start / fork)
- listDeferred kid routes — do not mount (placeholder intentional)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
