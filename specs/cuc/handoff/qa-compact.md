# Handoff compact — qa

schemaVersion: 1
feature: cuc
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T15:35:00.000Z
taskId: task_e760f491
contentHash: sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc

## Decisions
- changeScope: new_page (hub `/cuc`)
- formPattern: N/A
- e2eQa: ON · yarn e2e-qa-mobile --ios-phase=phase1_iphone --skip-start · **1 run HARD**
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-03
- align: blocked (no CORE PNG · cấm PASS visual)
- open questions: none
- qa_fail_rollback: pass `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (CLI default `org.linmsoft.rmms` ≠ installed) · rồi board Pending capture / re-QA
- next: **cấm** completed · queue failed · review pending

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · wrong bundleId |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS hub `#sc-cuc` | FAIL · no PNG |
| P6-CORE | Android hub | FAIL · no PNG |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- `#sc-cuc` · DES-MOB-CUC · BRAND · DOORS
- PNG: **none** under `qa/screens/` · store empty
- reviewUrlIos=…/prototype/ios/index.html#sc-cuc
- reviewUrlAndroid=…/prototype/android/index.html#sc-cuc

## API / tasks (ids only)
- FormMode↔API: N/A · BFF none trên slug · host API/BFF listen
- T-QA-CUC: **fail**
- T-IOS-CUC / T-AND-CUC: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (simctl launch)
- BFF `dotnet build`: PASS (host)
- iOS/Android compile: prior Dev PASS
- docker compose rebuild: NuGet auth fail · skipped via host `--skip-start`

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/qa/store/cuc/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/qa/store/cuc/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/STATUS.md
