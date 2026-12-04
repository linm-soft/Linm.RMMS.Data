# Handoff compact — qa

schemaVersion: 1
feature: cuc-tai-san
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:05:00.000Z
taskId: task_ab6f36b5
contentHash: sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522
priorHash: sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native dual hub · URL-MAP `/cuc/tai-san` · api —)
- formPattern: N/A (hub · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundleId/package: `com.drvn.rmms.store` · ios-phase=`phase1_iphone`
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual)
- open questions: none
- qa_fail_rollback: boot Pixel_2 adb rồi Pending capture / re-QA · **cấm** re-run trong task
- next: **cấm** completed · queue failed · review pending · store_capture=skip

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · early-stop |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-tai-san` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-CUC-TAI-SAN `#sc-cuc-tai-san` · LAY-ASSET · PH-HUB · data-testid=cuc-tai-san
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/ios/index.html#sc-cuc-tai-san
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/android/index.html#sc-cuc-tai-san

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none · Step 4b N/A
- T-QA-CUC-TAI-SAN: **fail**
- T-IOS / T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · no adb emulator)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/qa/store/cuc-tai-san/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/qa/store/cuc-tai-san/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/STATUS.md
