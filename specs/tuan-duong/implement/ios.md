# Dev — Implement iOS — tuan-duong

| Field | Value |
|-------|-------|
| feature | `tuan-duong` |
| packKind | `hub` |
| role | `dev` · `/agent-dev-ios` |
| status | **done** |
| taskId | `task_e8fe13f2` |
| peer | cite `patrol-home` · adapt in-place · **cấm** fork / invent TuanDuongController |
| route | `/tuan-duong` · alias `/field/tuan-duong` → Field tab `#sc-tuan-duong` |
| Step 4b | **SKIP** · reuse Live patrol APIs |
| updatedAt | `2026-11-20T05:15:00.000Z` |

## DoD closed

| Task | Result |
|------|--------|
| T-TD-IOS-01 | Shell `#sc-tuan-duong` · LargeTitle · Segment · zones · route_a + `/field/tuan-duong` |
| T-TD-IOS-02 | Appear parallel GET sessions + check-ins (today) + start-options · empty live-only · toast load/checkIn |
| T-TD-IOS-03 | startOptions row → POST begin-shift · offline block+toast · GPS pin không block load · refresh GET |
| T-TD-IOS-04 | Nav matrix · staff `qlHat` only · sibling toast/stub · xcodegen + xcodebuild **PASS** |

## Surfaces

| Path | Notes |
|------|-------|
| `Presentation/Features/PatrolHome/*` | Hub UI + VM · a11y `sc-tuan-duong` |
| `Domain/Repositories/PatrolRepository.swift` | `fetchSessions` audience/search/from/to |
| `Data/Repositories/PatrolRepositoryImpl.swift` | query bind |
| `Domain/UseCases/PatrolHomeUseCases.swift` | audience params |
| `App/FeatureDeepLink.swift` | `/field/tuan-duong` alias |
| `App/AppRouter.swift` | wire history/startOptions/auth/roleGate |
| `Presentation/Shared/LinmCopy.swift` | start/staff/checkInFail strings |

## APIs (App→Bff)

- GET `patrol/sessions` audience=`self` \| `staff`
- GET `patrol/check-ins` todayIct
- GET `patrol/sessions/start-options`
- POST `patrol/sessions` begin-shift (online only on hub)

## Build

```bash
xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
# → BUILD SUCCEEDED
```

## Gaps closed

GAP-MOB-TD-HUB-01..05 · e2eQa queued QA only · **cấm** mfeStdUrl
