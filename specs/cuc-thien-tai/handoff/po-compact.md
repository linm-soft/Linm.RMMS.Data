# Handoff compact — po

schemaVersion: 1
feature: cuc-thien-tai
packKind: hub
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:39:14.000Z
contentHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
taskId: task_1b63f217

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form · no submit)
- mfe / be: native · BY-URL `/cuc/thien-tai` · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- AC core: auth + hero + 4 PlaceholderRow + LOOKUP + focus scroll · cấm invent row `to`
- twin pending_confirm: hoat-dong-thien-tai (cấm auto start)
- cấm invent listDeferred / Forecast* / typed CRUD / toolbar-export / rpt-thien-tai
- autoApprove: ON · e2eQa queued QA only
- next: /agent-design-mobile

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
| navBack | Quay lại | BackButton | → cuc-dbvn |

## Screens / zones (ids only)
- `#sc-cuc-thien-tai` · `LAY-STORM` · `PH-HUB`
- tabs: none
- reviewUrl: (Design next)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: hoat-dong-thien-tai = pending_confirm
- OUT: listDeferred · Forecast* · reports/disasters · invent row to
- Tasks: T-HUB-UI|SA|TL|DEV-IOS|DEV-AND|QA

## Device AC (ids)
- AC-HUB-01..07 · AC-OUT-01

## real-data
- §A/B: yes · §D map: none · §E: progress none

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thien-tai-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/STATUS.md
