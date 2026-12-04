# Handoff compact — dev

schemaVersion: 1
feature: giam-sat-tk-gs-td
packKind: list
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:30:00.000Z
taskId: task_99d3ca6e
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:giam-sat-tk-gs-td-dev-20261120
priorTlHash: sha256:giam-sat-tk-gs-td-tl-task-20261120
priorSaHash: sha256:giam-sat-tk-gs-td-solution-20261120
realDataHash: sha256:giam-sat-tk-gs-td-real-data-20261120

## Decisions
- changeScope: new_page (native journal · SuperviseRoadJournal · BY-URL `/giam-sat/tk-gs-td` · **cấm** gộp list+map / invent)
- formPattern: RO bulk GET check-ins · patrolType=Tuần đường · pageSize 500 · ≤3 · sort=asc · chat↔card · group · summary · sign sheet · **không** map · **không** POST check-in mới
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b **DONE** receiver-sign+clear + Receiver* migration · BFF proxy reuse
- build: iOS xcodegen+xcodebuild iPhone 17 Pro OS=26.2 **PASS** · Android assembleDebug **PASS** · BE+BFF dotnet **PASS**
- kit: TopBar · Segment chat/card · Thread/Card feature-local · Summary · filter/sign sheets · Empty/Error · CapHint · Toast
- peers: giam-sat-tuan-duong · giam-sat · cite · giam-sat-tk-gs-td-detail stub toast
- open questions: none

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
- peerStdUrl= — · demo=N/A · filter=sheet · export=none · map=none · mfeStdUrl=—

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần đường&from&to&group&page&pageSize=500&sort=asc
- POST patrol/check-ins/receiver-sign · POST …/clear (**DONE** BE)
- OUT: invent · ERP.* · export · map · POST check-in · journal-lines · omit type · pageSize 20
- T-GSTJ-BE-SIGN · T-GSTJ-IOS-LIST · T-GSTJ-AND-LIST · T-GSTJ-FILTER · T-GSTJ-SIGN-UI · T-GSTJ-NAV **done** · T-GSTJ-QA queued
- next: /agent-qa-mobile · e2eQa ON
- Gaps residual: detail sibling · pad redraw PNG · kit promote

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| QA | `yarn e2e-qa-mobile` · scenarios · store PNG · **cấm** mfeStdUrl / start:std |
| Review | After QA |

## Cấm
- ERP.* · invent API · e2e ở Dev · mfeStdUrl · start role khác

<!-- compact schemaVersion=1 role=dev feature=giam-sat-tk-gs-td taskId=task_99d3ca6e -->
