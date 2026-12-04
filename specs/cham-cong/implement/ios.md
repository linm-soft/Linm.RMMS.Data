# Dev — Implement — cham-cong (iOS)

> Status: **confirmed** · `/agent-dev-ios` · task `task_0223603c` · 2026-11-19T17:15:45.000Z  
> dest **iPhone 17 Pro** · Step 4b **SKIP** · **cấm** mfeStdUrl

| | |
|--|--|
| Feature | `cham-cong` |
| Title | [Mobile] Chấm công hub |
| Role | `dev` · `/agent-dev-ios` |
| changeScope | `new_page` · hub ATT-01 |
| packKind | `hub` |
| xcodegen + build | **PASS** · `LinmRmms` · `iPhone 17 Pro` |
| Kit | `LinmLargeTitle` · `LinmSegment` · `LinmHeroCard`/`LinmHeroAction` · `LinmSectionLabel` · `LinmListRow` · `LinmBusyOverlay` · `GpsDenyModal` · Toast |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-CC-IOS-01 | **done** | Shell `#sc-attendance` · LargeTitle · Segment · route_a push/pop |
| T-CC-IOS-02 | **done** | GET `patrol/attendance-logs` · hero today · 7-day · empty live-only · loadFail toast |
| T-CC-IOS-03 | **done** | POST Pattern B · GPS · GpsDenyModal · offline toast · TZ UTC write |
| T-CC-IOS-04 | **done** | Báo cáo / day push stubs · dual toast · this doc · build PASS |

## Layers

| Layer | Paths |
|-------|-------|
| Presentation | `Presentation/Features/Attendance/AttendanceView.swift` · `AttendanceViewModel.swift` · `PatrolHome/*` · `App/AppRouter.swift` |
| Domain | `Domain/UseCases/AttendanceUseCases.swift` · `Domain/Entities/AttendanceModels.swift` |
| Data | `Data/Repositories/AttendanceRepositoryImpl.swift` · GET/POST `patrol/attendance-logs` |
| Shared | `Presentation/Shared/GpsDenyModal.swift` · `LinmCopy` `attendance.*` |

## IA / API

- route_a: Field → `#sc-patrol-home` seg **Chấm công** → push `#sc-attendance` · seg **Tuần đường** pop.
- GET page/pageSize → hero + 7-day aggregate · fail → toast `attendance.toast.loadFail` · **cấm** demoDays.
- Chấm vào → GPS usable → POST 2xx · deny → `GpsDenyModal` DES-MOB-GPS-DENY · **cấm** toast `patrol.map.locDeny`.
- Báo cáo → push report · day row → push day (sibling stubs).
- E2E ids: `sc-attendance` · `att-segment` · `att-hero` · `att-day-*` · `modal-gps-deny`.

## VERIFY GATE

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

**BUILD SUCCEEDED** · 2026-11-19T17:15:45.000Z

## Debt

- Sibling report/day/log full pack = `pending_confirm` (nav stubs only here).
- CTX `cham-cong.md` MISSING — peer `attendance.md` (non-blocking).
