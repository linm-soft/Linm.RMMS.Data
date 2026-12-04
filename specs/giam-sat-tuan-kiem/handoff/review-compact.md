# Handoff compact — review

schemaVersion: 1
feature: giam-sat-tuan-kiem
packKind: list
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T14:40:00.000Z
taskId: task_25393545
contentHash: sha256:giam-sat-tuan-kiem-review-fixgaps-20261120
priorQaHash: sha256:giam-sat-tuan-kiem-qa-fail-20261120
priorDevHash: sha256:giam-sat-tuan-kiem-dev-20261120
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (native list · SuperviseInspectPage · BY-URL `/giam-sat/tuan-kiem` · **cấm** typed CRUD / gộp map-detail)
- formPattern: GET patrol/check-ins · patrolType=Tuần kiểm lock · summary · rich cards · filter sheet · seg→ban-do · card→detail · **không** POST
- review_confirm: **fix_gaps** (autoApprove) — chain data_analy→dev PASS · QA FAIL blocks ship
- blocking: GAP-QA-E2E-LAUNCH-01 (simctl org.linmsoft.rmms) · GAP-QA-E2E-MOB-02 (adb empty) · GAP-MOB-E2E-VIS-01 (no CORE PNG · visual SKIP · store_capture=skip)
- A10-BFF PASS · A11/A9/A3/P6/P6-2 FAIL
- mfe / be: native · BFF patrol · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- open questions: none
- next: install app on sim · attach Pixel · `/agent-qa-mobile` Pending capture · then visual re-Review
- DoR: role PASS (findings+compact) · product **không** PASS

## Inventory (slim)
| id | label | review |
|----|-------|--------|
| pageTitle | Giám sát tuần kiểm | aligned |
| navFilter / filter* | Sheet SUP-02 | aligned |
| segList / segMap | Segment → ban-do | aligned |
| summary* / card* | Summary + RichCard §B | aligned |
| patrolType | Tuần kiểm lock | aligned |
| empty/error/retry/guest | live | aligned (no e2e proof) |
| e2e / visual | CORE | **FAIL / SKIP** |

## Screens / zones (ids only)
- SUP-01…04 · SUP-07…10 · `#sc-giam-sat-tuan-kiem` · DES-MOB-SUP · DES-MOB-SUP-FILTER
- PNG: **none** · reviewUrlIos/Android = prototype file:// … `#sc-giam-sat-tuan-kiem`
- peerStdUrl= — (native · **cấm** mfeStdUrl)

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần kiểm&search&route&from&to&group&page&pageSize
- OUT: invent · POST · ERP.* · omit type · embed map · export
- T-GSTK-IOS/AND-LIST/FILTER/NAV: Dev done · T-GSTK-QA: **fail** · T-BE n/a

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/qa/store/giam-sat-tuan-kiem/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| Ops/QA | Install app on sim · attach Pixel (adb) · `/agent-qa-mobile` re-QA capture CORE |
| Review | After QA PASS · visual align vs prototype |

## Cấm
- ERP.* · e2e/build ở Review · implement · mfeStdUrl · start role khác

<!-- compact schemaVersion=1 role=review feature=giam-sat-tuan-kiem taskId=task_25393545 -->
