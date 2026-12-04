# Implement — Android — giam-sat

| Field | Value |
|-------|-------|
| feature | `giam-sat` |
| role | `dev` · `/agent-dev-android` |
| status | **done** |
| taskId | `task_d4f64196` |
| changeScope | `new_page` |
| route_confirm | `route_a` |
| updatedAt | `2026-11-20T03:59:10.000Z` |
| build | **PASS** · `./gradlew :app:assembleDebug` |

## Delivered

| Task | Result |
|------|--------|
| T-GS-AND-LIST | `#sc-giam-sat` Compose · TopBar · Segment · Summary · rich cards · loadMore · empty/error/retry/guest |
| T-GS-FILTER | Sheet search · route · from/to · `group` query · live reload |
| T-GS-NAV | Seg map → `giam-sat/ban-do` · card → detail · deep link `/giam-sat` + seed · guest→login |

## Bind

- `ApiService.searchCheckIns` + `group` · Summary DTO · HasMore append · PhotoLocalIds count
- **cấm** POST · invent giam-sat · ERP.* · mfeStdUrl · fake cards

## Paths

- `presentation/feature/supervise/*`
- `domain/model/SuperviseModels.kt` · `SuperviseUseCases` · `SuperviseRepository*`
- `data/remote/PatrolCheckInDto.kt` · `SuperviseDtoMapper` · `ApiService`
- `FeatureDeepLink` · `MainActivity` · `AppNavHost` · `MainTabScreen`

## VERIFY

```
./gradlew :app:assembleDebug → BUILD SUCCESSFUL
dotnet build (Mobile.Bff) → Build succeeded (proxy only · Step 4b N/A)
```

## Debt

- Same as iOS: thumb hydrate deferred · weather/issue optional · kit names = feature composition

<!-- Version meta: skillId=agent-dev-android skillVersion=2026.11.18.1 feature=giam-sat -->
