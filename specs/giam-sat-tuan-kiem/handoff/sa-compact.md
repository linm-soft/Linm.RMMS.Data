# Handoff compact — sa

schemaVersion: 1
feature: giam-sat-tuan-kiem
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T07:16:55.000Z
taskId: task_67e10947
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:giam-sat-tuan-kiem-solution-20261120
contentHashPrior: sha256:giam-sat-tuan-kiem-design-20261120
realDataHash: sha256:giam-sat-tuan-kiem-real-data-20261120

## Decisions
- changeScope: new_page (native list · SuperviseInspectPage · BY-URL `/giam-sat/tuan-kiem`)
- formPattern: GET patrol/check-ins · patrolType=Tuần kiểm lock · scope supervise-inspect · RO · **không** POST
- migration: none · Step 4b: N/A · BFF proxy only · **cấm** invent SuperviseInspectController
- mfe / be: native · prefix mobile-bff/api/v1 · DOMAIN Patrol · **cấm** ERP.* · **cấm** mfeStdUrl
- offline: Error+Retry · GPS/map: none on slug (sibling ban-do) · write/sync: none
- kit: LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more
- peers: giam-sat · giam-sat-tuan-duong · giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm) · tuan-kiem · giam-sat-tk-gs-td (cite · no merge)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần kiểm | NavTitle | supervise.title.inspect |
| navFilter | Lọc | Text+icon | sheet SUP-02 |
| segList/segMap | Danh sách/Bản đồ | Segment | map → ban-do |
| filter* | Lọc | Sheet | supervise-inspect |
| summary* | Tổng | SummaryCell | + group |
| card* | Điểm tuần | RichCard | §B inspect |
| loadMore | Tải thêm | Button | HasMore |
| empty/error/retry | — | Empty/Error | live · cấm fake |
| patrolType | Tuần kiểm | Hidden lock | required |

## Screens / zones (ids only)
- SUP-01…04 · SUP-07…10 · DES-MOB-SUP-FILTER · `#sc-giam-sat-tuan-kiem`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/ios/index.html#sc-giam-sat-tuan-kiem`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/android/index.html#sc-giam-sat-tuan-kiem`
- peerStdUrl= — (cấm mfeStdUrl)

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần kiểm&search&route&from&to&group&page&pageSize
- OUT: invent · POST · ERP.* · export · attendance primary · omit type · hub sessions
- real-data §A/B PASS · map none · migration none
- T-GSTK-IOS-LIST · T-GSTK-AND-LIST · T-GSTK-FILTER · T-GSTK-NAV · T-GSTK-QA
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-kiem-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-kiem-real-data.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| TL | Expand T-GSTK-* · dual native · cite peers |
| Dev | §B bind · lock type · scope supervise-inspect |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · Step 4b/migration/e2e ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=giam-sat-tuan-kiem taskId=task_67e10947 -->
