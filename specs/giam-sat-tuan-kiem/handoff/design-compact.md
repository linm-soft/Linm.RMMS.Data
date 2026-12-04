# Handoff compact — design

schemaVersion: 1
feature: giam-sat-tuan-kiem
packKind: list
role: design
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T07:13:20.000Z
taskId: task_3b2fa813
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:giam-sat-tuan-kiem-design-20261120
contentHashPrior: sha256:giam-sat-tuan-kiem-control-hint-20261120
realDataHash: sha256:giam-sat-tuan-kiem-real-data-20261120
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page (native list · SuperviseInspectPage SSOT · BY-URL `/giam-sat/tuan-kiem` · **cấm** typed CRUD / gộp map-detail-hub-journal)
- formPattern: GET patrol/check-ins · patrolType=Tuần kiểm lock · scope supervise-inspect · summary · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST
- kit_missing_confirm: implement_kit · LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b N/A design
- filter: sheet SUP-02 · export: none · demo: N/A · **≠** root supervise / supervise-road session
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- peers: giam-sat · giam-sat-tuan-duong · giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm) · tuan-kiem · giam-sat-tk-gs-td (cite · no merge)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần kiểm | NavTitle | supervise.title.inspect |
| navFilter | Lọc | Text+icon | open sheet |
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
- query: ?empty=1 · ?error=1 · ?guest=1 · ?filter=1 · ?offline=1
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · filter=sheet · export=none
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần kiểm&search&route&from&to&group&page&pageSize
- OUT: POST · invent giam-sat-tuan-kiem · ERP.* · export · attendance primary · omit type · embed map
- real-data §A/§B: PASS · map: none (sibling)
- Gaps: GSTK-NAV/SCR/API/FLT/SUM/MAP/DTL/PEER (design PASS · DTL cite)
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-kiem-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-kiem-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| SA | Keep patrol/check-ins + patrolType=Tuần kiểm · cấm invent · migration=none |
| TL/Dev | Dual native TopBar+Seg+RichCard+filter sheet · §B bind · scope supervise-inspect |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · re-scan demo · Dev/BE/e2e/start:std ở Design · start role khác trong task này

<!-- compact schemaVersion=1 role=design feature=giam-sat-tuan-kiem taskId=task_3b2fa813 -->
