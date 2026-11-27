# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-plan-z2-sudden
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1
writtenAt: 2026-11-14T02:55:00.000Z
taskId: task_fe47dea8
autoApprove: true
e2eQa: queued
dev_confirm: approve
sourceFormReady: no
changeScope: edit_page
route_confirm: hub-focus stub

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService · **no** P1 HTTP · Step 4b SKIP
- route: alias `/web-rmms-ph-plan-z2-sudden` → Navigate `/cuc/ke-hoach?focus=planZone2Sudden` · **cấm** list `/khu-2/dot-xuat`
- 1 nút planZone2×planEmergency · **giữ** data-placeholder=1 · **cấm** Nav list · scroll/highlight focus
- Auth: ActivityScreen guest → `/dang-nhap?next=/cuc/ke-hoach`
- yarn build PASS · BE no delta · dotnet build PASS · E2E cấm @ Dev
- open: GAP-PH-WORKTYPE/ZONE/LIST-API/DOMAIN-MAP → Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone2 | planZone2 | Accordion | expand · focus open |
| hub.planEmergency | planEmergency | Placeholder | data-placeholder=1 · data-feature · cấm Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/ke-hoach |
| std.alias | PH-STD | Navigate | → /cuc/ke-hoach?focus=planZone2Sudden |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN deferred
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z2-sudden
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/ui/prototype/index.html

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
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/implement/web-rmms-ph-plan-z2-sudden.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/handoff/team_lead-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/STATUS.md
