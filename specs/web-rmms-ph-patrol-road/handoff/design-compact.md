# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-patrol-road
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb
writtenAt: 2026-11-14T08:45:00.000Z
taskId: task_aca36150
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: yes
real_view_parity: v1

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO) · N/A ERP Modal/Slideout · N/A Kind B
- 1 nút: hub `/cuc/tuan` (+ twin) LOOKUP `patrolRoad`+`patrolRoadSub` · **bỏ** placeholder · **giữ** Sub · Nav → `/cuc/tuan/tuan-duong`
- product list `/cuc/tuan/tuan-duong` · detail `/:id` · alias `/web-rmms-ph-patrol-road` → product (GAP-PH-ROUTE-ALIAS RESOLVED)
- Live: GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize (+ detail RO) · cấm invent PhPatrolRoad* · write Out
- Labels: useFormOptions web-rmms-activity / LOOKUP patrolRoad+Sub · cấm hardcode VN
- DES-GRID / LinErpListFilterBar / filter-bar / DES-RPT: N/A
- Leave: N/A dirty · cấm alert · GPS/map Out · peer inspect Out · bare old routes Out
- open→SA: GAP-PH-DOMAIN-MAP

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolRoad | patrolRoad/Sub | Button/Nav | drop placeholder · → /cuc/tuan/tuan-duong |
| hub.twin | same | Button/Nav | twin list nếu hàng có |
| list.search | search | Text/Search | Live GET |
| list.patrolType | Tuần đường | Query | AllowedPatrolTypes |
| list.row | code/route/status/date/user | ListRow | RO + pager |
| detail | PatrolSessionDto | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/tuan/tuan-duong |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-patrol-road
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-road
- product: /cuc/tuan/tuan-duong · /:id

## API / tasks (ids only)
- GET …/patrol/sessions?patrolType=Tuần đường&search&page&pageSize
- GET …/patrol/sessions/{id} RO
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · DES A–D PASS · AC-G01..G12

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA (Patrol sessions · cấm invent)
- GAP-PH-ROUTE-ALIAS → RESOLVED (alias → product)

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/STATUS.md
