# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-plan-info
packKind: list
role: qa
status: blocked
skillVersion: 2026.09.05.03
contentHash: sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55
writtenAt: 2026-11-14T00:45:00.000Z
taskId: task_963da713
autoApprove: ON
e2eQa: ON
verdict: FAIL
method: e2e runtime · start:std + docker + yarn e2e-qa --skip-start

## Decisions
- changeScope: edit_page · Mobile List(+Detail RO) · Kind B/filterBar N/A
- CLI S0/S1/QA-20 ok:true ≠ visual — **cấm** pass
- S0/S1: actual=Tuần đường skeleton · expect=PH-LIST plan-info → GAP-QA-FEAT/DESIGN/ENDUSER/VIS-01
- QA-20: `/web-rmms-ph-plan-info/new` → 404 (RO · no create) · GAP-QA-QA20-RO
- std restart: kill PID webpack:9301 only · no broad node kill
- next: queue failed · qa_fail_rollback · **cấm** phase=done

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planInfo | planInfo | Button/Nav | not verified live |
| list.search | search | Text/Search | not on S0 |
| list.row | Code…Progress | ListRow RO | not on S0 |
| detail | DTO RO | Text RO | blocked |
| auth.gate | login | Navigate | env login used |

## Screens / zones (ids only)
- expect PH-LIST · actual wrong (patrol home) · QA-20 404
- PNG: specs/web-rmms-ph-plan-info/qa/screens/S0.png · S1.png · QA-20.png
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-info

## API / tasks (ids only)
- T-QA-LIST-01 FAIL · T-QA-TYP/TAB blocked · FILTER/CRUD/FORM N/A
- Live GET work-orders not evidenced on captured UI

## UNCLEAR
- none blocking write · root cause → Dev route `/m` basename vs STATUS url

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/qa/scenarios.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/handoff/dev-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/STATUS.md
