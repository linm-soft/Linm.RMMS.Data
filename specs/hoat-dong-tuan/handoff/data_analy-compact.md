# Handoff compact — data_analy

schemaVersion: 1
feature: hoat-dong-tuan
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:59:29.000Z
contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
taskId: task_83f4328a

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · BY-URL `/hoat-dong/tuan` hub · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + auth + 2 live tiles)
- twin cite: cuc-tuan (done · share PatrolActivityPage · không overwrite)
- sibling pending_confirm: hoat-dong-tuan-tuan-duong · hoat-dong-tuan-tuan-kiem
- cấm invent tile / typed CRUD / bind GET patrol/* trên hub
- toolbar/export: none
- parent: hoat-dong · Back → hoat-dong · login next=/hoat-dong/tuan

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP patrolTitle · tools |
| tileRoad | Tuần đường | HubTile | → hoat-dong-tuan-tuan-duong · pic a |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | Text | LOOKUP patrolRoadSub |
| tileInspect | Tuần kiểm | HubTile | → hoat-dong-tuan-tuan-kiem · pic b |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng… | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- `#sc-hoat-dong-tuan` · `LAY-PAT` · `PH-HUB`
- tabs: none · filter/toolbar/export: none
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- sibling cite: GET /patrol/sessions · GET /patrol/findings (không bind hub)
- enqueue: hoat-dong-tuan-tuan-duong · hoat-dong-tuan-tuan-kiem = pending_confirm (cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/hoat-dong-tuan.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/STATUS.md
