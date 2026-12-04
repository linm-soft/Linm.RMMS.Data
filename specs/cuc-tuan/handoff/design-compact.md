# Handoff compact — design

schemaVersion: 1
feature: cuc-tuan
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:25:00.000Z
contentHash: sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa
taskId: task_9b671d64

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native · URL-MAP `/cuc/tuan` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- twin: hoat-dong-tuan pending_confirm · cấm auto start
- cấm invent tile 3+ · FAB · filter · export · typed CRUD · gộp list/detail

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP patrolTitle ≥16 |
| navBack | Quay lại | BackButton | → cuc-dbvn / twin |
| tileRoad | Tuần đường | HubTile | → cuc-tuan-tuan-duong · pic a |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | Text | LOOKUP patrolRoadSub |
| tileInspect | Tuần kiểm | HubTile | → cuc-tuan-tuan-kiem · pic b |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng… | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- DES-MOB-CUC-TUAN `#sc-cuc-tuan` · `LAY-PAT` · `PH-HUB`
- DES-MOB-CUC-TUAN-HUB · TILE-ROAD · TILE-INSPECT
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/ios/index.html#sc-cuc-tuan
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/android/index.html#sc-cuc-tuan
- peerStdUrl=—
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- sibling: tuan-duong=done · tuan-kiem=done · hoat-dong-tuan=pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/STATUS.md
