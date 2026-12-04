# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-plan-z2-sudden
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1
writtenAt: 2026-11-14T02:50:00.000Z
taskId: task_0dfad6f5
autoApprove: true
e2eQa: queued
team_lead_confirm: approve
route_confirm: hub-focus stub
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService + Mobile.Bff :5202 · **no** P1 HTTP
- route: alias `/web-rmms-ph-plan-z2-sudden` = hub-focus · **cấm** mount list `/khu-2/dot-xuat` P1
- Live: **none** · cite only work-orders / departments|org-units · write Out · cấm invent Zone2Sudden* · cấm ERP.* · cấm map workType (literal emergency = bẫy)
- 1 nút planZone2×planEmergency · **giữ** data-placeholder=1 · **cấm** Nav list · siblings Out
- meta: data-feature + focus planZone2Sudden · cấm Nav
- entity/migration: none · Step 4b skip · TZ/XCO/SHARE: none/none/n/a
- open: GAP-PH-ROUTE-ALIAS/META-ATTR→Dev hub-focus · WORKTYPE/ZONE/LIST-API→BE when Live · DOMAIN-MAP reopen Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone2 | planZone2 | Accordion | LOOKUP · expand only |
| hub.planEmergency | planEmergency | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/ke-hoach |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN deferred
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z2-sudden

## API / tasks (ids only)
- FormMode↔API: Placeholder hub · no Live
- Kind B T-UI-FILTER/FORM/ACT/CFG/LEAVE-dirty · T-UI-LIST/EMPTY/DETAIL · T-BE-CRUD/UISCHEMA/INIT/RO · T-QA-CRUD/FORM/FILTER/LIST*: N/A
- ACTIVE T-*: T-UI-HUB-01 · T-UI-MOUNT-01 · T-UI-PLACE-01 · T-UI-AUTH-01 · T-UI-ALERT-01 · T-UI-UX-01 · T-UI-RESP-01 · T-UI-PROD-01 · T-PERM-01 · T-BE-NONE-01 · T-QA-HUB-01 · T-QA-TYP-01 · T-QA-TAB-01
- devSlash: /agent-dev (+ /dev-web-responsive · /dev-ui-review on RESP)
- deps: HUB→PLACE/UX→RESP · AUTH→PERM · QA after Dev PASS

## UNCLEAR
- GAP-PH-ROUTE-ALIAS → Dev hub-focus (no list)
- GAP-PH-META-ATTR → Dev meta-only · cấm Nav
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API → BE when Live
- GAP-PH-DOMAIN-MAP → SA reopen when Live
- none blocking TL

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/task/web-rmms-ph-plan-z2-sudden.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/ui/design.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/be/solution-discovery.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/handoff/sa-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/STATUS.md
