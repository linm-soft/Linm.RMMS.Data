# Handoff compact — sa

schemaVersion: 1
feature: giam-sat-tuan-duong
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:21:18.000Z
taskId: task_5d026882
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:giam-sat-tuan-duong-solution-20261120
contentHashPrior: sha256:giam-sat-tuan-duong-design-20261120
realDataHash: sha256:giam-sat-tuan-duong-real-data-20261120
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page (native list · SuperviseRoadPage · BY-URL `/giam-sat/tuan-duong` · **cấm** typed CRUD / gộp map-detail-journal)
- formPattern: GET patrol/check-ins · patrolType=Tuần đường lock · scope supervise-road · summary · rich cards · filter sheet · seg→ban-do · card→detail · **không** POST
- architecture: iOS+Android → Mobile.Bff proxy `mobile-bff/api/v1` → WebService PatrolCheckInsController · **cấm** invent ctrl · **cấm ERP.***
- migration: none · Step 4b: N/A
- offline: Error+Retry · **cấm** fake · GPS/map: none on slug (sibling ban-do)
- kit: LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual
- peers: giam-sat · giam-sat-tuan-kiem · giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm) · giam-sat-tk-gs-td (cite · no merge)
- solution_confirm: approve (autoApprove) → TL next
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
- bind §B: CheckIn.* · Summary.* · HasMore · PhotoLocalIds · type lock
- T-GSTD-IOS-LIST · T-GSTD-AND-LIST · T-GSTD-FILTER · T-GSTD-NAV · T-GSTD-QA (TL expands)
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android

## real-data
- §A/B: yes · §D map: none (sibling) · §E: auth/filter/list RO · offline Error+Retry

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/design.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| TL | Expand T-GSTD-* · dual native · type lock · cite MAP/DTL |
| Dev | Implement iOS+Android · §B · BFF GET + patrolType=Tuần đường |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · omit patrolType · Step 4b/migration/e2e ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=giam-sat-tuan-duong taskId=task_5d026882 -->
