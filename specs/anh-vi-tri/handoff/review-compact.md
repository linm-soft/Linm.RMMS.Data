# Handoff compact — review

schemaVersion: 1
feature: anh-vi-tri
packKind: sheet
role: review
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T04:35:20.000Z
taskId: task_a7552f70
contentHash: sha256:anh-vi-tri-review-sheet-20261120
priorQaHash: sha256:anh-vi-tri-qa-sheet-20261120
analyHash: sha256:anh-vi-tri-control-hint-20261120
autoApprove: ON
e2eQa: ON
review_confirm: approve
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (BY-URL `/anh-vi-tri` · `#sheet-pgc` · peer photo-geo-capture keep)
- formPattern: still → gim 1 pin → meta → map HITL → files purpose=photo-geo-capture
- verdict: **PASS** · Must=0 · Could a11y id drift · Risk E2E infra (GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01)
- design↔dev↔sa: zones + files/* + Step 4b N/A aligned · **cấm** invent anh-vi-tri*/ERP.*/mfeStdUrl
- dual code: iOS+Android BY-URL + sheet zones present · Dev build prior PASS
- visual: skip (no CORE PNG) · **cấm** e2e/re-run ở Review
- debt: offline file upload queue = fail toast
- open questions: none
- next: pipeline review **confirmed** · residual re-QA capture ngoài role · **cấm** start role khác trong task

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| sheet-pgc | sheet owner | PASS dual |
| capture-preview / btn-shutter / gim-pin | capture | PASS |
| row-key/photog/distance/object | meta | PASS · meta-card wrapper Could |
| map-confirm / btn-use / btn-cancel | HITL CTA | PASS |
| modal-gps / banner | deny · conf | PASS · banner≠validation-banner Could |
| anh-vi-tri | BY-URL slug | PASS |

## Screens / zones (ids only)
- sheet-pgc · capture-preview · btn-shutter · gim-pin · meta-card(rows) · map-confirm · btn-use · btn-cancel · modal-gps · banner · anh-vi-tri
- PNG: none · reviewUrlIos/Android: prototype paths (design-compact)
- mfeStdUrl=cấm · demo=N/A

## API / tasks (ids only)
- files init/PUT/commit/GET purpose=photo-geo-capture · optional ai-vision/detect
- T-IOS-AVT / T-AND-AVT: Dev PASS · T-QA-AVT: e2e FAIL residual · T-BE/T-BFF n/a
- OUT: invent API · ERP.* · multi-pin · fake attachmentId · Step 4b

## VERIFY
- artifact STATUS review: PASS
- code spot dual: PASS
- e2e/visual: residual Risk · **cấm** yarn e2e/build ở role này
- review_confirm: approve · autoApprove ON

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/review/findings.md
- prior qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/handoff/qa-compact.md
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/STATUS.md
