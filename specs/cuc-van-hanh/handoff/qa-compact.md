# Handoff compact — qa

schemaVersion: 1
feature: cuc-van-hanh
packKind: hub
role: qa
status: failed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T09:46:35.000Z
taskId: task_bbb5a91e
priorTaskId: task_fcd8f700
contentHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
analyHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile
verdict: fail

## Decisions
- changeScope: new_page (native dual hub · `/cuc/:khuKey/van-hanh` · GET dashboard)
- formPattern: N/A (hub KPI + date filter · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (emulator adb drop)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — giữ Pixel_2 adb stable rồi re-QA (giữ `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`)
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: GET cuc/zones/{code}/dashboard · BFF MobileApiProxy · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · GAP-QA-E2E-MOB-02 |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-van-hanh` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · adb drop |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-CUC-VAN-HANH `#sc-cuc-van-hanh` · data-testid=cuc-ops
- zones: NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/ios/index.html#sc-cuc-van-hanh
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/android/index.html#sc-cuc-van-hanh

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+from+to
- BFF: GET cuc/zones/{code}/dashboard · MobileApiProxy → CucBoardController
- T-QA-E2E: **fail**
- T-IOS-CVH / T-AND-CVH prior Dev PASS · **cấm** re-claim / assemble lần 2
- AC: AC-CVH-01..12 · AC-OUT-01 (device AC blocked — no capture)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · GAP-QA-E2E-MOB-02 emulator adb)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/qa/store/cuc-van-hanh/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/qa/store/cuc-van-hanh/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=cuc-van-hanh taskId=task_bbb5a91e -->
