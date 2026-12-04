# Handoff compact — team_lead

schemaVersion: 1
feature: giam-sat-tuan-kiem
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T14:20:00.000Z
taskId: task_2dca63d2
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:giam-sat-tuan-kiem-tl-task-20261120
priorDesignHash: sha256:giam-sat-tuan-kiem-design-20261120
priorSaHash: sha256:giam-sat-tuan-kiem-solution-20261120
realDataHash: sha256:giam-sat-tuan-kiem-real-data-20261120

## Decisions
- changeScope: new_page (native list · SuperviseInspectPage · BY-URL `/giam-sat/tuan-kiem` · **cấm** typed CRUD / gộp map-detail-hub-journal)
- formPattern: GET patrol/check-ins · patrolType=Tuần kiểm lock · scope supervise-inspect · summary · rich cards · filter sheet · seg→ban-do · card→detail · **không** POST
- route_confirm: route_a (`/giam-sat/tuan-kiem` → `#sc-giam-sat-tuan-kiem` / DES-MOB-SUP · entry query seed · guest→login · type lock)
- thisAction: List only · dual native · type lock · cite MAP/DTL · **cấm** ERP.* / invent API / omit type / attendance primary
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b N/A · T-BE n/a
- kit: implement_kit · LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual
- peers: giam-sat · giam-sat-tuan-duong · giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm · stub OK) · tuan-kiem · giam-sat-tk-gs-td (cite · no merge)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần kiểm | NavTitle | supervise.title.inspect |
| navFilter | Lọc | Text+icon | sheet SUP-02 |
| segList / segMap | Danh sách / Bản đồ | Segment | map → ban-do |
| filterSearch/Route/From/To | Lọc | Sheet | scope supervise-inspect |
| summaryKhu/Vp/Phong | Totals | SummaryCell | + group |
| card* | Check-in inspect | RichCard | §B bind |
| loadMore | Tải thêm | Ghost | HasMore |
| empty/error/retry/guest | states | Empty/Error | cấm fake |
| patrolType | Tuần kiểm | Hidden lock | required |

## Screens / zones (ids only)
- SUP-01…04 · SUP-07…10 · `#sc-giam-sat-tuan-kiem` · DES-MOB-SUP · DES-MOB-SUP-FILTER
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/ios/index.html#sc-giam-sat-tuan-kiem`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/android/index.html#sc-giam-sat-tuan-kiem`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · filter=sheet · export=none · migration=none

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần kiểm&search&route&from&to&group&page&pageSize
- OUT: invent giam-sat-tuan-kiem · POST · ERP.* · export · attendance primary · omit type · embed map
- T-GSTK-IOS-LIST · T-GSTK-AND-LIST · T-GSTK-FILTER · T-GSTK-NAV pending · T-BE n/a · T-GSTK-QA queued
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile
- Gaps: GSTK-NAV/SCR/API/FLT/SUM/MAP/DTL/PEER → Dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/task/giam-sat-tuan-kiem.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| Dev | Dual native TopBar+Seg+RichCard+filter · §B · BFF GET + patrolType=Tuần kiểm |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · omit patrolType · Step 4b/migration/e2e ở TL · implement code · start role khác

<!-- compact schemaVersion=1 role=team_lead feature=giam-sat-tuan-kiem taskId=task_2dca63d2 -->
