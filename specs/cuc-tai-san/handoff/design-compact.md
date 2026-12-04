# Handoff compact — design

schemaVersion: 1
feature: cuc-tai-san
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:40:00.000Z
taskId: task_dd86f308
contentHash: sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522
analyHash: sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5
design_confirm: approve
autoApprove: ON
real_view_parity: v1

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form · no Lưu)
- design_confirm: approve (autoApprove=ON)
- mfe / be: native · URL-MAP `/cuc/tai-san` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- 6 tiles: placeholder only · tap no-op · cấm invent tile routes
- CTA P1: data-field=assetSearch → cuc-tai-san-tra-cuu
- twin: hoat-dong-tai-san pending_confirm
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| navBack | Quay lại | BackButton | → cuc-dbvn / twin |
| tileRoad..Other | 6 loại TS | HubTile | placeholder · no nav |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA | → tra-cuu |
| focus | ?focus= | Scroll | chrome only |

## Screens / zones (ids only)
- DES-MOB-CUC-TAI-SAN `#sc-cuc-tai-san` · `LAY-ASSET` · `PH-HUB` · `data-testid=cuc-tai-san`
- DES-MOB-CUC-TAI-SAN-HUB · DES-MOB-CUC-TAI-SAN-CTA
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/ios/index.html#sc-cuc-tai-san
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/android/index.html#sc-cuc-tai-san
- peerStdUrl=—
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- OUT: invent hub API · invent tile routes · ERP · mfeStdUrl · gộp list

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/STATUS.md
