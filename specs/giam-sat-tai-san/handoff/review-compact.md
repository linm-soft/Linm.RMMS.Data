# Handoff compact — review

schemaVersion: 1
feature: giam-sat-tai-san
packKind: hub
role: review
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:30:00.000Z
taskId: task_889bbb1c
priorTaskId: task_56ce0c54
autoApprove: ON
e2eQa: ON
slash: /agent-review-mobile
changeScope: new_page
formPattern: N/A (hub · FormMode View only)
review_confirm: approve

## Decisions
- verdict: **approve** (code · contract dual) · autoApprove ON
- changeScope: new_page · hub RO · GET gis/summary-by-type · LABEL-01 · peer ≠ AssetHub/cuc-tai-san
- route_a: `/giam-sat/tai-san` → `#sc-supervise-asset-dash` · GSTS-00…07 · guestGate
- Dev VERIFY prior PASS · spot-check iOS+Android VM/UseCase/UI/nav PASS
- QA prior: **FAIL** env GAP-QA-E2E-MOB-02 · no PNG · visual **RESIDUAL** GAP-MOB-E2E-VIS-01
- residual: Pending capture re-QA ngoài task · **không** fix_gaps product
- mfeStdUrl: — · Step4b N/A · cấm ERP/invent/e2e ở review
- open questions: none
- DoR: PASS (code) · queue completed OK

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | NavTitle | Thông tin tài sản |
| navBack | BackButton | → giam-sat |
| guest*/Login | Empty+CTA | → dang-nhap · no GET |
| segList/Map | Segment | map → ban-do |
| totalLabel/Count | Text | Live totalCount/sum |
| typeRow* | ListRow | → list?type= · LABEL-01 |
| empty*/err*/Retry | Empty/Error | cấm fake |

## Screens / zones (ids only)
- DES-MOB-GSTS `#sc-supervise-asset-dash` · GSTS-00…07 · guestGate
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/ios/index.html#sc-supervise-asset-dash`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/android/index.html#sc-supervise-asset-dash`
- PNG: — (QA residual) · peerStdUrl= — · demo=N/A

## API / tasks (ids only)
- GET gis/summary-by-type · BFF · BE Gis · cấm invent/ERP
- T-IOS/AND **done** · T-QA **FAIL env** residual · T-BE n/a
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/review/findings.md

## UNCLEAR
- none

## Full paths
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/review/findings.md
- prior qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/handoff/qa-compact.md
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| (opt) QA | Pending capture khi adb ổn · **cấm** review chạy e2e |
| — | feature review confirmed · residual visual tracked |

## Cấm
- ERP.* · invent API · mfeStdUrl · start:std · e2e ở review · implement · start role khác (GAP-PKT-ROLE-01)

<!-- compact schemaVersion=1 role=review feature=giam-sat-tai-san taskId=task_889bbb1c -->
