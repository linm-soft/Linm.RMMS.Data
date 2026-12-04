# Handoff compact — qa

schemaVersion: 1
feature: ban-do-tuan
packKind: map
role: qa
status: failed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T20:06:51.000Z
taskId: task_344a98f3
priorTaskId: task_16f5c25d
contentHash: sha256:ban-do-tuan-control-hint-20261118
bffContentHash: sha256:ban-do-tuan-bff-20261118
realDataHash: sha256:ban-do-tuan-real-data-20261118
autoApprove: ON
e2eQa: ON
route_confirm: route_a
changeScope: new_page
formPattern: N/A (Map full · FormMode none)

## Decisions
- changeScope: new_page · map-only · cấm mfeStdUrl / start:std
- e2e: `yarn e2e-qa-mobile` **×1** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · DoR not PASS · **cấm** CLI/Maestro/xcodebuild/assemble lần 2
- A10-BFF **PASS** · A11-LAUNCH **FAIL** (simctl launched `org.linmsoft.rmms` on iOS; expect `com.drvn.rmms`)
- visual CORE: **BLOCKED** (no PNG) · vision skipped
- API :5101 + BFF :5202 health 200 · docker rebuild NuGet NU1301 non-blocking
- Worker: skip Pending capture · enqueue review code
- open questions: none (root cause = bundleId mismatch)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | BDT-04 · not captured |
| pinHere | Ghim… | PrimaryButton | BDT-06 · not captured |
| baseStd/Sat | Basemap | Chip | BDT-07 · not captured |
| locateMe | Vị trí của tôi | Chip | BDT-08 · not captured |

## Screens / zones (ids only)
- DES-MOB-BDT `#sc-ban-do-tuan` · BDT-00..11
- evidence: `qa/screens/` empty · store CAPTURE FAIL
- peerStdUrl= — · mfeStdUrl= —

## API / tasks (ids only)
- A10-BFF PASS · A11 FAIL · rest SKIP
- T-QA-BAN-DO-TUAN **failed** · T-QA-STORE blocked · T-QA-ALIGN blocked

## UNCLEAR
- none

## Full paths (Read only if needed)
- qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/qa/scenarios.md
- store: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/qa/store/ban-do-tuan/
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/STATUS.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| Review | Code review · cite FAIL A11 bundleId · cấm re-e2e trong QA task |
| Capture | Pending capture sau fix iOS bundleId=`com.drvn.rmms` |

## Cấm
- ERP.* · mfeStdUrl · start:std · kill yarn/node worker · CLI e2e lần 2 · start role khác trong task này

<!-- compact schemaVersion=1 role=qa feature=ban-do-tuan taskId=task_344a98f3 -->
