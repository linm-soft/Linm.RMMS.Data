# Handoff compact — design

schemaVersion: 1
feature: giam-sat-tuan-duong
packKind: list
role: design
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:30:00.000Z
taskId: task_eab2c4bd
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:giam-sat-tuan-duong-design-20261120
contentHashPrior: sha256:giam-sat-tuan-duong-control-hint-20261120
realDataHash: sha256:giam-sat-tuan-duong-real-data-20261120
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page (native list · SuperviseRoadPage SSOT · BY-URL `/giam-sat/tuan-duong` · **cấm** typed CRUD / gộp map-detail-journal)
- formPattern: GET patrol/check-ins · patrolType=Tuần đường lock · scope supervise-road · summary · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST
- kit_missing_confirm: implement_kit · LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b N/A design
- filter: sheet SUP-02 · export: none · demo: N/A · **≠** root supervise session
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- peers: giam-sat · giam-sat-tuan-kiem · giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm) · giam-sat-tk-gs-td (cite · no merge)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | supervise.title.road |
| navFilter | Lọc | Text+icon | open sheet |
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
- query: ?empty=1 · ?error=1 · ?guest=1 · ?filter=1 · ?offline=1
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · filter=sheet · export=none
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần đường&search&route&from&to&group&page&pageSize
- OUT: POST · invent giam-sat-tuan-duong · ERP.* · export · attendance primary · omit type · embed map
- real-data §A/§B: PASS · map: none (sibling)
- Gaps: GSTD-NAV/SCR/API/FLT/SUM/MAP/DTL/PEER (design PASS · DTL cite)
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| SA | Keep patrol/check-ins + patrolType=Tuần đường · cấm invent · migration=none |
| TL/Dev | Dual native TopBar+Seg+RichCard+filter sheet · §B bind · scope supervise-road |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · re-scan demo · Dev/BE/e2e/start:std ở Design · start role khác trong task này

<!-- compact schemaVersion=1 role=design feature=giam-sat-tuan-duong taskId=task_eab2c4bd -->
