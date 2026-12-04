# Dev — Implement iOS — hoat-dong

> Status: **done** · task `task_3617ebb5` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.18.1 · contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d

| | |
|--|--|
| Feature | `hoat-dong` |
| Path | `Presentation/Features/HoatDong/*` |
| Route | `/hoat-dong` · `#sc-hoat-dong` · `data-testid=activity-home` |
| Dest | iPhone 17 Pro · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: title L1/L2 ≥16 · hero decorative (≠ MapKit) · HubRow×6 · **cấm** viewChip / asset row (GAP-LAY-HUB-7)
- Deep link `/hoat-dong` · guest → login `next=/cuc/dbvn` (SSOT guestLoginTo) · auth → push từ trang-chu
- navBack → pop trang-chu · 6 rows toast sibling pending_confirm (GAP-MOB-ACT-06)
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** **PASS**
- UI review frame 390×844 Must=0 · no watermark · **cấm** mfeStdUrl

## Files

- `HoatDongView.swift` · `HoatDongViewModel.swift` · `HoatDongUiState.swift`
- Wire: `AppRouter` · `FeatureDeepLink.isHoatDong`

## Debt

- Hero gradient decorative (asset `bg-home-hq.jpg` chưa trong xcassets) — map:none OK
- 6 sibling hubs (`hoat-dong-ke-hoach` … `hoat-dong-bao-cao`) pending_confirm · toast only

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
