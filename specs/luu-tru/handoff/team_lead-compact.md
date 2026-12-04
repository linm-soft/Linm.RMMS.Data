# Handoff compact — team_lead

schemaVersion: 1
feature: luu-tru
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T19:05:00.000+07:00
contentHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
analyHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
taskId: task_80db1362
autoApprove: ON
route_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page · `/luu-tru` · alias `/offline` same surface
- formPattern: phone list · segment local · **không** Kind B FilterBar/Export
- route_confirm: approve · route_a · entry homeTile/meOffline/patrolQuick · back pop
- sync DoD: checkIn → POST check-ins · incident+body → POST incidents · 2xx-only clear · thiếu body = keep
- offline-batch: optional receipt after OK · RecordCount=ok · **không** apply DB
- store: peer `linm.offline.queue.v1` · sessionId+wire dual · **cấm** GET queue · **cấm** fork DTO
- mfe/be: native_dual · BFF proxy live · Step 4b N/A · **cấm** ERP.* · **cấm** mfeStdUrl
- T-IOS-LT + T-AND-LT = ready · T-BE-API/MIG + T-BFF = n/a · T-KIT = n/a
- peer: patrol-offline / web-rmms-offline reuse · **cấm** overwrite peer analy
- next: /agent-dev-ios rồi /agent-dev-android · QA queued `/agent-qa*` · GAP-PKT-ROLE-01 stop

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Trang Chủ | BackButton | pop |
| title | Dữ liệu lưu trữ | NavTitle | offline.title |
| syncBtn | Đồng bộ | TextButton | #btn-sync replay |
| segCheckIn / segIncident | Segment 0/1 | Segment | local filter |
| offlineBanner | Tín hiệu yếu… | Banner | ẩn empty |
| card.* | title·location·Chờ gửi | Card+Badge | display |
| empty / guestGate | EmptyChrome | Empty+CTA | guest |
| toast.* | ok/partial/fail/offline | Toast | **cấm** alert |
| payload.* | sessionId+wire | Hidden | enqueue |

## Screens / zones (ids only)
- DES-MOB-PAT-OFFLINE `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty · guestGate
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/ios/index.html#sc-luu-tru
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/android/index.html#sc-luu-tru
- peerStdUrl=— · Pattern=List · FormMode=none

## API / tasks (ids only)
- FormMode↔API: local list · POST check-ins · POST incidents (P2 body) · optional offline-batch receipt
- BFF: proxy only · **cấm** invent GET queue
- Tasks: T-IOS-LT ready · T-AND-LT ready · T-BE/T-BFF n/a · T-QA-LT pending
- AC: AC-D-01..11 · AC-T-01 · AC-F-01..09
- OUT: invent GET · clear-all · ERP · FilterBar/Export · mfeStdUrl · e2e@TL · Step 4b

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/task/luu-tru.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/po/requirement.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/STATUS.md
