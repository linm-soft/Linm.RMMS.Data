# Handoff compact — qa

schemaVersion: 1
feature: tai-san-danh-sach
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T14:15:00.000Z
taskId: task_5a03726f
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (list+detail RO same-slug · **cấm** typed CRUD/PUT)
- formPattern: N/A (list+detail RO · Leave dirty N/A)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2 · `--skip-start`
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (simctl launch `org.linmsoft.rmms` · early-stop)
- align: blocked (no CORE PNG · **cấm** PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: Pending capture — re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- next: **cấm** completed · queue **failed** · review pending · store_capture=skip
- mfe / be: native dual · GET asset/road-assets+/{id} · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- Maestro flows prepared: `qa/e2e/ios.yaml` · `android.yaml` · `CLICKABLES.md` (not executed)

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · simctl launch |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-tai-san-danh-sach` | FAIL · no PNG |
| P6-CORE | Android list | FAIL · early-stop |
| P6-CORE-2 | Android fold | FAIL · no PNG |
| search AL-03 | debounce 320 | not proven |
| row-asset-0 | list row | not proven |
| detail/pin | ?id= · ban-do | not proven |

## Screens / zones (ids only)
- DES-MOB-ASSET-LIST `#sc-tai-san-danh-sach` · AL-03…AL-13 · guestGate · hub `#sc-tai-san` `#tile-list`
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach

## API / tasks (ids only)
- GET asset/road-assets · GET /{id}: BFF listen OK · UI GET not proven E2E
- FormMode↔API: List/Detail RO · CRUD n/a
- T-QA-TAI-SAN-DANH-SACH: **fail**
- T-IOS/T-AND: prior Dev PASS (không re-claim) · T-BE n/a

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · simctl launch after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/qa/store/tai-san-danh-sach/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/qa/store/tai-san-danh-sach/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/STATUS.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/handoff/dev-compact.md

<!-- compact schemaVersion=1 role=qa feature=tai-san-danh-sach taskId=task_5a03726f -->
