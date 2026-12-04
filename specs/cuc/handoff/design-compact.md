# Handoff compact — design

schemaVersion: 1
feature: cuc
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T14:57:34.000Z
contentHash: sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native · URL-MAP `/cuc` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- siblings pending_confirm: cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| brandOrg | Cục Đường bộ Việt Nam | Text | ≥16 |
| brandOrgEn | Vietnam Road Administration | Text | 13 |
| brandMark | AI-RMMS | Text | hero |
| homeMap | map stage | Image | decorative · map:none |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | → cuc-thong-tin · auth |
| doorWork | Hoạt động quản lý, bảo trì đường bộ | HubDoor | → cuc-dbvn · auth · Lock |
| doorHot | Đường dây nóng | HubDoor | → cuc-duong-day-nong |

## Screens / zones (ids only)
- DES-MOB-CUC `#sc-cuc` · `LAY-M1` · `data-testid=cuc-public-home`
- DES-MOB-CUC-BRAND · DES-MOB-CUC-DOORS
- tabs: none (content) · shell-tabs shared_kit
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/ios/index.html#sc-cuc
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/android/index.html#sc-cuc
- peerStdUrl=—
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- enqueue siblings: pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/review/demo-parity.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/STATUS.md
