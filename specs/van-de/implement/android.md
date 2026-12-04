# Implement — van-de (Android)

| Field | Value |
|-------|-------|
| feature | `van-de` |
| platform | Android · Compose |
| changeScope | `new_page` DELTA · reuse `incidentlist/*` · **cấm** fork `VanDe/` |
| status | **done** |
| taskId | `task_dad481ae` |
| contentHash | `sha256:van-de-dev-and-20261120` |
| contentHashPrior | `sha256:van-de-tl-task-20261120` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-20T00:55:00.000Z` |

## DoD map

| Task | Result |
|------|--------|
| T-VD-AND-01 | `testTag("sc-van-de")` · TopBar dual trailing · segment · deep link `/van-de` → `MainTab.Incident` |
| T-VD-AND-02 | `filter.sheet` + chips + orgBand · Apply → GET query · road-routes typeahead |
| T-VD-AND-03 | Cards + HasGps · empty/error toast · **cấm** mock / AlertDialog |
| T-VD-AND-04 | FAB/create · banner Vis · card detail · map peer · checklist toast P1 · assembleDebug PASS |

## Files

- `presentation/feature/incidentlist/IncidentList{Screen,ViewModel,UiState}.kt`
- `domain/model/IncidentListModels.kt` · `FetchIncidentsUseCase` · `IncidentRepository(+Impl)`
- `data/remote/ApiService.kt` · `IncidentListDto.kt` · `FeatureDeepLink` · `MainActivity` / `AppNavHost` / `MainTabScreen`
- `presentation/copy/LinmCopy.kt`

## API

Same dual as iOS — `GET incident/incidents` (+ filter) · `GET integration/road-routes/search`.

## VERIFY

```
./gradlew :app:assembleDebug · **BUILD SUCCESSFUL**
dotnet build (Mobile.Bff) · **Build succeeded** (0 warn / 0 err)
```

## Debt / notes

- Checklist = toast P1 · siblings pending_confirm
- Step 4b SKIP · no invent van-de BFF path
