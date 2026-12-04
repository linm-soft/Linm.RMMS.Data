# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-patrol-inspect
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T09:45:00.000Z
contentHash: sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a
taskId: task_fd2ffc38
autoApprove: ON
solution_confirm: approve
changeScope: edit_page
nextRole: team_lead

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- domain: Patrol/patrol · resources findings + sessions picker + reviewed-journal-lines · DOMAIN-MAP row applied · GAP-PH-DOMAIN-MAP resolved
- FormMode↔API: hub=nav · picker=GET sessions?patrolType=Tuần kiểm → sessionId required · list=GET findings?sessionId=&page&pageSize RO · journal=GET reviewed-journal-lines · detail=GET findings/{id} RO · auth=session next= · no Create/Edit write
- API mới: none · entity/migration: none/skip · parent JSON: n/a
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent PhPatrolInspect* · cấm findings-without-session
- TZ=n/a · XCO=n/a · SHARE=tenant_keep (autoApprove gates)
- Hub: `/cuc/tuan` patrolInspect/Sub bỏ placeholder → `/cuc/tuan/tuan-kiem` · twin `/hoat-dong/tuan` nếu hàng · cấm peer road · bare old route out
- DES-GRID / filterBar / report / GPS / write: N/A Out
- GAP-PH-ROUTE-ALIAS + GAP-PH-SESSION-ID: Design RESOLVED · Dev mount/picker
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolInspect | patrolInspect/Sub | Button/Nav | → /cuc/tuan/tuan-kiem · bỏ wait |
| hub.twin | same | Button/Nav | twin list nếu hàng |
| session.picker | Tuần kiểm | Select/List | sessions?patrolType=Tuần kiểm → sessionId |
| list.sessionId | sessionId | Query | required for findings |
| list.search | search | Text/Search | optional · giữ sessionId |
| list.row | code/kind/status/km/hangMuc/dueAt | ListRow | RO + pager |
| journal.lines | reviewed | ListRow RO | reviewed-journal-lines |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |
| detail.* | PatrolFindingDto | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/tuan/tuan-kiem |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/prototype/index.html
- mfeStdUrl=http://localhost:9301/web-rmms-ph-patrol-inspect
- productRoute=/cuc/tuan/tuan-kiem · /:id
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: List(+Detail RO) · API-01 GET …/patrol/sessions?patrolType=Tuần kiểm · API-02 GET …/patrol/findings?sessionId= · API-03 GET …/sessions/{id}/reviewed-journal-lines · API-04 GET …/findings/{id}
- TZ=n/a · XCO=n/a · SHARE=tenant_keep
- T-* (TL): hub wire · picker · findings+journal+detail Live · auth next= · mount alias · no invent PhPatrolInspect* · no write · sessionId required

## UNCLEAR
- GAP-PH-DOMAIN-MAP = resolved
- GAP-PH-ROUTE-ALIAS · GAP-PH-SESSION-ID → Dev mount/picker
- NOTE-PEER-ROAD · NOTE-OLD-ROUTE · NOTE-WRITE = Leave · NOTE-SCOPE CLOSED

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/STATUS.md
- next: team_lead · task/web-rmms-ph-patrol-inspect.md
