# Handoff compact — qa

schemaVersion: 1
feature: cuc-tuan
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:37:42.000Z
taskId: task_df652e5d
contentHash: sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa
priorHash: sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native dual hub · URL-MAP `/cuc/tuan` · api —)
- formPattern: N/A (hub · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (installed sim+emu)
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty @ CLI · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — giữ Pixel_2 adb stable rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · BFF none · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- twin: hoat-dong-tuan pending_confirm

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · early-stop |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-tuan` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-CUC-TUAN `#sc-cuc-tuan` · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT · data-testid=cuc-tuan
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/ios/index.html#sc-cuc-tuan
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/android/index.html#sc-cuc-tuan

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none · Step 4b N/A
- T-QA-CTHUB: **fail**
- T-IOS-CTHUB / T-AND-CTHUB: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · adb empty @ CLI after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/qa/store/cuc-tuan/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/qa/store/cuc-tuan/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/STATUS.md
