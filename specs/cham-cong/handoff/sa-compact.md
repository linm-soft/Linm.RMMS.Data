# Handoff compact — sa

schemaVersion: 1
feature: cham-cong
packKind: hub
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:20:00.000Z
taskId: task_1fad6f07
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:cham-cong-sa-sol-20261120
bffContentHash: sha256:cham-cong-mobile-bff-20261119
priorDesignHash: sha256:cham-cong-mobile-design-20261120

## Decisions
- changeScope: new_page (hub Chấm công · **cấm** typed CRUD / ERP.* / Excel)
- formPattern: hero check-in GPS + 7-day list · Pattern B CTA
- domain: Patrol · reuse `patrol/attendance-logs` · BFF catch-all · Step 4b SKIP
- thisAction: Hub only · GET+POST · GET{id} sibling only · **không** gộp report/day/log
- mfe / be: native · **cấm** mfeStdUrl · App→Mobile.Bff only
- empty: live-only [] / hero «—» · **cấm** demoDays
- offline: block POST + toast · **cấm** invent queue
- GPS: required on submit · GpsDenyModal · **cấm** fake
- filter: none · export: none · demo: N/A
- gates: TZ display-local/write-UTC · XCO forward-only · SHARE n/a
- siblings: cham-cong-report · cham-cong-day · cham-cong-log (pending_confirm · cấm start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| largeTitle | Chấm công | LargeTitle | hub |
| segPatrol/segAtt | Tuần đường / Chấm công | Segment | idx 0 pop · 1 owner |
| hero | status + GPS meta | HeroCard | GET today |
| checkIn | Chấm vào | Button primary | POST + GPS · Pattern B |
| report | Báo cáo | Button ghost | → cham-cong-report |
| section7d | 7 ngày gần đây | SectionLabel | |
| dayRows | day · time · badge | ListRow | GET aggregate · → day |
| gpsDeny | GpsDenyModal | Modal | no POST |

## Screens / zones (ids only)
- ATT-01 / `#sc-attendance` · DES-MOB-ATT · data-feature=web-rmms-attendance
- DES-MOB-GPS-DENY · gpsDeny
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET patrol/attendance-logs
- API-02 POST patrol/attendance-logs (CreateAttendanceLogRequest)
- API-03 GET patrol/attendance-logs/{id} (sibling only)
- OUT: invent /attendance/report|zones|validate · ERP.* · Excel · Face-NFC · supervise
- T-CC-IOS-01..04 · T-CC-AND-01..04 · T-CC-QA-01 · T-BE n/a
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/STATUS.md
