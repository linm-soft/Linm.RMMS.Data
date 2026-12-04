# Handoff compact — design

schemaVersion: 1
feature: giam-sat-tk-gs-td
packKind: list
role: design
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:50:00.000Z
taskId: task_9005489a
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:giam-sat-tk-gs-td-design-20261120
contentHashPrior: sha256:giam-sat-tk-gs-td-control-hint-20261120
realDataHash: sha256:giam-sat-tk-gs-td-real-data-20261120
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page (native journal · SuperviseRoadJournalPage · `/giam-sat/tk-gs-td` · ≠ road list+map/inspect/nhat-ky)
- formPattern: RO bulk + sign sheet · type Tuần đường · pageSize 500 · scope supervise-road · chat↔card · group · summary · **không** map · **không** POST check-in mới
- kit_missing_confirm: implement_kit · TopBar · Segment · ThreadBubble · RichCheckinCard · SummaryCell · filter/sign sheets · Empty/Error · CapHint · Toast
- mfe/be: native · cấm mfeStdUrl · Patrol · Step 4b N/A design
- filter: SUP-JRN-02 from/to · export:none · demo:N/A · hash skip GAP-DES-DEMO-RESCAN-01
- peers: giam-sat-tuan-duong · giam-sat · giam-sat-tuan-kiem · nhat-ky (cite) · giam-sat-tk-gs-td-detail (pending_confirm)
- open questions: GAP-MOB-GSTJ-SIGN-01 → SA (design sheet PASS)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | supervise.title.road |
| navFilter | Lọc | Text+icon | SUP-JRN-02 |
| viewChat/viewCard | Dòng thời gian/Danh sách | Segment | ≠ map |
| groupPerson | Group theo nhân sự | Checkbox | client |
| summary* | Tổng | SummaryCell | + group |
| rowChat/rowCard | Điểm tuần | Thread/Card | §B |
| reviewBtn/signSheet | Nhận xét/ký | Button+Sheet | receiver-sign |
| empty/error/retry/cap | — | Empty/Error/Text | live |
| export/map | — | — | none |
| patrolType | Tuần đường | Hidden lock | pageSize 500 |

## Screens / zones (ids only)
- SUP-JRN-01…09 · `#sc-giam-sat-tk-gs-td` · DES-MOB-JRN · FILTER · SIGN
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/android/index.html#sc-giam-sat-tk-gs-td`
- query: ?empty=1 · ?error=1 · ?guest=1 · ?filter=1 · ?offline=1 · ?sign=1 · ?chat=1
- peerStdUrl= — · demo=N/A · filter=sheet · export=none · map=none

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần đường&from&to&group&page&pageSize=500&sort=asc
- POST patrol/check-ins/receiver-sign · …/clear (SA GAP)
- OUT: invent · ERP.* · export · map · POST check-in · journal-lines · omit type · pageSize 20
- real-data §A/B PASS · Gaps GSTJ-* design PASS · SIGN→SA · DTL cite
- next: /agent-sa-mobile · TL · /agent-dev-ios + /agent-dev-android

## UNCLEAR
- GAP-MOB-GSTJ-SIGN-01: BE GET-only vs web POST — SA (design PASS)

## Full paths (Read only if needed)
- design: specs/giam-sat-tk-gs-td/ui/design.md
- ux-analy: specs/giam-sat-tk-gs-td/ui/ux-analy.md
- html-to-native-map: specs/giam-sat-tk-gs-td/ui/html-to-native-map.md
- prototype: specs/giam-sat-tk-gs-td/ui/prototype/ios|android/index.html
- control-hint: specs/_data-analy/giam-sat-tk-gs-td-control-hint.md
- real-data: specs/_data-analy/giam-sat-tk-gs-td-real-data.md
- prior po: specs/giam-sat-tk-gs-td/handoff/po-compact.md
- STATUS: specs/giam-sat-tk-gs-td/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| SA | check-ins + type road · verify/add receiver-sign · cấm invent |
| TL/Dev | dual TopBar+chat/card+group+sign · §B · pageSize 500 |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · re-scan demo · Dev/BE/e2e ở Design · start role khác · map · mfeStdUrl

<!-- compact schemaVersion=1 role=design feature=giam-sat-tk-gs-td taskId=task_9005489a -->
