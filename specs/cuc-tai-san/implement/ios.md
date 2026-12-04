# Dev — Implement iOS — cuc-tai-san

> Status: **done** · task `task_9073ef7a` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522

| | |
|--|--|
| Feature | `cuc-tai-san` |
| Path | `Presentation/Features/CucTaiSan/*` |
| Route | `/cuc/tai-san` · `#sc-cuc-tai-san` · `data-testid=cuc-tai-san` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: assetTitle · 6 HubTile placeholder (road…other) + pendingCopy · ATGT/Other sub LOOKUP
- CTA assetSearch → `cuc-tai-san-tra-cuu` (sibling shipped) · tile tap toast only · **cấm** invent tile routes
- Deep link `/cuc/tai-san` · optional `?focus=` scroll tile · nested under CucDbvn · loginNextPath consume
- Auth gate `next=/cuc/tai-san` · **cấm** gộp AssetHub* / CucTaiSanTraCuu body
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review frame 390×844 · no watermark/Gói · mfeStdUrl —

## Files

- `CucTaiSanView.swift` · `CucTaiSanViewModel.swift` · `CucTaiSanUiState.swift`
- Wire: `AppRouter` · `FeatureDeepLink`

## Debt

- Twin `hoat-dong-tai-san` pending_confirm (cấm auto start)
- 6 tile product screens still placeholder (by design)
- No CucDbvn row entry yet (deep link / loginNext only · parent rows stay sibling toast)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
