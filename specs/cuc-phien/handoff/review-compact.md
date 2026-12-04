# Handoff compact — review

schemaVersion: 1
feature: cuc-phien
packKind: list
role: review
status: blocked
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T16:21:30.000Z
taskId: task_dd12f3ca
contentHash: sha256:6f13c8deafc11123c01447d6044691a047ff80f43017214035f81344fb284bfb
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (native list `#sc-cuc-phien`)
- formPattern: N/A (read-only)
- review_confirm: **fix_gaps** (autoApprove=ON)
- align_confirm: blocked · GAP-MOB-E2E-VIS-01 (no CORE PNG)
- findings counts: P0 open=4 · Must align OPEN · security P0=0
- mfe / be: GET patrol/sessions · Mobile.Bff · Step 4b N/A · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none
- next: `/agent-qa*` `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · rồi review lại · **cấm** phase=done

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Tuần kiểm | Text | LOOKUP OK |
| filterZone | khu·kỳ | QueryParams RO | dual OK · vision defer |
| rowTitle | code\|\|route | Text ≥16 | dual OK · vision defer |
| empty/error/retry | … | EmptyChrome/Text/Button | dual OK |

## Screens / zones (ids only)
- DES-MOB-CUC-PHIEN `#sc-cuc-phien` · FILTER · ROW · EMPTY · ERROR
- PNG: **none** · store empty · CAPTURE FAIL
- reviewUrlIos/Android: ui/prototype/{ios,android}/index.html#sc-cuc-phien

## API / tasks (ids only)
- FormMode↔API: list → GET patrol/sessions
- T-IOS/T-AND: prior Dev PASS · T-QA: FAIL · T-REVIEW-ALIGN: FAIL
- GAP: GAP-QA-E2E-02 · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-03 · GAP-QA-REAL-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/qa/store/cuc-phien/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md
