# Dev — Implement — cham-cong-day (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> task `task_a2234462` · T-DAY-IOS-01..03 · 2026-11-20T02:20:00.000Z  
> dest **iPhone 17 Pro** · Step 4b **SKIP** · **cấm** mfeStdUrl

| | |
|--|--|
| Feature | `cham-cong-day` |
| Title | [Mobile] Chi tiết ngày công |
| Role | `dev` · `/agent-dev-ios` |
| changeScope | `new_page` · RO summary+logs |
| packKind | `list` · BY-URL `/cham-cong/day/:key` |
| xcodegen + build | **PASS** · `LinmRmms` · `iPhone 17 Pro` |
| Kit | `LinmTopBar` (chevron+«Chấm công») · Text hero 28 · `LinmBadge` · `LinmListRow` · `LinmSectionLabel` · `EmptyChromeView` · Toast · shell `LinmTabBar` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-DAY-IOS-01 | **done** | `#sc-attendance-day` · TopBar · hero/badge · summary 3 rows · route_a push/pop hub |
| T-DAY-IOS-02 | **done** | GET `patrol/attendance-logs` · client `dayKey` · empty Nghỉ · fail empty+toast · **cấm** demoDays |
| T-DAY-IOS-03 | **done** | logRows → push `AttendanceLogView` + live `Id` · **cấm** fake UUID nav · E2E ids |

## Layers

| Layer | Paths |
|-------|-------|
| Presentation | `Presentation/Features/AttendanceDay/AttendanceDayView.swift` · `AttendanceDayViewModel.swift` · `AttendanceDayUiState.swift` · `App/AppRouter.swift` |
| Domain | `Domain/Entities/AttendanceDayDetailModels.swift` · `Domain/UseCases/AttendanceDayUseCases.swift` · `FetchAttendanceDayUseCase` · `AttendanceDayDtoMapper` · `AttendanceDayNav` |
| Data | reuse `AttendanceRepositoryImpl.fetchLogs` · GET `patrol/attendance-logs` |
| DI | `App/AppContainer.swift` · `fetchAttendanceDayUseCase` |
| Copy | `LinmCopy` `attendance.day.*` |

## IA / API

- route_a: hub `#sc-attendance` 7-day row → push `#sc-attendance-day` + `dayKey`+`dayTitle` · Back «Chấm công» pop.
- Appear GET list + client filter `dayKey` · bind hero/badge/range/route/count/logs (real-data §B).
- count=0 → `EmptyChromeView` · badge Nghỉ · hide sectionLogs.
- GET fail → empty detail + toast · screen vẫn mở · **cấm** demoDays / invent path.
- Tap log → `navigationDestination(item: $attendanceLogId)` → `#sc-attendance-log` + live Guid · empty id → toast · **cấm** fake UUID GET.
- 403 / thiếu dayKey → toast · back hub.
- E2E: `sc-attendance-day` · `btn-att-day-back` · `attendance-day-hero|badge|range|route|count|empty|section-logs|log-*`.

## /dev-ui-review (compact)

| Zone | Kit | Parity |
|------|-----|--------|
| TopBar | LinmTopBar chevron+text | PASS |
| dayHero 28 bold | Text | PASS |
| dayBadge | LinmBadge ok/idle/warn | PASS |
| summary 3 ListRow | LinmListRow | PASS |
| sectionLogs / logRows | LinmSectionLabel + ListRow chevron | PASS |
| emptyDay | EmptyChromeView | PASS |
| filter/export/sheet | none | PASS |

## VERIFY GATE

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

**BUILD SUCCEEDED** · 2026-11-20T02:18:44Z · Mobile.Bff `dotnet build` **PASS**.

## Debt

- Sibling `cham-cong-log` / `cham-cong-report` full pack = separate features (nav wired; **cấm** start here).
- CTX `cham-cong-day.md` MISSING → peer `attendance-day.md` (non-blocking).
- Step 4b / T-BE **n/a** (SA: BFF catch-all reuse).

<!-- Version meta: skillId=agent-dev-ios skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=rechecked contentHash=sha256:cham-cong-day-dev-ios-20261120 taskId=task_a2234462 -->
