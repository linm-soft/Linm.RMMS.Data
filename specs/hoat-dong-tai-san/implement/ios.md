# Dev — Implement iOS — hoat-dong-tai-san

> Status: **done** · task `task_f3b0a225` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec

| | |
|--|--|
| Feature | `hoat-dong-tai-san` |
| Path | `Presentation/Features/HoatDongTaiSan/*` |
| Route | `/hoat-dong/tai-san` · `#sc-hoat-dong-tai-san` · `data-testid=hoat-dong-tai-san` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: assetTitle · 6 HubTile placeholder (road…other) + pendingCopy · ATGT/Other sub LOOKUP
- CTA assetSearch → twin share `cuc-tai-san-tra-cuu` via `/hoat-dong/tai-san/tra-cuu` wire · tile tap toast only · **cấm** invent tile routes
- Deep link `/hoat-dong/tai-san` · optional `?focus=` scroll tile · nested under HoatDong · loginNextPath consume
- Auth gate `next=/hoat-dong/tai-san` · **cấm** gộp AssetHub* / CucTaiSan* / overwrite peer
- GAP-LAY-HUB-7: **không** add asset row trên `#sc-hoat-dong` · entry deep link only
- Build: `xcodegen` + `xcodebuild` scheme **LinmRmms** dest **iPhone 17 Pro** **PASS**
- UI review frame 390×844 · no watermark/Gói · mfeStdUrl —

## Files

- `HoatDongTaiSanView.swift` · `HoatDongTaiSanViewModel.swift` · `HoatDongTaiSanUiState.swift`
- Wire: `AppRouter` · `FeatureDeepLink` (`isHoatDongTaiSan` · exclude tra-cuu twin)

## Debt

- Sibling `hoat-dong-tai-san-tra-cuu` pending_confirm (CTA wires shared CucTaiSanTraCuu · **cấm** auto start twin feature)
- 6 tile product screens still placeholder (by design)
- No HoatDong root row entry (GAP-LAY-HUB-7)

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
