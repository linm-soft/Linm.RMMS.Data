# Dev — Implement iOS — cuc-dbvn

> Status: **done** · task `task_a682b56b` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> skillVersion: 2026.11.15.2 · contentHash: sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54

| | |
|--|--|
| Feature | `cuc-dbvn` |
| Path | `Presentation/Features/CucDbvn/*` |
| Route | `/cuc/dbvn` · `#sc-cuc-dbvn` · `data-testid=cuc-home` |
| Dest | iPhone 17 Pro Max · family `1` |
| API | none · BFF none · Step 4b N/A |

## Done

- Hub static LOOKUP: title L1/L2 · hero decorative (≠ MapKit) · 6 HubRow · viewChip optional (`canPickRole`)
- Parent `Cuc.doorWork` → push CucDbvn (auth gate `next=/cuc/dbvn`)
- Deep link `/cuc/dbvn` · loginNextPath consume after markLoggedIn
- Sibling rows → toast slug (pending_confirm · GAP-MOB-ACT-06)
- viewChip → Me role-gate (cấm enqueue web-rmms-role-gate)
- Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** **PASS**
- UI review frame 390×844 Must=0 · no watermark/Gói

## Files

- `CucDbvnView.swift` · `CucDbvnViewModel.swift` · `CucDbvnUiState.swift`
- Wire: `CucViewModel` · `AppRouter` · `FeatureDeepLink` · `SessionController`

## Debt

- Hero dùng gradient decorative (asset `bg-home-hq.jpg` chưa có trong xcassets) — parity visual OK · map:none
- 6 sibling hubs chưa ship body

## Gates

| Gate | Result |
|------|--------|
| xcodegen | PASS |
| xcodebuild iPhone 17 Pro Max | PASS |
| BFF write | N/A (none) · `dotnet build` Mobile.Bff PASS (gate) |
