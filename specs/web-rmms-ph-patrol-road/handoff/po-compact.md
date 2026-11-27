# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-patrol-road
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb
writtenAt: 2026-11-14T08:36:27.538Z
taskId: task_a5809029
changeScope: edit_page
autoApprove: ON
e2eQa: ON (queued qa only)

## Decisions
- DoD: 1 nút hub `/cuc/tuan` road · giữ patrolRoad/Sub · bỏ pending · → `/cuc/tuan/tuan-duong`
- Twin `/hoat-dong/tuan` + list nếu hàng có · cấm nút anh em / bare old routes
- Live GET patrol/sessions?patrolType=Tuần đường&search&page&pageSize (+ detail RO) · cấm write P1 · cấm invent PhPatrolRoad* · cấm ERP.* / Web BFF
- Auth next= · giữ `/cuc`+hotline · phone ≤430 · toast retry · cấm alert/mock
- filterBar Kind B: N/A · GPS/Map out · NOTE-SCOPE closed edit_page Mobile
- Grid AC: AC-G01..G12 · Leave §2 requirement

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolRoad | patrolRoad/Sub | Button/Nav | → product list |
| list.search | search | Text/Search | Live GET |
| list.patrolType | Tuần đường | Query | AllowedPatrolTypes |
| list.row | code/route/status/date/user | ListRow | RO |
| detail | PatrolSessionDto | Text RO | GET {id} |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-road · product `/cuc/tuan/tuan-duong`

## API / tasks (ids only)
- GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize
- GET …/patrol/sessions/{id} RO
- Auth /dang-nhap?next=
- AC-G01..G12 · Leave peer inspect / write / invent / Kind B

## UNCLEAR
- GAP-PH-DOMAIN-MAP (SA) · GAP-PH-ROUTE-ALIAS (Design/Dev)
- NOTE-PEER-INSPECT · NOTE-OLD-ROUTE = Leave

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/STATUS.md
