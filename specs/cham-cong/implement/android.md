# Dev — Implement — cham-cong (Android)

> Status: **confirmed** · `/agent-dev-android` · task `task_0223603c` · 2026-11-19T17:15:45.000Z  
> Step 4b **SKIP** · **cấm** mfeStdUrl · dual parity iOS

| | |
|--|--|
| Feature | `cham-cong` |
| Title | [Mobile] Chấm công hub |
| Role | `dev` · `/agent-dev-android` |
| changeScope | `new_page` · hub ATT-01 |
| packKind | `hub` |
| assembleDebug | **PASS** |
| Kit | `LinmLargeTitle` · `LinmSegment` · `LinmHeroCard`/`LinmHeroAction` · `LinmSectionLabel` · `LinmListRow` · `LinmBusyOverlay` · `GpsDenyDialog` · Toast |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-CC-AND-01 | **done** | Shell · MainTab `attendance` · patrol seg route_a |
| T-CC-AND-02 | **done** | GET · hero · 7-day · empty live-only · loadFail toast |
| T-CC-AND-03 | **done** | POST + `rememberAskLocationPermission` · GpsDenyDialog · **cấm** locDeny toast |
| T-CC-AND-04 | **done** | report/day nav stubs · this doc · assembleDebug PASS |

## Layers

| Layer | Paths |
|-------|-------|
| Presentation | `.../feature/attendance/AttendanceScreen.kt` · `AttendanceViewModel.kt` · `AttendanceUiState.kt` · `patrolhome/*` · `MainTabScreen.kt` |
| Domain | `.../domain/usecase/AttendanceUseCases.kt` · `.../domain/model/AttendanceModels.kt` |
| Data | `AttendanceRepositoryImpl.kt` · `ApiService` GET/POST `patrol/attendance-logs` |
| Shared | `GpsDenyDialog.kt` · `rememberAskLocationPermission` · `LinmCopy` `attendance.*` |

## IA / API

- route_a: Field → `patrol-home` seg **Chấm công** → `navigate("attendance")` · seg 0 pop.
- GET → hero + 7-day · fail → `attendance.toast.loadFail` · **cấm** demoDays.
- Chấm vào → OS permission → GPS → POST · deny → GpsDenyDialog · offline toast.
- Báo cáo → `attendance-report` · day → `attendance-day/{key}/{title}`.
- testTag: `sc-attendance` · `att-segment` · `att-hero` · `att-day-*`.

## VERIFY GATE

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

**BUILD SUCCESSFUL** · 2026-11-19T17:15:45.000Z  
BFF `dotnet build` **PASS** (catch-all · Step 4b SKIP).

## Debt

- Sibling report/day/log full = `pending_confirm`.
- iPad / tablet smoke DEFER.
