# Handoff compact — qa

schemaVersion: 1
feature: cuc-phien
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T16:17:49.000Z
taskId: task_d63f365c
autoApprove: ON
e2eQa: ON
ios_test_phase: phase1_iphone

## Decisions
- changeScope: new_page (native) · dual iOS+Android
- formPattern: N/A (read-only list)
- verdict: **FAIL** · T-QA-CUC-PHIEN
- GAP: `GAP-QA-E2E-02` — simctl launch `org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4)
- CLI: yarn e2e-qa-mobile **1 lần** · A10-BFF PASS · A11+ blocked · PNG missing
- capture: **skip** (FAIL default) · **cấm** re-run CLI/Maestro/xcodebuild/assemble
- visual align: blocked (no CORE PNG) · **cấm** claim Aligned
- mfe / be: GET patrol/sessions · host :5101/:5202 listen · **cấm** mfeStdUrl · **cấm ERP.***
- open questions: none · next board `qa_fail_rollback`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Tuần kiểm | Text | not verified live |
| filterZone | khu·kỳ | QueryParams RO | not verified live |
| rowTitle | code\|\|route | Text ≥16 | not verified live |
| empty/error/retry | … | EmptyChrome/Text/Button | not verified live |

## Screens / zones (ids only)
- DES-MOB-CUC-PHIEN `#sc-cuc-phien` · FILTER · ROW · EMPTY · ERROR
- PNG: `qa/screens/` **empty** · store CAPTURE FAIL
- reviewUrlIos/Android: ui/prototype/{ios,android}/index.html#sc-cuc-phien

## API / tasks (ids only)
- FormMode↔API: list → GET patrol/sessions
- T-QA-CUC-PHIEN · **FAIL** · queue → failed
- A10-BFF PASS · A11-LAUNCH FAIL · A9/A3/P6 FAIL

## UNCLEAR
- none (launch fail is conclusive for this run)

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/qa/store/cuc-phien/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/qa/store/cuc-phien/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md
