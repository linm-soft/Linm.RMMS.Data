# Handoff compact — design

schemaVersion: 1
feature: hoat-dong
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T04:50:00.000Z
contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native · URL-MAP `/hoat-dong` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- siblings pending_confirm: hoat-dong-ke-hoach · hoat-dong-tuan · hoat-dong-nghiem-thu · hoat-dong-thien-tai · hoat-dong-atgt · hoat-dong-bao-cao
- GAP-LAY-HUB-7: cấm row tài sản root · OUT enqueue hoat-dong-tai-san
- cấm Lưu/submit · cấm viewChip trên slug

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitleL1/L2 | Hoạt động quản lý, / bảo trì đường bộ | Text | LOOKUP ≥16 |
| heroPhoto | home hero | ImageHero | decorative · map:none |
| rowPlan | Kế hoạch bảo trì | HubRow | → hoat-dong-ke-hoach · cal |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm… | HubRow | → hoat-dong-tuan · tools |
| rowAccept | Nghiệm thu, thanh toán | HubRow | → hoat-dong-nghiem-thu · tasks |
| rowStorm | Phòng chống thiên tai | HubRow | → hoat-dong-thien-tai · cloud |
| rowSafety | An toàn giao thông | HubRow | → hoat-dong-atgt · shield |
| rowReport | Báo cáo, thống kê | HubRow | → hoat-dong-bao-cao · chart |
| navBack | Quay lại | BackButton | → trang-chu |
| guestGate | (auth) | Navigate | next=/cuc/dbvn |

## Screens / zones (ids only)
- DES-MOB-HD `#sc-hoat-dong` · `LAY-HUB` · `data-testid=activity-home`
- DES-MOB-HD-HERO · DES-MOB-HD-ROWS
- tabs: none · filter: none · toolbar: none · export: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong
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
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/STATUS.md
