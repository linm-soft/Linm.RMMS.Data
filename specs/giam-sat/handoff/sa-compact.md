# Handoff compact — sa

schemaVersion: 1
feature: giam-sat
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:37:00.000Z
taskId: task_9319b9a3
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:giam-sat-solution-20261120
contentHashPrior: sha256:giam-sat-design-20261120
realDataHash: sha256:giam-sat-real-data-20261120
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page (native list · SuperviseListPage SSOT · **cấm** typed CRUD / gộp map-detail)
- formPattern: GET patrol/check-ins · summary · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST
- architecture: iOS+Android → Mobile.Bff proxy `mobile-bff/api/v1` → WebService PatrolCheckInsController · **cấm** invent giam-sat ctrl · **cấm ERP.***
- migration: none · Step 4b: N/A
- offline: Error+Retry · **cấm** fake · GPS/map: none on slug (sibling ban-do)
- kit: LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual
- peers: giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm) · **≠** attendance primary
- solution_confirm: approve (autoApprove) → TL next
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
- GET patrol/check-ins?search&route&from&to&day&group&page&pageSize (±audience/status/patrolType)
- OUT: invent giam-sat · POST check-ins · ERP.* · export · attendance primary · app→:5101
- bind §B: CheckIn.* · Summary.* · HasMore · PhotoLocalIds
- T-GS-IOS-LIST · T-GS-AND-LIST · T-GS-FILTER · T-GS-NAV · T-GS-QA (TL expands)
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android

## real-data
- §A/B: yes · §D map: none (sibling) · §E: auth/filter/list RO · offline Error+Retry

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/design.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| TL | Expand T-GS-* · dual native · cite MAP/DTL |
| Dev | Implement iOS+Android · §B · BFF GET only |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · Step 4b/migration/e2e ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=giam-sat taskId=task_9319b9a3 -->
