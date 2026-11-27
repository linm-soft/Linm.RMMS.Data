# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-plan-info
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55
writtenAt: 2026-11-14T00:35:00.000Z
taskId: task_204a3daf
autoApprove: true
e2eQa: queued
team_lead_confirm: approve
route_confirm: alias→product

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Maintenance + Mobile.Bff :5202
- route: alias `/web-rmms-ph-plan-info` → product `/cuc/ke-hoach/thong-tin` · twin hub/list
- Live: GET work-orders (+ {id} RO) · cấm workType= · write Out · cấm invent PlanInfo* · cấm ERP.*
- 1 nút hub planInfo (+ twin) · bỏ placeholder · siblings Out
- entity/migration: reuse WorkOrder / none · Step 4b skip
- open: GAP-PH-ROUTE-ALIAS → Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planInfo | planInfo | Button/Nav | → list · remove placeholder |
| list.search | search | Text/Search | API-01 ?search |
| list.row | Code…Progress | ListRow RO | API-01 |
| pager | page | Pager | page/pageSize |
| detail | DTO RO | Text RO | API-02 |
| auth.gate | login | Navigate | next= |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST · PH-LIST-TWIN · PH-01..05 · PH-10 · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-info

## API / tasks (ids only)
- FormMode↔API: hub nav · List↔API-01 · Detail↔API-02
- Kind B T-UI-FILTER/FORM/ACT/CFG/LEAVE-dirty · T-BE-CRUD/UISCHEMA/INIT · T-QA-CRUD/FORM/FILTER*: N/A
- ACTIVE T-*: T-UI-HUB-01 · T-UI-MOUNT-01 · T-UI-LIST-01 · T-UI-EMPTY-01 · T-UI-DETAIL-01 · T-UI-AUTH-01 · T-UI-ALERT-01 · T-UI-UX-01 · T-UI-RESP-01 · T-UI-PROD-01 · T-PERM-01 · T-BE-RO-01 · T-QA-LIST-01 · T-QA-TYP-01 · T-QA-TAB-01
- devSlash: /agent-dev (+ /dev-web-responsive · /dev-ui-review on RESP)
- deps: MOUNT→LIST→EMPTY/DETAIL/UX→RESP · AUTH→PERM · QA after Dev PASS

## UNCLEAR
- GAP-PH-ROUTE-ALIAS → Dev mount
- none blocking TL

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/task/web-rmms-ph-plan-info.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/design.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/be/solution-discovery.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/handoff/sa-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/STATUS.md
