# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-ke-hoach
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T23:05:00.000Z
contentHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · BY-URL `/cuc/ke-hoach` hub · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + auth + planInfo nav + 4 zones + placeholder kids)
- twin pending_confirm: hoat-dong-ke-hoach
- cấm invent kid BY-URL / typed CRUD / work-orders bind trên hub
- toolbar/export: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal |
| rowPlanInfo | Thông tin chung | HubRow | → cuc-ke-hoach-thong-tin |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP planZone1..4 |
| kidRoutine/Periodic/Emergency | BD thường xuyên / SC định kỳ / SC đột xuất | PlaceholderRow | ×4 · pending · no route |
| pendingCopy | Chưa có màn hình. | Text | placeholder |

## Screens / zones (ids only)
- `#sc-cuc-ke-hoach` · `LAY-PLAN` · `PH-HUB`
- tabs: none
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- sibling cite: cuc-ke-hoach-thong-tin GET work-orders (không bind hub)
- enqueue: hoat-dong-ke-hoach = pending_confirm (cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-ke-hoach.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/STATUS.md
