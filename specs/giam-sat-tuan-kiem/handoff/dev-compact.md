# Handoff compact — dev

schemaVersion: 1
feature: giam-sat-tuan-kiem
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T14:30:00.000Z
taskId: task_c5eae7e7
autoApprove: ON
e2eQa: ON
contentHash: sha256:giam-sat-tuan-kiem-dev-20261120
priorTlHash: sha256:giam-sat-tuan-kiem-tl-task-20261120
priorSaHash: sha256:giam-sat-tuan-kiem-solution-20261120
priorDesignHash: sha256:giam-sat-tuan-kiem-design-20261120

## Decisions
- changeScope: new_page (native list · SuperviseInspect · BY-URL `/giam-sat/tuan-kiem` · **cấm** typed CRUD / gộp map-detail-hub-journal)
- formPattern: GET patrol/check-ins · patrolType=Tuần kiểm lock · scope supervise-inspect · summary · rich cards · filter sheet · seg→ban-do · card→detail · **không** POST
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b N/A · BFF proxy only
- kit: LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual
- peers: giam-sat · giam-sat-tuan-duong · giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm · stub OK)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần kiểm | NavTitle | supervise.title.inspect |
| navFilter | Lọc | Text+icon | sheet SUP-02 |
| segList / segMap | Danh sách / Bản đồ | Segment | map → ban-do |
| filter* | Lọc | Sheet | supervise-inspect |
| summary* | Totals | SummaryCell | + group |
| card* | Check-in inspect | RichCard | §B bind |
| loadMore | Tải thêm | Ghost | HasMore |
| empty/error/retry/guest | states | Empty/Error | live |
| patrolType | Tuần kiểm | Hidden lock | required |

## Screens / zones (ids only)
- SUP-01…04 · SUP-07…10 · `#sc-giam-sat-tuan-kiem` · DES-MOB-SUP · DES-MOB-SUP-FILTER
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/ios/index.html#sc-giam-sat-tuan-kiem`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/android/index.html#sc-giam-sat-tuan-kiem`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- mfeStdUrl= —

## API / tasks (ids only)
- GET `mobile-bff/api/v1/patrol/check-ins?patrolType=Tuần kiểm&search&route&from&to&group&page&pageSize`
- OUT: invent · POST · ERP.* · export · omit type · embed map
- T-GSTK-IOS-LIST · T-GSTK-AND-LIST · T-GSTK-FILTER · T-GSTK-NAV **done** · T-BE n/a · T-GSTK-QA queued
- VERIFY: iOS xcodegen+iPhone17Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| QA | `/agent-qa-mobile` · e2e queued · sim+emulator+Maestro · **cấm** mfeStdUrl |
| Review | After QA |

## Cấm
- ERP.* · invent API · omit patrolType · e2e/start:std ở Dev · start role khác

<!-- compact schemaVersion=1 role=dev feature=giam-sat-tuan-kiem taskId=task_c5eae7e7 -->
