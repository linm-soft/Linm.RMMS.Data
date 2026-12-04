# Handoff compact — design

schemaVersion: 1
feature: giam-sat
packKind: list
role: design
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:45:00.000Z
taskId: task_cae8d166
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:giam-sat-design-20261120
contentHashPrior: sha256:giam-sat-control-hint-20261120
realDataHash: sha256:giam-sat-real-data-20261120
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page (native list · SuperviseListPage SSOT · **cấm** typed CRUD / gộp map-detail)
- formPattern: GET patrol/check-ins · summary · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST
- kit_missing_confirm: implement_kit · LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b N/A design
- filter: sheet SUP-02 · export: none · demo: N/A
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- peers: giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm) · **≠** attendance primary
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
- query: ?empty=1 · ?error=1 · ?guest=1 · ?filter=1 · ?offline=1
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · filter=sheet · export=none
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET patrol/check-ins?search&route&from&to&group&page&pageSize
- OUT: POST check-ins · invent giam-sat · ERP.* · export · attendance primary · embed map
- real-data §A/§B: PASS · map: none (sibling)
- Gaps: NAV/SCR/API/FLT/SUM/MAP/DTL (design PASS · DTL cite)
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| SA | Keep patrol/check-ins · cấm invent · migration=none |
| TL/Dev | Dual native TopBar+Seg+RichCard+filter sheet · §B bind |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · re-scan demo · Dev/BE/e2e/start:std ở Design · start role khác trong task này

<!-- compact schemaVersion=1 role=design feature=giam-sat taskId=task_cae8d166 -->
