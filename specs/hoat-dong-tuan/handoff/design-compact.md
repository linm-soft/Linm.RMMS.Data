# Handoff compact — design

schemaVersion: 1
feature: hoat-dong-tuan
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T10:20:00.000Z
contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
priorHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
taskId: task_d31c1140

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native · URL-MAP `/hoat-dong/tuan` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- twinCite: cuc-tuan (done · share PatrolActivityPage · không overwrite)
- sibling pending_confirm: hoat-dong-tuan-tuan-duong · hoat-dong-tuan-tuan-kiem (cấm auto start)
- cấm invent tile 3+ · FAB · filter · export · typed CRUD · gộp list/detail · bind GET patrol/* trên hub

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP patrolTitle ≥16 |
| navBack | Quay lại | BackButton | → hoat-dong |
| tileRoad | Tuần đường | HubTile | → hoat-dong-tuan-tuan-duong · pic a |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | Text | LOOKUP patrolRoadSub |
| tileInspect | Tuần kiểm | HubTile | → hoat-dong-tuan-tuan-kiem · pic b |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng… | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- DES-MOB-HDTU `#sc-hoat-dong-tuan` · `LAY-PAT` · `PH-HUB`
- DES-MOB-HDTU-HUB · TILE-ROAD · TILE-INSPECT
- tabs: none · filter/toolbar/export: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html#sc-hoat-dong-tuan
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html#sc-hoat-dong-tuan
- peerStdUrl=—
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- sibling: tuan-duong · tuan-kiem = pending_confirm (cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/STATUS.md
