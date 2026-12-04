# Handoff compact — team_lead

schemaVersion: 1
feature: cham-cong
packKind: hub
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T17:10:00.000Z
taskId: task_184ccf43
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:cham-cong-tl-task-20261120
priorDesignHash: sha256:cham-cong-mobile-design-20261120
priorSaHash: sha256:cham-cong-sa-sol-20261120
bffContentHash: sha256:cham-cong-mobile-bff-20261119

## Decisions
- changeScope: new_page (hub Chấm công · **cấm** typed CRUD / ERP.* / Excel)
- formPattern: hero check-in GPS + 7-day list · Pattern B CTA
- route_confirm: route_a (Field → patrol-home → seg Chấm công → `#sc-attendance`)
- thisAction: Hub only · GET+POST patrol/attendance-logs · **không** gộp siblings
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b SKIP · T-BE n/a
- empty: live-only [] / hero «—» · **cấm** demoDays
- kit: implement_kit · LinmLargeTitle · Segment · HeroCard · SectionLabel · ListRow · GpsDenyModal · Toast dual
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
| dayRows | day · time · badge | ListRow | → cham-cong-day |
| gpsDeny | GpsDenyModal | Modal | DES-MOB-GPS-DENY · no POST |

## Screens / zones (ids only)
- ATT-01 / `#sc-attendance` · DES-MOB-ATT · data-feature=web-rmms-attendance
- DES-MOB-GPS-DENY · gpsDeny
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET · API-02 POST patrol/attendance-logs · API-03 GET{id} sibling only
- T-CC-IOS-01..04 pending · T-CC-AND-01..04 pending · T-BE n/a · T-CC-QA-01 queued
- OUT: invent /attendance/report|zones · ERP.* · Excel · Face-NFC · supervise · Step 4b
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile
- Gaps: NAV-01 · SCR-01 · API-01 · EMPTY-01 · CTA-01 → Dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/task/cham-cong.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/STATUS.md
