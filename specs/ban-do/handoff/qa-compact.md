# Handoff compact — qa

schemaVersion: 1
feature: ban-do
packKind: map
role: qa
status: blocked
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T17:09:33.000Z
taskId: task_ae19cda6
slash: /agent-qa-mobile

## Decisions
- changeScope: new_page (specs) · native reuse GisMap · **cấm** fork BanDo/
- formPattern: N/A (Map full · FormMode none)
- e2eQa: ON · yarn e2e-qa-mobile **1×** · ios_test_phase=phase1_iphone · A4 DEFER
- store_qa: run_store · capture **skip** (CLI FAIL)
- verdict: **FAIL** · **cấm** completed / phase=review
- T-QA-BAN-DO: FAIL · A10-BFF PASS · launch iOS FAIL
- root: CLI default launch `org.linmsoft.rmms` ≠ sim installed `com.drvn.rmms.store`
- infra: API/BFF host :5101/:5202 healthy · docker rebuild NU1301 401 · Pixel_2 `-no-window`
- open questions: none · next=`qa_fail_rollback`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | not proven E2E |
| overlayTs/Sc | Pin TS/SC | MapPin | — |
| corridor | Hành lang | Polyline | iOS chrome |
| navLayers/List | Lớp/Danh sách | TextButton | dual |
| searchHint | Tìm… | SearchField | iOS P1 |

## Screens / zones (ids only)
- DES-MOB-BD `#sc-ban-do` · BD-00..08 · peer `#sc-gis-map`
- PNG: **none** (qa/screens empty)
- store: qa/store/ban-do/ CAPTURE+manifest FAIL

## API / tasks (ids only)
- FormMode↔API: Map→GET gis/* · focus GetById · CRUD n/a
- T-QA-BAN-DO **FAIL** · gaps GAP-QA-STORE-01 · GAP-QA-STORE-03
- A10-BFF **PASS** · OUT: mfeStdUrl · CLI lần 2 · static-only PASS

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/qa/store/ban-do/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/qa/store/ban-do/manifest.json
- prior compact: …/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/STATUS.md
