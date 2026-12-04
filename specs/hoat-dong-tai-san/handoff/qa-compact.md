# Handoff compact — qa

schemaVersion: 1
feature: hoat-dong-tai-san
packKind: hub
role: qa
status: fail
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T08:36:16.000Z
taskId: task_3372905d
contentHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec
priorDevHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native dual hub · URL-MAP `/hoat-dong/tai-san` · api —)
- formPattern: N/A (hub · no submit)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (attempted)
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty · early-stop)
- align: blocked (no CORE PNG · **cấm** PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — Pixel_2 adb online (đủ RAM) trước re-QA
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native · BFF none · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · adb empty at gate
- DoR: **không PASS** · **không** yarn queue completed → queue `failed`

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · adb gate |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-hoat-dong-tai-san` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · blocked |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-HOAT-DONG-TAI-SAN `#sc-hoat-dong-tai-san` · LAY-ASSET · PH-HUB · data-testid=hoat-dong-tai-san
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/ios/index.html#sc-hoat-dong-tai-san
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/android/index.html#sc-hoat-dong-tai-san

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none · Step 4b N/A
- T-QA-HOAT-DONG-TAI-SAN: **fail**
- T-IOS/T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · adb empty after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/qa/store/hoat-dong-tai-san/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/qa/store/hoat-dong-tai-san/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=hoat-dong-tai-san taskId=task_3372905d -->
