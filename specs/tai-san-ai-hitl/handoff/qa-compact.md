# Handoff compact — qa

schemaVersion: 1
feature: tai-san-ai-hitl
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T00:49:00.000Z
taskId: task_92f321db
priorTaskId: task_bb5d7f3e
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: HITL
contentHashPrior: sha256:tai-san-ai-hitl-dev-20261120
contentHash: sha256:tai-san-ai-hitl-qa-fail-20261120
slash: /agent-qa-mobile
ios_test_phase: phase1_iphone

## Decisions
- changeScope: new_page · sheet HITL AA-10…14 · SCORE SHOW · pin local · confirm|dismiss · **cấm** invent/Excel/ERP/mfeStdUrl
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · cases A11,A10,A9,A3,P6,P6-2 · packet args (no bundle override) · **cấm** start:std
- A10-BFF: **PASS** · A11-LAUNCH: **FAIL** (simctl org.linmsoft.rmms code=4) · A9/A3/P6/P6-2: **FAIL** (không chạy)
- visual: SKIP (no CORE) · **cấm** PASS static · GAP-MOB-E2E-VIS-01
- store_capture: **skip** (FAIL default) · **cấm** CLI/Maestro/xcodebuild/assemble ×2
- GAP: GAP-QA-E2E-MOB-01 · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- open questions: none
- next: queue **failed** → review `/agent-review-mobile` · qa_fail_rollback / Pending capture `--bundle-id=com.drvn.rmms.store`
- mfeStdUrl: — (**cấm**) · SCORE SHOW HITL not proven E2E

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-10 | Quay lại | BackButton | not captured |
| fields AA-11 | class/route/km/score | ListRow RO + score pill | not captured |
| pin AA-12 | Ghim vị trí | Map pin local | not captured |
| btnConfirm AA-13 | Xác nhận vào sổ | PrimaryButton | not captured |
| btnDismiss AA-14 | Bỏ qua nhận diện sai | DangerButton | not captured |
| toast / leave | result / dirty | Toast/Modal | not captured |

## Screens / zones (ids only)
- DES-MOB-TSAIH · `#sc-tai-san-ai-hitl` · AA-10…AA-14 · guestGate · emptyDraft · leave-modal
- PNG: none · A3/P6 **missing**
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl

## API / tasks (ids only)
- A10-BFF :5202 PASS · UI HITL APIs not proven E2E
- T-QA-TAI-SAN-AI-HITL: **FAIL**
- T-IOS/T-AND: prior Dev PASS (không re-claim) · T-BE n/a
- debt: Pending capture · fix default bundle → com.drvn.rmms.store

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · ok:false)
- BFF/API host listen: PASS (A10 · docker healthy)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)
- visual Read CORE: SKIP

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/qa/store/tai-san-ai-hitl/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/qa/store/tai-san-ai-hitl/manifest.json
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Review | After QA fail · fix_gaps / qa_fail_rollback |
| QA re-run | Pending capture only · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · QA CLI ×2 · PASS visual without PNG · completed @ FAIL

<!-- compact schemaVersion=1 role=qa feature=tai-san-ai-hitl taskId=task_92f321db -->
