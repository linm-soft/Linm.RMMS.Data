# Handoff compact — qa

schemaVersion: 1
feature: cuc-tuan-tuan-kiem
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:37:04.000Z
taskId: task_3a06f891
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (native dual list RO · GET patrol/sessions?patrolType=Tuần kiểm)
- formPattern: N/A (session picker + search + findings + journal + pager · no write)
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · cases A11,A10,A9,A3,P6,P6-2
- bundle: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (installed on Booted sim)
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- open questions: none
- qa_fail_rollback: boot Pixel_2 adb (đủ RAM) + keep store bundle rồi Pending capture / re-QA
- next: **cấm** completed · queue **failed** · review pending · skip capture (default)
- mfe / be: GET patrol/sessions+findings+reviewed-journal-lines · host :5101/:5202 listen · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · early-stop (adb gate) |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#sc-cuc-tuan-tuan-kiem` | FAIL · no PNG |
| P6-CORE | Android list | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-CTTK `#sc-cuc-tuan-tuan-kiem` · PH-00..05 · data-testid=cuc-tuan-tuan-kiem
- PNG: **none** under `qa/screens/`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem

## API / tasks (ids only)
- FormMode↔API: RO GET patrol/sessions (Tuần kiểm) + findings(sessionId) + reviewed-journal-lines · pageSize 20
- T-QA-CTTK: **fail**
- T-IOS / T-AND: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (adb empty · early-stop · 1 run)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/qa/store/cuc-tuan-tuan-kiem/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/qa/store/cuc-tuan-tuan-kiem/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/STATUS.md

## Handoff → review
- Next: `/agent-review-mobile` · skip capture (default) · enqueue review code
- Must: findings · review_confirm · **cấm** ship while GAP-QA-E2E-MOB-02 / GAP-MOB-E2E-VIS-01 OPEN
- Rollback: board `qa_fail_rollback` → Pending capture khi queue xong
