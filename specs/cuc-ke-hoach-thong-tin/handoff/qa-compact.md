# Handoff compact — qa

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T19:28:00.000Z
taskId: task_0cea2711
contentHash: sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native) · formPattern: N/A (list RO)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · `--skip-start` · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty tại CLI · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual)
- open questions: none
- qa_fail_rollback: ổn định Pixel_2 adb rồi Pending capture / re-QA · giữ bundle store + skip-start
- next: **cấm** completed · queue failed · review pending · **cấm** re-run CLI trong task

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · blocked |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-ke-hoach-thong-tin` | FAIL · no PNG |
| P6-CORE | Android list | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-LIST `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · data-testid=cuc-ke-hoach-thong-tin
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin

## API / tasks (ids only)
- FormMode↔API: List RO → GET `maintenance/work-orders`
- T-QA-PLAN-INFO-LIST: **fail**
- T-IOS / T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (no emulator adb)
- BFF/API host listen: PASS · docker compose BFF rebuild: NuGet fail (skip-start)
- iOS/Android compile: prior Dev PASS

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/qa/store/cuc-ke-hoach-thong-tin/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/qa/store/cuc-ke-hoach-thong-tin/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin/STATUS.md
