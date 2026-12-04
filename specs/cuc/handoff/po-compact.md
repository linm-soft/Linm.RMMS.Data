# Handoff compact — po

schemaVersion: 1
feature: cuc
packKind: hub
role: po
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T14:54:13.000Z
contentHash: sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- Pattern: Hub · Screens: `#sc-cuc` / `LAY-M1` only
- Grid AC: N/A · Report AC: N/A
- Leave dirty: N/A
- mfe / be: native · URL-MAP `/cuc` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- controlHint cite: specs/_data-analy/cuc-control-hint.md
- open questions: none
- autoApprove: ON · hashSkip: yes (GAP-PO-DEMO-RESCAN-01)
- siblings pending_confirm: cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brandOrg | Cục Đường bộ Việt Nam | Text | LOOKUP org ≥16 |
| brandMark | AI-RMMS | Text | LOOKUP mark |
| homeMap | map stage | Image | decorative · map:none |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | → cuc-thong-tin · auth |
| doorWork | Hoạt động QL/BT đường bộ | HubDoor | → cuc-dbvn · auth · Lock |
| doorHot | Đường dây nóng | HubDoor | → cuc-duong-day-nong |

## Screens / zones (ids only)
- `#sc-cuc` · `LAY-M1` · `data-testid=cuc-public-home`
- tabs: none (content) · shell-tabs shared_kit
- reviewUrl: Design (role sau) · peerStdUrl: —
- Device AC: offline open · auth gate info/work · dual parity · no native alert

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- enqueue: cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong = pending_confirm
- devSlash: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-action-tree.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-bff-endpoints.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/STATUS.md
