# Handoff compact — review

schemaVersion: 1
feature: ban-do
packKind: map
role: review
status: blocked
skillVersion: 2026.08.31.2
writtenAt: 2026-11-19T00:15:00.000Z
taskId: task_95eae5a7
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (specs) · native reuse GisMap · **cấm** fork BanDo/
- formPattern: N/A (Map full · FormMode none)
- review_confirm: **fix_gaps** (autoApprove ON)
- findings counts: P0=2 · P1=2 · P2=0 · Must-align-design=0
- security: Keychain · X-Company-Id · no alert/demoItems map · PASS
- OMS R1–R11: doc PASS · runtime COND (no PNG)
- e2e crawl Step 5d: **SKIP** (roleOnly · **cấm** e2e) · ACT-03 N/A
- open questions: none · next=`qa_fail_rollback` → re-QA → re-review
- **cấm** phase=done · **cấm** mfeStdUrl

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | reuse · unproven E2E |
| overlayTs/Sc | Pin TS/SC | MapPin | — |
| corridor | Hành lang | Polyline | iOS |
| navLayers/List | Lớp/Danh sách | TextButton | dual OK |
| searchHint | Tìm… | SearchField | iOS P1 |

## Screens / zones (ids only)
- DES-MOB-BD `#sc-ban-do` · BD-00..08 · peer `#sc-gis-map`
- reviewUrl=`…/prototype/{ios,android}/index.html#sc-ban-do`
- PNG: **none** · GAP-MOB-E2E-VIS-01

## API / tasks (ids only)
- FormMode↔API: Map→GET gis/* · focus GetById · CRUD n/a
- gaps: GAP-QA-STORE-01/03 · GAP-MOB-E2E-VIS-01 · GAP-QA-REAL-01
- T-QA-BAN-DO prior FAIL · review **blocked**

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/qa/store/ban-do/CAPTURE.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/review/demo-parity.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/STATUS.md
