# Implement — van-de (iOS)

| Field | Value |
|-------|-------|
| feature | `van-de` |
| platform | iOS · SwiftUI |
| changeScope | `new_page` DELTA · reuse `IncidentList/*` · **cấm** fork `VanDe/` |
| status | **done** |
| taskId | `task_dad481ae` |
| contentHash | `sha256:van-de-dev-ios-20261120` |
| contentHashPrior | `sha256:van-de-tl-task-20261120` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-20T00:55:00.000Z` |

## DoD map

| Task | Result |
|------|--------|
| T-VD-IOS-01 | `#sc-van-de` · title Quản lý vấn đề · segment list/map · back Home · deep link `/van-de` → tab Incident |
| T-VD-IOS-02 | `filter.sheet` + chips status/severity + orgBand · Apply → GET query · road-routes typeahead · persist in-session |
| T-VD-IOS-03 | Cards bind IncidentDto (+ HasGps) · empty/error toast · **cấm** mock |
| T-VD-IOS-04 | FAB/create · banner Vis · card detail · map peer · checklist toast P1 · build PASS |

## Files

- `Presentation/Features/IncidentList/IncidentList{View,ViewModel,UiState}.swift`
- `Domain/Entities/IncidentListModels.swift` · `FetchIncidentsUseCase` · `IncidentRepository(+Impl)`
- `Data/Dto/IncidentListDto.swift` · `App/FeatureDeepLink.swift` · `LinmCopy.swift`

## API

- `GET incident/incidents?page&pageSize&search&status&severity&incidentType&routeName&fromDate&toDate&group`
- `GET integration/road-routes/search` (filter typeahead)
- OUT: invent `api/v1/van-de` · ERP.* · export · POST on list slug

## VERIFY

```
xcodegen generate · PASS
xcodebuild … -destination 'platform=iOS Simulator,name=iPhone 17 Pro' · **BUILD SUCCEEDED**
```

## Debt / notes

- Checklist trailing = toast P1 (`van-de-checklist` pending_confirm)
- Create/detail/chat/vis keep peer Incident* screens (shipped) — không invent sibling packs
- Step 4b SKIP · BFF catch-all reuse
