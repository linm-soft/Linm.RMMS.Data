# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-patrol-road
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb
writtenAt: 2026-11-14T09:00:00.000Z
taskId: task_f7160651
changeScope: edit_page
autoApprove: ON
e2eQa: ON (queued qa only)
nextRole: dev

## Decisions
- formPattern: Mobile List(+Detail RO) ≤430 · Kind B / DES-GRID / filterBar N/A
- DoD: hub 1 nút patrolRoad+Sub bỏ placeholder → `/cuc/tuan/tuan-duong` · twin nếu hàng · Live GET sessions?patrolType=Tuần đường&search&page&pageSize + detail RO · auth next= · alias std→product
- T-*: T-01 hub · T-02 twin · T-03 list Live · T-04 detail RO · T-05 auth+public · T-06 alias mount · T-07 Leave gate
- API: none mới · Mobile.Bff :5202 · cấm invent PhPatrolRoad* · cấm write · cấm ERP.* / Web BFF
- route_confirm: product Design-chốt · alias Dev mount (GAP-PH-ROUTE-ALIAS)
- GAP-PH-DOMAIN-MAP resolved · NOTE-PEER-INSPECT / NOTE-OLD-ROUTE Leave · NOTE-SCOPE closed
- e2e / start:std / build: QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolRoad | patrolRoad/Sub | Button/Nav | T-01 → product |
| hub.twin | same | Button/Nav | T-02 nếu hàng |
| list.search | search | Text/Search | T-03 Live |
| list.patrolType | Tuần đường | Query | AllowedPatrolTypes |
| list.row/pager | RO+pager | ListRow | T-03 |
| detail | PatrolSessionDto | Text RO | T-04 |
| auth.gate | login | Navigate | T-05 next= |
| alias.std | std route | Mount | T-06 |
| public.keep | /cuc+hotline | — | T-05 |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-road
- product: /cuc/tuan/tuan-duong · /:id

## API / tasks (ids only)
- API-01 GET …/patrol/sessions?patrolType=Tuần đường&search&page&pageSize
- API-02 GET …/patrol/sessions/{id} RO
- T-01..T-07 · AC-G01..G12
- next: /agent-dev · implement/web-rmms-ph-patrol-road.md

## UNCLEAR
- (none blocking) · GAP-PH-ROUTE-ALIAS → Dev T-06 · Leave peer/old-route

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/task/web-rmms-ph-patrol-road.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/design.md
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/po/requirement.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/STATUS.md
