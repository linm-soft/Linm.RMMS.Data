# Handoff compact — data_analy

schemaVersion: 1
feature: hoat-dong-ke-hoach
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T06:33:40.000Z
contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
taskId: task_95e21434

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · BY-URL `/hoat-dong/ke-hoach` hub · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + auth + planInfo nav + 4 zones + placeholder kids)
- twin cite: cuc-ke-hoach (done · share PlanHubPage · không overwrite)
- sibling pending_confirm: hoat-dong-ke-hoach-thong-tin (+ detail qua list)
- cấm invent kid BY-URL / typed CRUD / work-orders bind trên hub
- toolbar/export: none
- parent: hoat-dong · Back → hoat-dong · login next=/hoat-dong/ke-hoach

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal |
| rowPlanInfo | Thông tin chung | HubRow | → hoat-dong-ke-hoach-thong-tin · planInfoListBase twin |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP planZone1..4 |
| kidRoutine/Periodic/Emergency | BD thường xuyên / SC định kỳ / SC đột xuất | PlaceholderRow | ×4 · pending · no route |
| pendingCopy | Chưa có màn hình. | Text | placeholder |

## Screens / zones (ids only)
- `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` · `PH-HUB`
- tabs: none · filter/toolbar/export: none
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- sibling cite: GET /maintenance/work-orders (không bind hub)
- enqueue: hoat-dong-ke-hoach-thong-tin = pending_confirm (cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/hoat-dong-ke-hoach.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/STATUS.md
