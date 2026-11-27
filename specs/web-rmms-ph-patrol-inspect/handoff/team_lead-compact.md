# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-patrol-inspect
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a
writtenAt: 2026-11-14T10:05:00.000Z
taskId: task_65397b4b
changeScope: edit_page
autoApprove: ON
e2eQa: ON (queued qa only)
nextRole: dev

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- route_confirm: mount_alias `/web-rmms-ph-patrol-inspect` → `/cuc/tuan/tuan-kiem` · detail `/:id` · twin `/hoat-dong/tuan` nếu hàng
- Hub: 1 nút patrolInspect+Sub · bỏ placeholder · Nav product list · cấm peer road / bare old
- Live: picker sessions?patrolType=Tuần kiểm → sessionId required → findings + journal + detail RO · cấm invent PhPatrolInspect* · cấm write · cấm ERP.*/Web BFF
- Auth next=/cuc/tuan/tuan-kiem · public /cuc+hotline keep
- Labels: useFormOptions web-rmms-activity / LOOKUP patrolInspect+Sub
- T-*: T-HUB · T-MOUNT · T-PICKER · T-LIST · T-JOURNAL · T-DETAIL · T-AUTH · T-LABEL · T-NEG · T-PARITY
- GAP DOMAIN/ROUTE/SESSION RESOLVED · Leave peer/old/write · API mới=none · migration=skip
- next: dev implement · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolInspect | patrolInspect/Sub | Button/Nav | T-HUB · → /cuc/tuan/tuan-kiem |
| hub.twin | same | Button/Nav | twin nếu hàng |
| session.picker | Tuần kiểm | Select/List | T-PICKER · sessions?patrolType= |
| list.sessionId | sessionId | Query | required |
| list.row | code/kind/status/km/hangMuc/dueAt | ListRow | T-LIST RO+pager |
| journal.lines | reviewed | ListRow RO | T-JOURNAL |
| detail | PatrolFindingDto | Text RO | T-DETAIL |
| auth.gate | login | Navigate | T-AUTH next= |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-inspect
- productRoute: /cuc/tuan/tuan-kiem · /:id

## API / tasks (ids only)
- API-01 GET …/patrol/sessions?patrolType=Tuần kiểm
- API-02 GET …/patrol/findings?sessionId=&page&pageSize
- API-03 GET …/sessions/{id}/reviewed-journal-lines
- API-04 GET …/findings/{id}
- T-HUB · T-MOUNT · T-PICKER · T-LIST · T-JOURNAL · T-DETAIL · T-AUTH · T-LABEL · T-NEG · T-PARITY
- AC-G01..G14 · Leave invent/write/peer/KindB/without-session

## UNCLEAR
- (none blocking) · GAP-PH-* RESOLVED · NOTE-* Leave closed for TL

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/task/web-rmms-ph-patrol-inspect.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/design.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/STATUS.md
- next: dev · implement/web-rmms-ph-patrol-inspect.md
