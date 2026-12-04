# Handoff compact — qa

schemaVersion: 1
feature: cuc-dbvn
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T21:18:00.000Z
taskId: task_c222f20a
contentHash: sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54

## Decisions
- changeScope: new_page (hub `/cuc/dbvn`)
- formPattern: N/A
- e2eQa: ON · yarn e2e-qa-mobile --ios-phase=phase1_iphone · **1 run HARD**
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-03
- align: blocked (no CORE PNG · cấm PASS visual)
- open questions: none
- qa_fail_rollback: pass `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (CLI default `org.linmsoft.rmms` ≠ installed) · rồi board Pending capture / re-QA
- next: **cấm** completed · queue failed · review pending · store_capture=skip

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · wrong bundleId |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS hub `#sc-cuc-dbvn` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · no PNG |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- `#sc-cuc-dbvn` · DES-MOB-CUC-DBVN · HERO · ROWS · CHIP
- PNG: **none** under `qa/screens/` · store empty
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none trên slug · host API/BFF listen
- T-QA-CUC-DBVN: **fail**
- T-IOS-CUC-DBVN / T-AND-CUC-DBVN: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (simctl launch · 1 run)
- BFF docker :5202 healthy · API :5101 healthy
- iOS/Android compile: prior Dev PASS
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/qa/store/cuc-dbvn/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/qa/store/cuc-dbvn/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/STATUS.md
