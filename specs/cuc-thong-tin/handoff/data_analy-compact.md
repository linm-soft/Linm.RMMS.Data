# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-thong-tin
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T18:31:34.000Z
contentHash: sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · URL-MAP `/cuc/thong-tin` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + auth + 3 row nav)
- siblings pending_confirm: cuc-mang-luoi · cuc-tai-san · cuc-ban-do-so

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin về hệ thống đường bộ | Text | LOOKUP infoTitle |
| bandPhoto | road band | Image | decorative · map:none |
| rowNet | Hệ thống đường bộ thuộc Cục… | HubRow | → cuc-mang-luoi |
| rowWorks | Công trình đường bộ (cầu, hầm, cống...) | HubRow | → cuc-tai-san |
| rowMap | Bản đồ số & tra cứu thông tin | HubRow | → cuc-ban-do-so |

## Screens / zones (ids only)
- `#sc-cuc-thong-tin` · `LAY-M2` · `data-testid=cuc-info`
- tabs: none
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: cuc-mang-luoi · cuc-tai-san · cuc-ban-do-so = pending_confirm (cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-thong-tin-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-thong-tin.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/STATUS.md
