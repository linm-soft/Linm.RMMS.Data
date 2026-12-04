# Handoff compact — dev

schemaVersion: 1
feature: luu-tru
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T19:20:00.000+07:00
contentHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
analyHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
taskId: task_034ba7fb
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e@dev)

## Decisions
- changeScope: new_page · `/luu-tru` · alias `/offline` · peer PatrolOffline reuse · **cấm** fork DTO/store
- formPattern: phone list · segment local · **không** Kind B FilterBar/Export
- sync DoD: checkIn → POST check-ins · incident+body → POST incidents · 2xx-only clear · thiếu body = keep
- offline-batch: optional receipt after OK · RecordCount=ok · **không** apply DB
- store: peer `linm.offline.queue.v1` (iOS) / v2+migrate (Android) · **cấm** GET queue
- entry: homeTile · meOffline · patrolQuick · BY-URL · guestGate
- mfe/be: native_dual · BFF proxy live · Step 4b **N/A** · **cấm** ERP.* · **cấm** mfeStdUrl
- VERIFY: iOS xcodegen+iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- next: `/agent-qa*` only · GAP-PKT-ROLE-01 stop

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Trang Chủ | BackButton | pop |
| title | Dữ liệu lưu trữ | NavTitle | offline.title |
| syncBtn | Đồng bộ | TextButton | #btn-sync · hide guest |
| segCheckIn / segIncident | Segment 0/1 | Segment | local filter |
| offlineBanner | Tín hiệu yếu… | Banner | ẩn empty |
| card.* | title·location·Chờ gửi | Card+Badge | display |
| empty / guestGate | EmptyChrome | Empty+CTA | guest → login |
| toast.* | ok/fail | Toast | **cấm** alert |
| payload.* | sessionId+wire | Hidden | enqueue |

## Screens / zones (ids only)
- DES-MOB-PAT-OFFLINE `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty · guestGate
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/ios/index.html#sc-luu-tru
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/android/index.html#sc-luu-tru
- mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: local list · POST check-ins · POST incidents (P2) · optional offline-batch
- BFF: proxy only · App base `{BffBase}/mobile-bff/api/v1`
- Tasks: T-IOS-LT done · T-AND-LT done · T-BE/T-BFF n/a · T-QA-LT pending
- AC: AC-D-01..11 · AC-T-01 · AC-F-01..09
- OUT: invent GET · clear-all · ERP · FilterBar/Export · mfeStdUrl · e2e@dev · Step 4b

## UNCLEAR
- none

## Debt
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/STATUS.md
