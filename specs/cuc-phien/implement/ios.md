# Dev — Implement — cuc-phien (iOS)

| | |
|--|--|
| Feature | `cuc-phien` |
| Title | [Mobile] Tuần kiểm — danh sách phiên |
| Role | `dev` · `/agent-dev-ios` |
| Status | **done** |
| taskId | `task_80c64d35` |
| updatedAt | `2026-11-18T16:12:58.000Z` |

## Surface

| Zone | Kit / impl |
|------|------------|
| `#sc-cuc-phien` | `CucPhienView` |
| TopBar | `LinmTopBar` · title LOOKUP `cuc.phien.title` · back |
| FILTER | Text strip Khu · Từ · Đến · label 13 / value ≥16 · RO |
| ROW | `LinmListRow` · title `code\|\|route` · meta `route · plannedDate` |
| EMPTY | `EmptyChromeView` · `cuc.phien.empty` |
| ERROR | Text + `LinmSecondaryButton` · retry same GET |

## API

| Mode | Path | Query |
|------|------|-------|
| list / retry | `GET patrol/sessions` | `patrolType=Tuần kiểm` · `zoneOrgCode` · `fromDate` · `toDate` · `pageSize=500` · max 20 pages |
| missing query | — | error UI · **không** GET |

BFF: `mobile-bff/api/v1/patrol/sessions` proxy · **cấm ERP.*** · Step 4b N/A.

## Nav

- Deep link `/cuc/phien?zone&from&to` → `FeatureDeepLink.cucPhienQuery` → `showCucPhien`
- Auth required · `openLogin(nextPath:)` khi guest
- Back → pop · hub `cuc-van-hanh` (sibling) chưa ship — entry = deep link P1

## Files

- `Presentation/Features/CucPhien/{CucPhienView,ViewModel,UiState}.swift`
- `Domain/Entities/CucPhienModels.swift` · `FetchCucInspectSessionsUseCase.swift`
- `PatrolRepository.fetchInspectSessions` · `PatrolDtoMapper.cucPhienRow`
- `AppRouter` · `FeatureDeepLink` · `AppContainer` · `LinmCopy`

## Build

| Gate | Result |
|------|--------|
| `xcodegen generate` | **PASS** |
| `xcodebuild` dest **iPhone 17 Pro** | **PASS** |
| BFF `dotnet build` | **PASS** (no BFF code change) |

## Debt

- Hub `cuc-van-hanh` tile inspect → push chưa wire (hub draft) — deep link sẵn
- status / coveragePercent **OUT** P1 (web parity)
- Row tap no-op · sibling detail/mở đợt/sổ **cấm**
