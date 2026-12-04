# Handoff compact — qa

schemaVersion: 1
feature: cuc-ke-hoach
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T23:24:00.000Z
taskId: task_b8a9b38a
contentHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0
priorHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native dual hub · URL-MAP `/cuc/ke-hoach` · api —)
- formPattern: N/A (hub · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-01 · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (simctl launch + adb empty · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual)
- open questions: none
- qa_fail_rollback: store bundle `com.drvn.rmms.store` + Pixel_2 adb rồi Pending capture / re-QA · **cấm** re-run trong task
- next: **cấm** completed · queue failed · review pending · skip capture (default)

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · GAP-QA-E2E-MOB-01 |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-ke-hoach` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-CUC-KE-HOACH `#sc-cuc-ke-hoach` · LAY-PLAN · PH-HUB · data-testid=cuc-ke-hoach
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/ios/index.html#sc-cuc-ke-hoach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/android/index.html#sc-cuc-ke-hoach

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none · Step 4b N/A
- T-QA-CUC-KE-HOACH: **fail**
- T-IOS / T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (simctl launch + no adb)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/qa/store/cuc-ke-hoach/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/qa/store/cuc-ke-hoach/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/STATUS.md
