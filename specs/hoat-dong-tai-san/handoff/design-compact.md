# Handoff compact — design

schemaVersion: 1
feature: hoat-dong-tai-san
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T08:15:30.000Z
taskId: task_54d2ed11
contentHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec
analyHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec
design_confirm: approve
autoApprove: ON
real_view_parity: v1

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form · no Lưu)
- design_confirm: approve (autoApprove=ON)
- mfe / be: native · URL-MAP `/hoat-dong/tai-san` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- 6 tiles: placeholder only · tap no-op · cấm invent tile routes
- CTA P1: data-field=assetSearch → hoat-dong-tai-san-tra-cuu
- peer: cuc-tai-san done (cite · không overwrite)
- sibling: hoat-dong-tai-san-tra-cuu pending_confirm
- GAP-LAY-HUB-7: không row trên hoat-dong root
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| navBack | Quay lại | BackButton | → hoat-dong |
| tileRoad..Other | 6 loại TS | HubTile | placeholder · no nav |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA | → tra-cuu |
| focus | ?focus= | Scroll | chrome only |

## Screens / zones (ids only)
- DES-MOB-HOAT-DONG-TAI-SAN `#sc-hoat-dong-tai-san` · `LAY-ASSET` · `PH-HUB` · `data-testid=hoat-dong-tai-san`
- DES-MOB-HOAT-DONG-TAI-SAN-HUB · DES-MOB-HOAT-DONG-TAI-SAN-CTA
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/ios/index.html#sc-hoat-dong-tai-san
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/android/index.html#sc-hoat-dong-tai-san
- peerStdUrl=—
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- OUT: invent hub API · invent tile routes · ERP · mfeStdUrl · gộp list · overwrite cuc-tai-san

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/STATUS.md
