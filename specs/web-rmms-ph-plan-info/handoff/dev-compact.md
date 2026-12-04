# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-plan-info
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55
writtenAt: 2026-11-14T00:55:00.000Z
taskId: task_d7722474
autoApprove: ON
devSlash: /agent-dev
mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-info
mfeStdRoute: /web-rmms-ph-plan-info
productRoute: /cuc/ke-hoach/thong-tin
peerStdUrl: http://localhost:9301/web-rmms-ph-plan-info

## Decisions
- changeScope: edit_page · Mobile List(+Detail RO) ≤430 · Kind B/DES-GRID N/A
- FE: PlanHub planInfo wire · alias→product · twin list · auth next= · toast no native alert
- Live: GET work-orders (?search/page/pageSize · **cấm** workType=) · GET {id} RO
- BE: wire-only · reuse WorkOrder · Step4b **none** · DOMAIN-MAP Maintenance · **cấm** PlanInfo*/ERP.*
- Build: yarn build PASS · dotnet build sln PASS
- e2e/start:std: skipped (queued QA)
- next: /agent-qa* · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planInfo | planInfo | Button/Nav | → list · placeholder removed |
| list.search | search | Text/Search | API-01 ?search |
| list.row | Code…Progress | ListRow RO | API-01 |
| pager | page | Pager | page/pageSize |
| detail | DTO RO | Text RO | API-02 |
| auth.gate | login | Navigate | next= product |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST · PH-LIST-TWIN · PH-01..05 · PH-10 · PH-AUTH · PH-PUBLIC
- mfeStdUrl= http://localhost:9301/web-rmms-ph-plan-info
- peerStdUrl= http://localhost:9301/web-rmms-ph-plan-info

## API / tasks (ids only)
- GET mobile-bff/api/v1/maintenance/work-orders · GET …/{id}
- T-UI-HUB/MOUNT/LIST/EMPTY/DETAIL/AUTH/ALERT/UX/RESP/PROD · T-PERM · T-BE-RO **done**
- T-QA-LIST/TYP/TAB pending QA

## Debt
- none P1 · E2E → QA

## UNCLEAR
- none · GAP-PH-ROUTE-ALIAS closed

## Full paths (Read only if needed)
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/implement/web-rmms-ph-plan-info.md
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/task/web-rmms-ph-plan-info.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/STATUS.md
