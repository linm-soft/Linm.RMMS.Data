# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-plan-z1-routine
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a10ee507a56d3bb47486f5cc7f76d73baf2c7ef7c55f67d10f0f6b8fb2f12aba
writtenAt: 2026-11-14T01:05:00.000Z
taskId: task_00b67608
autoApprove: true
e2eQa: queued
dev_confirm: approve
sourceFormReady: no
changeScope: edit_page
route_confirm: hub-focus stub

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService · **no** P1 HTTP · Step 4b SKIP
- route: alias `/web-rmms-ph-plan-z1-routine` → Navigate `/cuc/ke-hoach` · **cấm** list `/khu-1/bao-duong`
- 1 nút planZone1×planRoutine · **giữ** data-placeholder=1 · **cấm** Nav list
- Auth: ActivityScreen guest → `/dang-nhap?next=/cuc/ke-hoach`
- yarn build PASS · BE untouched · E2E cấm @ Dev
- open: GAP-PH-WORKTYPE/ZONE/LIST-API/DOMAIN-MAP → Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone1 | planZone1 | Accordion | data-feature · expand only |
| hub.planRoutine | planRoutine | Placeholder | data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/ke-hoach |
| std.alias | PH-STD | Navigate | → /cuc/ke-hoach |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN deferred
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z1-routine
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/ui/prototype/index.html

## API / tasks (ids only)
- Live GET/Write: none · FormMode: Placeholder hub
- entity/migration/BFF invent: none
- T-UI-HUB/MOUNT/PLACE/AUTH/ALERT/UX/RESP/PROD · T-PERM-01 · T-BE-NONE-01: **done**
- T-QA-HUB/TYP/TAB: pending (queued e2e)
- APIs bound: none · debt: GAP Live list

## UNCLEAR
- none blocking Dev P1
- GAP-PH-* reopen when Live list

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/implement/web-rmms-ph-plan-z1-routine.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/handoff/team_lead-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/STATUS.md
