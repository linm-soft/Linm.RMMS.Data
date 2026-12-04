# Handoff compact — dev

schemaVersion: 1
feature: giam-sat
packKind: list
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:59:10.000Z
taskId: task_d4f64196
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:giam-sat-dev-20261120
priorTlHash: sha256:giam-sat-tl-task-20261120
priorSaHash: sha256:giam-sat-solution-20261120
realDataHash: sha256:giam-sat-real-data-20261120

## Decisions
- changeScope: new_page (native list · SuperviseList dual · **cấm** typed CRUD / gộp map-detail)
- formPattern: GET patrol/check-ins · summary · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b **N/A** (reuse live)
- build: iOS xcodegen+xcodebuild iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet **PASS**
- kit: implement_kit · TopBar · Segment · RichCard/Summary feature-local · filter sheet · Empty/Error · load-more · Toast
- peers: ban-do cite · detail stub OK
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | SUP-01 · sc-giam-sat |
| navFilter | Lọc | Text+icon | sheet |
| segList / segMap | Danh sách / Bản đồ | Segment | map → ban-do |
| filterSearch/Route/From/To | Lọc | Sheet | live |
| summaryKhu/Vp/Phong | Totals | SummaryCell | + group |
| card* | Check-in row | RichCard | §B |
| loadMore | Tải thêm | Ghost | HasMore |
| empty/error/retry/guest | states | Empty/Error | cấm fake |

## Screens / zones (ids only)
- SUP-01…10 · `#sc-giam-sat` · DES-MOB-SUP · DES-MOB-SUP-FILTER
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/ios/index.html#sc-giam-sat`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/android/index.html#sc-giam-sat`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · filter=sheet · export=none · migration=none

## API / tasks (ids only)
- GET patrol/check-ins?search&route&from&to&group&page&pageSize
- OUT: invent giam-sat · POST · ERP.* · export · attendance primary
- T-GS-IOS-LIST · T-GS-AND-LIST · T-GS-FILTER · T-GS-NAV **done** · T-BE n/a · T-GS-QA queued
- next: /agent-qa-mobile · e2eQa ON
- Gaps residual: thumb FileService hydrate · kit promote RichCard/Summary

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| QA | `yarn e2e-qa-mobile` · scenarios · store PNG · **cấm** mfeStdUrl / start:std |
| Review | After QA |

## Cấm
- ERP.* · invent API · e2e ở Dev · mfeStdUrl · start role khác

<!-- compact schemaVersion=1 role=dev feature=giam-sat taskId=task_d4f64196 -->
