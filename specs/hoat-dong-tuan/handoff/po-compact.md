# Handoff compact — po

schemaVersion: 1
feature: hoat-dong-tuan
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:05:00.000Z
contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
priorHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
taskId: task_7590680a

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · BY-URL `/hoat-dong/tuan` hub · api — · BFF none · Step 4b skip · cấm ERP.* · cấm mfeStdUrl
- DoD: auth + title LOOKUP + 2 live tiles · Back → hoat-dong · dual iOS/Android
- open questions: none
- twin cite: cuc-tuan (done · share PatrolActivityPage · không overwrite)
- sibling pending_confirm: hoat-dong-tuan-tuan-duong · hoat-dong-tuan-tuan-kiem (cấm auto start)
- cấm invent tile / typed CRUD / bind GET patrol/* trên hub
- toolbar/export/filter: none
- parent: hoat-dong · login next=/hoat-dong/tuan
- autoApprove: ON · e2eQa: ON (queued QA only)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP patrolTitle · tools |
| tileRoad | Tuần đường | HubTile | → hoat-dong-tuan-tuan-duong · pic a |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | Text | LOOKUP patrolRoadSub |
| tileInspect | Tuần kiểm | HubTile | → hoat-dong-tuan-tuan-kiem · pic b |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng… | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- SC-01 `#sc-hoat-dong-tuan` · `LAY-PAT` · `PH-HUB`
- tabs: none · filter/toolbar/export: none
- AC: AC-HUB-01…07 (auth · 2 tiles · back · api none · dual · offline · OUT)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- sibling cite: GET /patrol/sessions · GET /patrol/findings (không bind hub)
- enqueue: hoat-dong-tuan-tuan-duong · hoat-dong-tuan-tuan-kiem = pending_confirm (cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/STATUS.md
