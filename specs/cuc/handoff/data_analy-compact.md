# Handoff compact — data_analy

schemaVersion: 1
feature: cuc
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T14:49:42.000Z
contentHash: sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · URL-MAP `/cuc` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- real-data §A/B: PASS (static LOOKUP + 3 door nav)
- siblings pending_confirm: cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brandOrg | Cục Đường bộ Việt Nam | Text | LOOKUP org |
| brandMark | AI-RMMS | Text | LOOKUP mark |
| homeMap | map stage | Image | decorative · map:none |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | → cuc-thong-tin · auth |
| doorWork | Hoạt động QL/BT đường bộ | HubDoor | → cuc-dbvn · auth · Lock sub |
| doorHot | Đường dây nóng | HubDoor | → cuc-duong-day-nong |

## Screens / zones (ids only)
- `#sc-cuc` · `LAY-M1` · `data-testid=cuc-public-home`
- tabs: none (content) · shell-tabs chrome shared_kit
- reviewUrl: N/A (data_analy)

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong = pending_confirm (cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/STATUS.md
