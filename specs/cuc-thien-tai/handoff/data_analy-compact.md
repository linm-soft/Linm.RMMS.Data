# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-thien-tai
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:36:07.000Z
contentHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
taskId: task_a13db312

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · BY-URL `/cuc/thien-tai` hub · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + auth + hero + 4 placeholder)
- twin pending_confirm: hoat-dong-thien-tai
- cấm invent listDeferred (van-ban/du-bao/ung-pho/ket-qua) · typed CRUD · rpt-thien-tai bind
- toolbar/export: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Phòng chống thiên tai | Text | LOOKUP stormTitle · cloud |
| heroPhoto | (storm) | Image | bg-storm-hq.jpg · decorative |
| rowDoc | Văn bản chỉ đạo | PlaceholderRow | no to · pending |
| rowForecast | Dự báo | PlaceholderRow | no to · pending |
| rowWork | Hoạt động | PlaceholderRow | no to · pending |
| rowResult | Kết quả | PlaceholderRow | no to · pending |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- `#sc-cuc-thien-tai` · `LAY-STORM` · `PH-HUB`
- tabs: none
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: hoat-dong-thien-tai = pending_confirm (cấm auto start)
- OUT: listDeferred · Forecast* invent · reports/disasters

## real-data
- §A/B: yes · §D map: none · §E: progress none

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-thien-tai.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/STATUS.md
