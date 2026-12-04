# Handoff compact — review

schemaVersion: 1
feature: ban-do-tuan
packKind: map
role: review
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T03:10:00.000Z
taskId: task_cabeeb04
priorTaskId: task_344a98f3
contentHash: sha256:ban-do-tuan-control-hint-20261118
bffContentHash: sha256:ban-do-tuan-bff-20261118
realDataHash: sha256:ban-do-tuan-real-data-20261118
autoApprove: ON
e2eQa: ON
review_confirm: approve
route_confirm: route_a
changeScope: new_page
formPattern: N/A (Map full · FormMode none)

## Decisions
- changeScope: new_page · map-only · cấm typed CRUD / invent ban-do-tuan API / ERP / WebView / mfeStdUrl
- review_confirm: **approve** · dual native code PASS vs design/SA/TL/dev · P0 none
- QA residual: **GAP-QA-E2E-01** harness A11 (simctl `org.linmsoft.rmms` on iOS) · product bundle `com.drvn.rmms.store` · visual BLOCKED → Pending capture
- Basemap: std·sat · locate · **cấm** Fit · **cấm** OSM.org · Chainage GET-only on Ghim
- peer: patrol-map shared_action reuse · route `/ban-do-tuan` · dual chrome
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | BDT-04 · map-bdt-host PASS |
| nextTitle | Điểm tiếp theo | Text | BDT-05 PASS |
| pinHere | Ghim… | PrimaryButton | BDT-06 · GPS+opt chainage PASS |
| baseStd/Sat | Basemap | Chip | BDT-07 · mb-clip/mb-sat PASS |
| locateMe | Vị trí của tôi | Chip | BDT-08 · mb-locate · no Fit PASS |
| lg* | Legend | Chip | BDT-09 PASS |
| navCheckin | Ghi điểm tuần | TextButton | BDT-03 sibling PASS |
| toastErr | Lỗi | Toast | BDT-11 map mở PASS |

## Screens / zones (ids only)
- DES-MOB-BDT `#sc-ban-do-tuan` · BDT-00..11 · code a11y/testTag PASS
- evidence: qa visual BLOCKED (no PNG) · harness GAP
- peerStdUrl= — · mfeStdUrl= —

## API / tasks (ids only)
- GET patrol/sessions · overlay · gis/tiles · opt gis/chainage · OUT invent/Fit/POST-on-map
- T-IOS/AND **done** · T-BE n/a · T-QA failed harness · Review **approve**
- Findings: REV-BDT-01 none · GAP-QA-E2E-01 P1 harness

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/review/findings.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/STATUS.md
- prior qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/handoff/qa-compact.md
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| Capture / QA | Fix e2e iOS launch → `com.drvn.rmms.store` · Pending capture · **cấm** re-run trong QA task đã FAIL |
| Pipeline | review confirmed · feature code handoff closed |

## Cấm
- ERP.* · mfeStdUrl · start:std · e2e/build ở Review · start role khác trong task này

<!-- compact schemaVersion=1 role=review feature=ban-do-tuan taskId=task_cabeeb04 -->
