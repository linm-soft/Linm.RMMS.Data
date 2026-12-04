# Handoff compact — team_lead

schemaVersion: 1
feature: giam-sat
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:50:00.000Z
taskId: task_f0cfc154
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:giam-sat-tl-task-20261120
priorDesignHash: sha256:giam-sat-design-20261120
priorSaHash: sha256:giam-sat-solution-20261120
realDataHash: sha256:giam-sat-real-data-20261120

## Decisions
- changeScope: new_page (native list · SuperviseListPage SSOT · **cấm** typed CRUD / gộp map-detail)
- formPattern: GET patrol/check-ins · summary · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST
- route_confirm: route_a (`/giam-sat` → `#sc-giam-sat` / DES-MOB-SUP · entry query seed · guest→login)
- thisAction: List only · dual native · cite MAP/DTL · **cấm** ERP.* / invent API / attendance primary
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b N/A · T-BE n/a
- kit: implement_kit · LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual
- peers: giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm · stub OK)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | SUP-01 |
| navFilter | Lọc | Text+icon | open sheet |
| segList / segMap | Danh sách / Bản đồ | Segment | map → ban-do |
| filterSearch/Route/From/To | Lọc | Sheet | live query |
| summaryKhu/Vp/Phong | Totals | SummaryCell | + group |
| card* | Check-in row | RichCard | §B bind |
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
- OUT: invent giam-sat · POST check-ins · ERP.* · export · attendance primary
- T-GS-IOS-LIST · T-GS-AND-LIST · T-GS-FILTER · T-GS-NAV pending · T-BE n/a · T-GS-QA queued
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile
- Gaps: NAV/SCR/API/FLT/SUM/CARD/MORE/EMPTY/ERR → Dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/task/giam-sat.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| Dev | Dual native TopBar+Seg+RichCard+filter · §B bind · BFF GET only |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · Step 4b/migration/e2e ở TL · implement code · start role khác

<!-- compact schemaVersion=1 role=team_lead feature=giam-sat taskId=task_f0cfc154 -->
