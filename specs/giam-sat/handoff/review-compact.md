# Handoff compact — review

schemaVersion: 1
feature: giam-sat
packKind: list
role: review
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:12:00.000Z
taskId: task_2a093adb
priorTaskId: task_5588e227
contentHash: sha256:giam-sat-review-20261120
priorDevHash: sha256:giam-sat-dev-20261120
priorQaHash: sha256:giam-sat-qa-fail-20261120
analyHash: sha256:giam-sat-real-data-20261120
autoApprove: ON
e2eQa: ON
review_confirm: approve
route_confirm: route_a
changeScope: new_page

## Decisions
- changeScope: new_page (native list · SuperviseList · **cấm** typed CRUD / gộp map-detail / ERP.* / mfeStdUrl)
- review_confirm: **approve** (autoApprove=ON) · path=review-code · dual code DoR PASS · QA fail cited (harness)
- formPattern: GET patrol/check-ins · summary · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST
- mfe / be: native_dual · Step 4b N/A · T-BE n/a · App→Bff only · **cấm** invent giam-sat ctrl
- Must: GAP-QA-E2E-MOB-02 (adb empty · attach Pixel_2 · store id) · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- Should: DEBT-GS-THUMB-01 · Nice: DEBT-GS-KIT-01
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | PASS code · sc-giam-sat |
| navFilter | Lọc | Text+icon | sheet PASS |
| segList / segMap | Danh sách / Bản đồ | Segment | map → ban-do |
| filterSearch/Route/From/To | Lọc | Sheet | live GET |
| summaryKhu/Vp/Phong | Totals | SummaryCell | PASS |
| card* | Check-in row | RichCard | §B · thumb debt |
| loadMore | Tải thêm | Ghost | HasMore |
| empty/error/retry/guest | states | Empty/Error | PASS · cấm fake |

## Screens / zones (ids only)
- DES-MOB-SUP `#sc-giam-sat` · SUP-01…10 · DES-MOB-SUP-FILTER
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/ios/index.html#sc-giam-sat`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/android/index.html#sc-giam-sat`
- peerStdUrl=— · mfeStdUrl=cấm · PNG=none · visual SKIP
- demo=N/A · filter=sheet · export=none · migration=none

## API / tasks (ids only)
- GET patrol/check-ins?search&route&from&to&group&page&pageSize
- OUT: invent giam-sat · POST · ERP.* · export · attendance primary
- T-GS-IOS/AND-LIST/FILTER/NAV **done** · T-BE n/a · T-GS-QA **fail** (cite)
- A10 PASS · A11/A9/A3/P6 FAIL · capture skip

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/review/findings.md
- qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Capture | Attach Pixel_2 adb · re-QA / CORE PNG · Align UX (**cấm** start trong task này) |
| Debt | FileService thumb hydrate · kit promote RichCard/Summary |

## Cấm
- ERP.* · mfeStdUrl · start:std · re-e2e trong review · GAP-PKT-ROLE-01

<!-- compact schemaVersion=1 role=review feature=giam-sat taskId=task_2a093adb -->
