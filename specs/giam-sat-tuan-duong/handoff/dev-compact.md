# Handoff compact — dev

schemaVersion: 1
feature: giam-sat-tuan-duong
packKind: list
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:40:00.000Z
taskId: task_ed15d029
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:giam-sat-tuan-duong-dev-20261120
priorTlHash: sha256:giam-sat-tuan-duong-tl-task-20261120
priorSaHash: sha256:giam-sat-tuan-duong-solution-20261120
realDataHash: sha256:giam-sat-tuan-duong-real-data-20261120

## Decisions
- changeScope: new_page (native list · SuperviseRoadPage · BY-URL `/giam-sat/tuan-duong` · **cấm** typed CRUD / gộp map-detail-journal)
- formPattern: GET patrol/check-ins · patrolType=Tuần đường lock · scope supervise-road · summary · rich cards · filter sheet · seg→ban-do · card→detail · **không** POST
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b **N/A** (reuse BFF proxy)
- build: iOS xcodegen+xcodebuild iPhone 17 Pro OS=26.2 **PASS** · Android assembleDebug **PASS** · BFF dotnet **PASS**
- kit: implement_kit · TopBar · Segment · RichCard/Summary feature-local · filter sheet · Empty/Error · load-more · Toast
- peers: giam-sat · ban-do cite · detail stub OK · tuan-kiem pending
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | supervise.title.road |
| navFilter | Lọc | Text+icon | sheet SUP-02 |
| segList / segMap | Danh sách / Bản đồ | Segment | map → ban-do |
| filterSearch/Route/From/To | Lọc | Sheet | scope supervise-road |
| summaryKhu/Vp/Phong | Totals | SummaryCell | + group |
| card* | Check-in road | RichCard | §B bind |
| loadMore | Tải thêm | Ghost | HasMore |
| empty/error/retry/guest | states | Empty/Error | cấm fake |
| patrolType | Tuần đường | Hidden lock | required |

## Screens / zones (ids only)
- SUP-01…04 · SUP-07…10 · `#sc-giam-sat-tuan-duong` · DES-MOB-SUP · DES-MOB-SUP-FILTER
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/ios/index.html#sc-giam-sat-tuan-duong`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/android/index.html#sc-giam-sat-tuan-duong`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · filter=sheet · export=none · migration=none

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần đường&search&route&from&to&group&page&pageSize
- OUT: invent giam-sat-tuan-duong · POST · ERP.* · export · attendance primary · omit type · embed map
- T-GSTD-IOS-LIST · T-GSTD-AND-LIST · T-GSTD-FILTER · T-GSTD-NAV **done** · T-BE n/a · T-GSTD-QA queued
- next: /agent-qa-mobile · e2eQa ON
- Gaps residual: thumb FileService hydrate · kit promote RichCard/Summary

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| QA | `yarn e2e-qa-mobile` · scenarios · store PNG · **cấm** mfeStdUrl / start:std |
| Review | After QA |

## Cấm
- ERP.* · invent API · e2e ở Dev · mfeStdUrl · start role khác

<!-- compact schemaVersion=1 role=dev feature=giam-sat-tuan-duong taskId=task_ed15d029 -->
