# Handoff compact — qa

schemaVersion: 1
feature: tai-san
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T20:40:00.000+07:00
taskId: task_160b4df9
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (hub · wallet Live + 5 tiles + rowGis + AH-07 · **cấm** typed CRUD)
- formPattern: N/A (hub · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · `--skip-start` · `--ios-phase=phase1_iphone`
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty @ CLI · early-stop)
- align: blocked (no CORE PNG · **cấm** PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — giữ Pixel_2 adb stable rồi re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native dual · BFF 3 GET · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.*** · **≠** cuc-tai-san
- GAP-F-TS-01/02: not proven E2E (no CORE)

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · early-stop |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-tai-san` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |
| walletTitle/Sub | Live route/count | not proven |
| tileKcht..Adjust | 5 tiles toast | not proven |
| rowGis | → ban-do | not proven |

## Screens / zones (ids only)
- DES-MOB-TS `#sc-tai-san` · AH-02…AH-07 · guestGate
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/ios/index.html#sc-tai-san
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/android/index.html#sc-tai-san

## API / tasks (ids only)
- API-01..03: BFF listen OK · UI GET not proven E2E
- FormMode↔API: hub N/A · read-only GET
- T-QA-TAI-SAN: **fail**
- T-IOS/T-AND: prior Dev PASS (không re-claim) · T-BE n/a

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · adb empty @ CLI after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/qa/store/tai-san/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/qa/store/tai-san/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/STATUS.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/handoff/dev-compact.md
