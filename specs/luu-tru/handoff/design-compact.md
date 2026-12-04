# Handoff compact — design

schemaVersion: 1
feature: luu-tru
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T12:05:00.000Z
taskId: task_5d78d0e0
slash: /agent-design-mobile
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
analyHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
hashSkip: yes

## Decisions
- changeScope: new_page · route `/luu-tru` · alias `/offline` · peer chrome reuse
- formPattern: phone list · segment local · **không** Kind B FilterBar/Export
- sync: replay checkIn → POST check-ins · incident+body → POST incidents · 2xx-only clear
- offline-batch: optional receipt after OK · RecordCount = apply 2xx
- design_confirm: approve (autoApprove=ON)
- peerStdUrl=— · **cấm** mfeStdUrl · **cấm** re-scan demo
- mfe/be: native_dual · BFF proxy · **cấm** ERP.* · **cấm** invent GET queue
- Step 4b: N/A
- open questions: none (incident P2: body → POST · thiếu = keep)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Trang Chủ | BackButton | pop |
| title | Dữ liệu lưu trữ | NavTitle | offline.title |
| syncBtn | Đồng bộ | TextButton | replay · #btn-sync |
| segCheckIn / segIncident | Segment 0/1 | Segment | local filter |
| offlineBanner | Tín hiệu yếu… | Banner | ẩn empty |
| card.* | title·location·Chờ gửi | Card+Badge | display |
| empty / guestGate | EmptyChrome | Empty+CTA | guest |
| toast.* | ok/partial/fail/offline | Toast | **cấm** alert |
| payload.* | sessionId+wire | Hidden | enqueue |

## Screens / zones (ids only)
- DES-MOB-PAT-OFFLINE `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/ios/index.html#sc-luu-tru
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/android/index.html#sc-luu-tru
- peerStdUrl=— · Pattern=List · FormMode=none

## API / tasks (ids only)
- POST patrol/sessions/{sessionId}/check-ins (primary)
- POST incident/incidents (P2 when body)
- POST integration/sync/offline-batch (receipt)
- next: /agent-sa-mobile · GAP-PKT-ROLE-01
- OUT: invent GET · CRUD · ERP · Export · re-scan · e2e

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/html-to-native-map.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/android/index.html
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/STATUS.md
