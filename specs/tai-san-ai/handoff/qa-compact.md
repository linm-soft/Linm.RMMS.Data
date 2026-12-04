# Handoff compact — qa

schemaVersion: 1
feature: tai-san-ai
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T22:42:00.000Z
taskId: task_81fe2ee0
priorTaskId: task_b7f9aa4a
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: detect (Pattern B)
contentHashPrior: sha256:tsai-dev-20261120a
contentHash: sha256:tsai-qa-fail-20261119a
slash: /agent-qa-mobile
ios_test_phase: phase1_iphone

## Decisions
- changeScope: new_page · sheet detect Pattern B · uploads→POST detect · SCORE ẩn · **cấm** invent/Excel/ERP/mfeStdUrl
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · cases A11,A10,A9,A3,P6,P6-2 · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start --skip-build --ios-phase=phase1_iphone` · **cấm** start:std
- A10-BFF: **PASS** · A11-LAUNCH/A9-LOGIN: **PASS** (PNG 1320×2868) · A3/P6/P6-2: **FAIL** (no CORE)
- Maestro: iOS+Android assert `sc-home` FAIL after login · GAP-QA-STORE-01/03
- flow: auto-gen `qa/e2e/*.yaml` ≠ hub `#tile-ai`→`#sc-tai-san-ai` (GAP-QA-E2E-FLOW-01)
- visual: SKIP (no CORE) · **cấm** PASS static · GAP-MOB-E2E-VIS-01
- store_capture: **skip** (FAIL default) · **cấm** CLI/Maestro/xcodebuild/assemble ×2
- open questions: none
- next: queue **failed** → review `/agent-review-mobile` · qa_fail_rollback / Pending capture
- mfeStdUrl: — (**cấm**) · SCORE detect OUT not proven E2E

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-01 | Quay lại | BackButton | not captured |
| section AA-02 | Chụp TS / thiết bị mới | SectionLabel | not captured |
| photos AA-03 | Ảnh | PhotoRow + Camera | not captured |
| gps AA-04 | Vị trí định vị | Text RO | not captured |
| route AA-05 | Tuyến đường | SearchInput | not captured |
| patrolTrip AA-06 | Ca tuần | Text optional | not captured |
| nearbyWarn AA-07 | Cảnh báo gần | Banner soft | deferred opt |
| btnSend AA-08 | Gửi nhận diện | PrimaryButton | not captured |
| btnCancel AA-09 | Hủy | Secondary | not captured |
| errBanner / toast / guest / leave | … | Banner/Toast/Empty/Modal | not captured |

## Screens / zones (ids only)
- DES-MOB-TAI-SAN-AI · `#sc-tai-san-ai` · AA-01..AA-09 · guestGate · errBanner · leave-modal
- PNG: A11-LAUNCH · A9-LOGIN only · A3/P6 **missing**
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html#sc-tai-san-ai
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html#sc-tai-san-ai

## API / tasks (ids only)
- A10-BFF :5202 PASS · UI detect APIs not proven E2E
- T-QA-TAI-SAN-AI: **FAIL**
- T-IOS/T-AND: prior Dev PASS (không re-claim) · T-BE n/a
- debt: fix e2e yaml hub path · Pending capture

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · ok:false)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)
- visual Read CORE: SKIP

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/qa/store/tai-san-ai/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/qa/store/tai-san-ai/manifest.json
- e2e log: /tmp/e2e-qa-mobile-tai-san-ai.log
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Review | After QA fail · fix_gaps / qa_fail_rollback |
| QA re-run | Pending capture only · peer asset-ai flow · `--bundle-id=com.drvn.rmms.store` |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · QA CLI ×2 · PASS visual without PNG · completed @ FAIL

<!-- compact schemaVersion=1 role=qa feature=tai-san-ai taskId=task_81fe2ee0 -->
