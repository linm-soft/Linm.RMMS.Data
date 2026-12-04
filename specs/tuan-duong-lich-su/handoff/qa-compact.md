# Handoff compact — qa

schemaVersion: 1
feature: tuan-duong-lich-su
packKind: list
role: qa
status: failed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:06:00.000Z
taskId: task_0f8e9a54
slash: /agent-qa-mobile
autoApprove: ON
e2eQa: ON
priorDevHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
contentHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06

## Decisions
- changeScope: new_page (list · HistoryPage SSOT · cite peer · **cấm** overwrite)
- e2eQa: ON · yarn e2e-qa-mobile ×1 · ios_test_phase=phase1_iphone · A4-IPAD DEFER
- store_qa: **skip** (CLI FAIL · Pending capture re-run) · autoApprove=ON
- align_confirm: **BLOCKED** · no A3/P6 PNG · **cấm** Aligned claim
- verdict: **FAIL** · ok:false · GAP-QA-E2E-LAUNCH-01
- mfeStdUrl: none (native_dual) · **cấm** start:std
- data: live BFF target · **cấm** demoItems

## T-QA / store
| case | store | result | png |
|------|-------|--------|-----|
| A11-LAUNCH | A11 | FAIL | — |
| A10-BFF | A10·P11 | PASS | — |
| A9-LOGIN | A9·P10 | FAIL | — |
| A3-CORE | A3·A11 | FAIL | — |
| P6-CORE | P6·P11 | FAIL | — |
| P6-CORE-2 | P6 | FAIL | — |

## Screens / zones (ids only)
- DES-MOB-TDLS-LIST / #sc-patrol-history · history-search · quickLichSu
- reviewUrlIos=specs/tuan-duong-lich-su/ui/prototype/ios/index.html#sc-patrol-history
- reviewUrlAndroid=specs/tuan-duong-lich-su/ui/prototype/android/index.html#sc-patrol-history

## VERIFY GATE
- API/BFF docker :5101/:5202 → PASS (A10)
- prior Dev iOS+Android+BFF → PASS
- yarn e2e-qa-mobile → ok:false · simctl launch code=4
- Maestro → SKIP

## Debt
- GAP-QA-E2E-LAUNCH-01 — block complete · Pending capture
- GAP-MOB-TDLS-MAP-01 — docs later · non-block

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/qa/scenarios.md
- store: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/qa/store/tuan-duong-lich-su/
- bugs: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/qa/bugs/tuan-duong-lich-su.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| Pending capture | re-run e2e-qa-mobile when queue allows · fix sim launch |
| Review | after capture PASS · **cấm** start in this task |

## Cấm
- re-run CLI/Maestro/xcodebuild/assemble trong task này · ERP.* · mfeStdUrl · start role khác · GenerateImage

<!-- compact schemaVersion=1 role=qa feature=tuan-duong-lich-su taskId=task_0f8e9a54 -->
