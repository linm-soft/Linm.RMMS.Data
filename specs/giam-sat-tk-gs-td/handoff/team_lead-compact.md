# Handoff compact — team_lead

schemaVersion: 1
feature: giam-sat-tk-gs-td
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:56:00.000Z
taskId: task_1539f431
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:giam-sat-tk-gs-td-tl-task-20261120
priorDesignHash: sha256:giam-sat-tk-gs-td-design-20261120
priorSaHash: sha256:giam-sat-tk-gs-td-solution-20261120
realDataHash: sha256:giam-sat-tk-gs-td-real-data-20261120

## Decisions
- changeScope: new_page (native journal · SuperviseRoadJournalPage · BY-URL `/giam-sat/tk-gs-td` · **cấm** gộp list+map / inspect / nhat-ky)
- formPattern: RO bulk GET check-ins · patrolType=Tuần đường lock · pageSize 500 · ≤3 pages · sort=asc · scope supervise-road · chat↔card · group · summary · sign sheet · **không** map · **không** POST check-in mới
- route_confirm: route_a (`/giam-sat/tk-gs-td` → `#sc-giam-sat-tk-gs-td` / DES-MOB-JRN · entry query seed · guest→login · row→detail stub)
- thisAction: Journal list · dual native · BE ADD sign · cite peers · **cấm** ERP.* / invent / omit type / map
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b **REQUIRED** T-GSTJ-BE-SIGN (Dev/BE)
- kit: implement_kit · TopBar · Segment · ThreadBubble · RichCheckinCard · SummaryCell · filter/sign sheets · Empty/Error · CapHint · Toast
- peers: giam-sat-tuan-duong · giam-sat · giam-sat-tuan-kiem · nhat-ky (cite) · giam-sat-tk-gs-td-detail (pending_confirm stub) · **cấm** enqueue ban-do
- open questions: none blocking · GAP-MOB-GSTJ-SIGN-01 → T-GSTJ-BE-SIGN

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | supervise.title.road |
| navFilter | Lọc | Text+icon | SUP-JRN-02 from/to |
| viewChat/viewCard | Dòng thời gian/Danh sách | Segment | ≠ map |
| groupPerson | Group theo nhân sự | Checkbox | client |
| summary* | Tổng | SummaryCell | + group |
| rowChat/rowCard | Điểm tuần | Thread/Card | §B |
| reviewBtn/signSheet | Nhận xét/ký | Button+Sheet | receiver-sign |
| empty/error/retry/cap | — | Empty/Error/Text | live |
| export/map | — | — | none |
| patrolType | Tuần đường | Hidden lock | pageSize 500 |

## Screens / zones (ids only)
- SUP-JRN-01…09 · DES-MOB-JRN · FILTER · SIGN · `#sc-giam-sat-tk-gs-td`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/android/index.html#sc-giam-sat-tk-gs-td`
- peerStdUrl= — · demo=N/A · filter=sheet · export=none · map=none

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần đường&from&to&group&page&pageSize=500&sort=asc
- POST patrol/check-ins/receiver-sign · POST …/clear (**ADD** BE)
- OUT: invent · ERP.* · export · map · POST check-in · journal-lines · omit type · pageSize 20
- T-GSTJ-BE-SIGN · T-GSTJ-IOS-LIST · T-GSTJ-AND-LIST · T-GSTJ-FILTER · T-GSTJ-SIGN-UI · T-GSTJ-NAV pending · T-GSTJ-QA queued
- next: /agent-dev-ios + /agent-dev-android (+ BE Step 4b) · then /agent-qa-mobile
- Gaps: GSTJ-SCR/API/FLT/VIEW/GRP/SUM/SIGN/BE-SIGN/NAV-DTL → Dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/task/giam-sat-tk-gs-td.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/be/solution-discovery.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| Dev BE | Step 4b receiver-sign + migration Receiver* |
| Dev iOS/Android | dual journal · §B · pageSize 500 · sign sheet sau BE |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · omit patrolType · Step 4b/migration/e2e ở TL · implement code · start role khác · map · mfeStdUrl

<!-- compact schemaVersion=1 role=team_lead feature=giam-sat-tk-gs-td taskId=task_1539f431 -->
