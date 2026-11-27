# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-layout
packKind: list
role: qa
status: blocked
skillVersion: 2026.09.05.03
contentHash: sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009
writtenAt: 2026-11-14T04:15:00.000Z
taskId: task_d09a28fb
autoApprove: ON
e2eQa: ON
verdict: FAIL

## Decisions
- changeScope: edit_page · formPattern: Full page phone hub/nav · Kind B N/A
- method: e2e runtime · start:std :9301 + docker WebService + Mobile.Bff :5202 + yarn e2e-qa
- S0 FAIL GAP-QA-E2E-BLANK-01 (splash / blank-by-size)
- S1 CLI PASS ≠ visual — actual web-rmms-mobile-a Tuần đường · GAP-QA-FEAT-01/ENDUSER-01/DESIGN-01/TITLE-01
- QA-20 CLI PASS ≠ visual — 404 `/web-rmms-layout/new` · GAP-QA-DESIGN-01
- auth next=/cuc/dbvn ignored → /m/tuan-duong · GAP-QA-AUTH-NEXT-01
- partial OK: `/cuc` doors LAY-M1 · VI UTF-8 · docker+std up · no kill worker
- queue: failed · qa_fail_rollback · **cấm** phase=done · **cấm** silent fix
- next: Dev qa_fix_plan (keep /cuc/dbvn after next= · alias→LAY-HUB)

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| door.* | Button/Nav | `/cuc` LAY-M1 **PASS** probe |
| hub.6 | Button/Nav | **FAIL** — staff land tuan-duong |
| menu tờ | Nav | **FAIL** — không tới hub |
| auth.gate | Button | **FAIL** next= ignored |
| child hubs | Placeholder | untested (blocked by hub) |

## Screens / zones (ids only)
- Expect: LAY-00 · LAY-M1 · LAY-HUB · LAY-ASSET · LAY-MAP · LAY-MAIL · LAY-PLAN… · auth.gate
- Actual S0: splash · S1: UA-00 mobile-a · QA-20: 404
- PNG: specs/web-rmms-layout/qa/screens/S0.png · S1.png · QA-20.png
- mfeStdUrl=http://localhost:9301/web-rmms-layout

## API / tasks (ids only)
- T-QA-LAY-01 FAIL · T-QA-TAB-01 FAIL · T-QA-VI-ENC-01 PASS · FILTER/CRUD WAIVE
- FormMode↔API: nav session — auth next broken
- N/A: T-QA-FILTER* · T-QA-CRUD

## UNCLEAR
- none new · P0 gaps above block Review

## Full paths (Read only if needed)
- qa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/qa/scenarios.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/STATUS.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/implement/web-rmms-layout.md
- next: Dev qa_fix_plan · re-QA
