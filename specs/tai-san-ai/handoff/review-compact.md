# Handoff compact — review

schemaVersion: 1
feature: tai-san-ai
packKind: sheet
role: review
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T05:50:00.000Z
taskId: task_30f14733
priorTaskId: task_81fe2ee0
autoApprove: ON
e2eQa: ON (queued — **cấm** e2e@review)
changeScope: new_page
formPattern: detect (Pattern B)
contentHashPrior: sha256:tsai-qa-fail-20261119a
contentHash: sha256:tsai-review-fixgaps-20261120a
slash: /agent-review-mobile
review_confirm: fix_gaps

## Decisions
- changeScope: new_page · sheet detect Pattern B · uploads→POST detect · SCORE ẩn · **cấm** invent/Excel/ERP/mfeStdUrl
- review_confirm: **fix_gaps** (autoApprove ON) · feature **not** ship-ready
- Spec chain analy→PO→Design→SA→TL: **PASS** · UNCLEAR none · SCORE-01 closed · route_a hub `#tile-ai`
- Dev T-IOS+T-AND: **PASS** prior · Step 4b N/A · **cấm** re-build @ review
- QA: **FAIL** · A10/A11/A9 PASS · A3/P6 FAIL · visual SKIP · store skip
- Gaps: GAP-QA-E2E-FLOW-01 · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- next: qa_fail_rollback / Pending capture · peer asset-ai Maestro hub path · **cấm** completed feature
- open questions: none · mfeStdUrl: — (**cấm**)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-01 | Quay lại | BackButton | E2E not captured |
| section AA-02 | Chụp TS / thiết bị mới | SectionLabel | E2E not captured |
| photos AA-03 | Ảnh | PhotoRow + Camera | E2E not captured |
| gps AA-04 | Vị trí định vị | Text RO | E2E not captured |
| route AA-05 | Tuyến đường | SearchInput | E2E not captured |
| patrolTrip AA-06 | Ca tuần | Text optional | E2E not captured |
| nearbyWarn AA-07 | Cảnh báo gần | Banner soft | deferred opt OK |
| btnSend AA-08 | Gửi nhận diện | PrimaryButton | E2E not captured |
| btnCancel AA-09 | Hủy | Secondary | E2E not captured |
| errBanner / toast / guest / leave | … | Banner/Toast/Empty/Modal | E2E not captured |

## Screens / zones (ids only)
- DES-MOB-TAI-SAN-AI · `#sc-tai-san-ai` · AA-01..AA-09 · guestGate · errBanner · leave-modal
- SCORE=OUT detect · tabs=none · mfeStdUrl=cấm
- PNG: A11-LAUNCH · A9-LOGIN only · A3/P6 **missing**
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html#sc-tai-san-ai
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html#sc-tai-san-ai
- route `/tai-san/ai`

## API / tasks (ids only)
- T-IOS/T-AND: prior Dev **PASS** (không re-claim)
- T-QA: **FAIL** · Pending capture
- T-BE/T-BFF/T-KIT: n/a
- OUT: invent · Excel · ERP.* · mfeStdUrl · Score% detect · Confirm/Dismiss · e2e@review
- sibling: tai-san-ai-hitl

## VERIFY
- review DoR: **PASS** (findings + compact + STATUS · review_confirm recorded)
- feature ship: **BLOCKED** (QA FAIL)
- e2e/start:std/xcodegen/assemble @ review: **cấm** · skipped
- visual CORE: SKIP

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/qa/store/tai-san-ai/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| QA | qa_fail_rollback / Pending capture · fix yaml hub `#tile-ai`→`#sc-tai-san-ai` |
| Review | Re-enter only after QA PASS → review_confirm=done |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · e2e @ review · PASS visual without PNG · feature completed @ FAIL

<!-- compact schemaVersion=1 role=review feature=tai-san-ai taskId=task_30f14733 -->
