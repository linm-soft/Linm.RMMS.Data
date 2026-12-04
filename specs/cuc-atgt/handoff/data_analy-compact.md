# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-atgt
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T06:44:31.000Z
contentHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
taskId: task_5181928d

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · BY-URL `/cuc/atgt` hub · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + auth + hero + 2 placeholder)
- twin pending_confirm: hoat-dong-atgt
- cấm invent listDeferred (`/cuc/atgt/ket-qua`) · typed CRUD · invent safety-report list path
- toolbar/export: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | An toàn giao thông | Text | LOOKUP safetyTitle · shield |
| heroPhoto | (safety) | Image | bg-safety-hq.jpg · decorative |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | no to · pending |
| rowResult | Kết quả xử lý | PlaceholderRow | no to · pending |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- `#sc-cuc-atgt` · `LAY-ATGT` · `PH-HUB`
- tabs: none
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: hoat-dong-atgt = pending_confirm (cấm auto start)
- OUT: listDeferred · Safety* invent · asset ATGT tile

## real-data
- §A/B: yes · §D map: none · §E: progress none

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-atgt.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/STATUS.md
