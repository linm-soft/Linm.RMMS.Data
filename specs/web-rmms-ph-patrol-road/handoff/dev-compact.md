# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-patrol-road
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb
writtenAt: 2026-11-14T09:15:00.000Z
taskId: task_a7f62587
autoApprove: ON
devSlash: /agent-dev
mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-road
mfeStdRoute: /web-rmms-ph-patrol-road
productRoute: /cuc/tuan/tuan-duong
peerStdUrl: http://localhost:9301/web-rmms-ph-patrol-road

## Decisions
- changeScope: edit_page · Mobile List(+Detail RO) ≤430 · Kind B/DES-GRID N/A
- FE: hub patrolRoad+Sub wire · alias→product · twin list · auth next= · toast no alert
- Live: GET patrol/sessions?patrolType=Tuần đường&search&page&pageSize · GET {id} RO
- BE: wire-only · reuse PatrolSession · Step4b **none** · DOMAIN-MAP Patrol · **cấm** PhPatrolRoad*/ERP.*
- Build: yarn build PASS · dotnet build sln PASS
- e2e/start:std: skipped (queued QA)
- Leave: peer inspect · bare /tuan-duong from hub
- next: /agent-qa* · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolRoad | patrolRoad/Sub | Button/Nav | → list · placeholder removed |
| hub.twin | same | Button/Nav | /hoat-dong/tuan |
| list.search | search | Text/Search | API-01 ?search |
| list.patrolType | Tuần đường | Query | AllowedPatrolTypes |
| list.row | code/route/status/date/user | ListRow RO | API-01 |
| pager | page | Pager | page/pageSize |
| detail | PatrolSessionDto | Text RO | API-02 · hide-null |
| auth.gate | login | Navigate | next= product |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01..05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- mfeStdUrl= http://localhost:9301/web-rmms-ph-patrol-road
- product= /cuc/tuan/tuan-duong · /:id · twin=/hoat-dong/tuan/tuan-duong

## API / tasks (ids only)
- GET mobile-bff/api/v1/patrol/sessions · GET …/{id}
- T-01..T-07 **done** · AC-G01..G12 ready QA
- T-QA-* pending QA

## Debt
- none P1 · E2E → QA · peer inspect Out

## UNCLEAR
- none · GAP-PH-ROUTE-ALIAS closed · DOMAIN-MAP resolved

## Full paths (Read only if needed)
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/implement/web-rmms-ph-patrol-road.md
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/task/web-rmms-ph-patrol-road.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/STATUS.md
