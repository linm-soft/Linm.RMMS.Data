# Dev — Implement — cham-cong-day (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> task `task_a2234462` · T-DAY-AND-01..03 · 2026-11-20T02:20:00.000Z  
> emulator assembleDebug · Step 4b **SKIP** · **cấm** mfeStdUrl

| | |
|--|--|
| Feature | `cham-cong-day` |
| Title | [Mobile] Chi tiết ngày công |
| Role | `dev` · `/agent-dev-android` |
| changeScope | `new_page` · RO summary+logs |
| packKind | `list` · BY-URL `/cham-cong/day/:key` |
| assembleDebug | **PASS** · `:app:assembleDebug` |
| Kit | `LinmTopBar` (icon-only back) · Text hero 24 · `LinmBadge` · `LinmListRow` · `LinmSectionLabel` · `EmptyChrome` · Toast · shell tab |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-DAY-AND-01 | **done** | `#sc-attendance-day` · TopBar · hero/badge · summary 3 rows · Nav `attendance-day/{dayKey}/{dayTitle}` |
| T-DAY-AND-02 | **done** | GET `patrol/attendance-logs` · client `dayKey` · empty Nghỉ · fail empty+toast · **cấm** demoDays |
| T-DAY-AND-03 | **done** | logRows → `attendance-log/{id}` live Guid · **cấm** fake UUID nav · testTags |

## Layers

| Layer | Paths |
|-------|-------|
| Presentation | `presentation/feature/attendanceday/AttendanceDayScreen.kt` · `AttendanceDayViewModel.kt` · `AttendanceDayUiState.kt` · `MainTabScreen.kt` |
| Domain | `domain/model/AttendanceDayDetailModels.kt` · `domain/usecase/FetchAttendanceDayUseCase.kt` |
| Data | `data/mapper/AttendanceDayDtoMapper.kt` · reuse `AttendanceRepositoryImpl.fetchLogs` |
| API | `ApiService` GET `patrol/attendance-logs` |
| Copy | `LinmCopy` `attendance.day.*` |

## IA / API

- route_a: hub `attendance` / report → navigate `attendance-day/{key}/{title}` · Back pop.
- Appear GET list + client filter `dayKey` · bind hero/badge/range/route/count/logs.
- count=0 → `EmptyChrome` · badge Nghỉ · hide sectionLogs.
- GET fail → empty + toast · **cấm** demoDays / invent path.
- Tap log → `attendance-log/{encodedId}` · empty id → toast · **cấm** fake UUID GET.
- 403 / thiếu dayKey → toast · back.
- E2E tags: `sc-attendance-day` · `btn-att-day-back` · `attendance-day-*`.

## /dev-ui-review (compact)

| Zone | Kit | Parity |
|------|-----|--------|
| TopBar icon-only | LinmTopBar ArrowBack | PASS |
| dayHero 24 bold | Text | PASS |
| dayBadge | LinmBadge | PASS |
| summary 3 ListRow | LinmListRow | PASS |
| sectionLogs / logRows | LinmSectionLabel + ListRow | PASS |
| emptyDay | EmptyChrome | PASS |
| filter/export/sheet | none | PASS |

## VERIFY GATE

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

**BUILD SUCCESSFUL** · 2026-11-20T02:18:30Z · Mobile.Bff `dotnet build` **PASS**.

## Debt

- Sibling log/report full pack = separate features (nav wired).
- CTX alias peer `attendance-day.md` (non-blocking).
- Step 4b / T-BE **n/a**.

<!-- Version meta: skillId=agent-dev-android skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=rechecked contentHash=sha256:cham-cong-day-dev-and-20261120 taskId=task_a2234462 -->
