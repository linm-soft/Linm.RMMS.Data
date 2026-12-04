# Implement — iOS — giam-sat

| Field | Value |
|-------|-------|
| feature | `giam-sat` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| taskId | `task_d4f64196` |
| changeScope | `new_page` |
| route_confirm | `route_a` |
| updatedAt | `2026-11-20T03:59:10.000Z` |
| build | **PASS** · `xcodegen generate` · `xcodebuild` dest **iPhone 17 Pro** |

## Delivered

| Task | Result |
|------|--------|
| T-GS-IOS-LIST | `#sc-giam-sat` · TopBar · Segment · Summary Khu/VP/Phòng · rich cards · loadMore · empty/error/retry/guest |
| T-GS-FILTER | Sheet search · route · from/to · live GET reload · group drill |
| T-GS-NAV | Seg map → ban-do · card → detail stub · deep link `/giam-sat` + seed `?group&from&to` · guest→login |

## Bind

- `GET patrol/check-ins` · pageSize 20 · search/route/from/to/group/page · Summary · HasMore · PhotoLocalIds count
- **cấm** POST · invent giam-sat · ERP.* · mfeStdUrl · fake cards

## Paths

- `Presentation/Features/Supervise/*`
- `Domain/Entities/SuperviseModels.swift` · `SuperviseUseCases` · `SuperviseRepository*`
- `Data/Dto/SuperviseDto.swift` · `PatrolDto` weather/issue optional
- `App/FeatureDeepLink.swift` · `AppRouter.openGiamSat`

## VERIFY

```
xcodegen generate → OK
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build → ** BUILD SUCCEEDED **
```

## Debt

- Rich card thumbs = placeholder + photo count (FileService hydrate deferred · BanDo already hydrates)
- weather/issueFlag optional on BE wire — show «—» when absent
- kit `LinmRichCheckinCard` / `SummaryCell` = feature composition (`kit_missing_confirm=implement_kit`)

<!-- Version meta: skillId=agent-dev-ios skillVersion=2026.11.18.1 feature=giam-sat -->
