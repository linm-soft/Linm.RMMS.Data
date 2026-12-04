# Handoff compact — review

schemaVersion: 1
feature: tai-san-ai-hitl
packKind: sheet
role: review
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T00:55:00.000Z
taskId: task_ff642fe6
priorTaskId: task_92f321db
autoApprove: ON
e2eQa: ON (queued — **cấm** e2e@review)
changeScope: new_page
formPattern: HITL
contentHashPrior: sha256:tai-san-ai-hitl-qa-fail-20261120
contentHash: sha256:tai-san-ai-hitl-review-fixgaps-20261120
slash: /agent-review-mobile
review_confirm: fix_gaps

## Decisions
- changeScope: new_page · sheet HITL AA-10…14 · SCORE SHOW · pin local · confirm|dismiss · **cấm** invent/Excel/ERP/mfeStdUrl
- review_confirm: **fix_gaps** (autoApprove ON) · feature **not** ship-ready
- Spec chain analy→PO→Design→SA→TL: **PASS** · UNCLEAR none · SCORE SHOW · route_a `/tai-san/ai/hitl/:id`
- Dev T-IOS+T-AND: **PASS** prior · Step 4b N/A · **cấm** re-build @ review
- QA: **FAIL** · A10 PASS · A11 FAIL (bundle) · A9/A3/P6 not run · visual SKIP · store skip
- Gaps: GAP-QA-E2E-MOB-01 · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- debt: MapLibre vs design MapKit/GMaps wording (non-block)
- next: qa_fail_rollback / Pending capture `--bundle-id=com.drvn.rmms.store` · **cấm** completed feature
- open questions: none · mfeStdUrl: — (**cấm**)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-10 | Quay lại | BackButton | E2E not captured |
| fields AA-11 | class/route/km/score | ListRow RO + score pill | E2E not captured |
| pin AA-12 | Ghim vị trí | Map pin local | E2E not captured |
| btnConfirm AA-13 | Xác nhận vào sổ | PrimaryButton | E2E not captured |
| btnDismiss AA-14 | Bỏ qua nhận diện sai | DangerButton | E2E not captured |
| toast / leave | result / dirty | Toast/Modal | E2E not captured |

## Screens / zones (ids only)
- DES-MOB-TSAIH · `#sc-tai-san-ai-hitl` · AA-10…AA-14 · guestGate · emptyDraft · leave-modal
- SCORE=SHOW · tabs=none · mfeStdUrl=cấm
- PNG: none · A3/P6 **missing**
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl
- route `/tai-san/ai/hitl/:id`

## API / tasks (ids only)
- T-IOS/T-AND: prior Dev **PASS** (không re-claim)
- T-QA: **FAIL** · Pending capture
- T-BE/T-BFF/T-KIT: n/a
- OUT: invent · Excel · ERP.* · mfeStdUrl · detect/upload · e2e@review
- parent: tai-san-ai

## VERIFY
- review DoR: **PASS** (findings + compact + STATUS · review_confirm recorded)
- feature ship: **BLOCKED** (QA FAIL)
- e2e/start:std/xcodegen/assemble @ review: **cấm** · skipped
- visual CORE: SKIP

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/qa/store/tai-san-ai-hitl/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| QA | qa_fail_rollback / Pending capture · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` |
| Review | Re-enter only after QA PASS → review_confirm=done |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · e2e @ review · PASS visual without PNG · feature completed @ FAIL

<!-- compact schemaVersion=1 role=review feature=tai-san-ai-hitl taskId=task_ff642fe6 -->
