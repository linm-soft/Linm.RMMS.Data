# Dev — Implement iOS — giam-sat-tk-gs-td

> Status: **done** · 2026-11-20 · task `task_99d3ca6e` · `/agent-dev-ios`

| | |
|--|--|
| Feature | `giam-sat-tk-gs-td` |
| Screen | `#sc-giam-sat-tk-gs-td` · `SuperviseRoadJournalView` |
| BY-URL | `/giam-sat/tk-gs-td` |
| API | `GET patrol/check-ins?patrolType=Tuần đường&pageSize=500&sort=asc` · `POST …/receiver-sign` · `POST …/clear` |
| Build | xcodegen + xcodebuild iPhone 17 Pro OS=26.2 **PASS** |

## Decisions

- Dedicated journal (≠ `SuperviseRoadView` list+map) · chat↔card · filter from/to · group person client · summary · sign sheet.
- Bulk load pageSize **500** × ≤3 · patrolType lock · default from/to = today.
- Row tap → toast detail sibling pending (`giam-sat-tk-gs-td-detail`).
- Step 4b BE ADD receiver-sign + Receiver* migration · BFF catch-all **no change**.
- **Cấm** map · invent API · ERP.* · mfeStdUrl · e2e ở Dev.

## Files

- `Presentation/Features/SuperviseRoadJournal/SuperviseRoadJournalView.swift`
- `Presentation/Features/SuperviseRoadJournal/SuperviseRoadJournalViewModel.swift`
- `Presentation/Features/SuperviseRoadJournal/SuperviseRoadJournalUiState.swift`
- `Presentation/Features/SuperviseRoadJournal/SuperviseRoadJournalSignSheet.swift`
- `Domain/Entities/SuperviseModels.swift` · receiver* · `SuperviseRoadJournalDefaults`
- `Domain/Repositories/SuperviseRepository.swift` · UseCases sign/clear
- `Data/Dto/PatrolDto.swift` · `SuperviseDto.swift` · `SuperviseRepositoryImpl.swift`
- `App/FeatureDeepLink.swift` · `AppRouter.swift` · `AppContainer.swift`
- `Presentation/Shared/LinmCopy.swift`

## BE (Step 4b · same turn)

- `PatrolCheckInsController` POST `receiver-sign` / `receiver-sign/clear`
- Entity/DTO/MapCheckIn Receiver* · migration `20261120100000_Schema_PatrolCheckInReceiverSign`
- BE `dotnet build` **PASS** · BFF **PASS** (proxy reuse)

## Tasks

| id | status |
|----|--------|
| T-GSTJ-BE-SIGN | **done** |
| T-GSTJ-IOS-LIST | **done** |
| T-GSTJ-FILTER | **done** |
| T-GSTJ-SIGN-UI | **done** |
| T-GSTJ-NAV | **done** (detail stub toast) |
| T-GSTJ-QA | queued |

## Debt

- Detail sibling `giam-sat-tk-gs-td-detail` pending_confirm
- Signature pad does not redraw stored PNG strokes (re-sign OK)
- Kit promote ThreadBubble / RichCard / Summary
