# Handoff compact — design

schemaVersion: 1
feature: cuc-dbvn
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:58:00.000Z
contentHash: sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native · URL-MAP `/cuc/dbvn` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- siblings pending_confirm: cuc-ke-hoach · cuc-tuan · cuc-nghiem-thu · cuc-thien-tai · cuc-atgt · cuc-bao-cao
- cấm invent rootAsset · cấm Lưu/submit trên slug

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitleL1/L2 | Hoạt động quản lý, / bảo trì đường bộ | Text | LOOKUP ≥16 |
| heroPhoto | home hero | Image | decorative · map:none |
| rowPlan | Kế hoạch bảo trì | HubRow | → cuc-ke-hoach · cal |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm… | HubRow | → cuc-tuan · tools |
| rowAccept | Nghiệm thu, thanh toán | HubRow | → cuc-nghiem-thu · tasks |
| rowStorm | Phòng chống thiên tai | HubRow | → cuc-thien-tai · cloud |
| rowSafety | An toàn giao thông | HubRow | → cuc-atgt · shield |
| rowReport | Báo cáo, thống kê | HubRow | → cuc-bao-cao · chart |
| viewChip | Cục đường bộ Việt Nam | Chip | optional · canPickRole → role-gate |
| navBack | Quay lại | BackButton | → cuc |

## Screens / zones (ids only)
- DES-MOB-CUC-DBVN `#sc-cuc-dbvn` · `LAY-HUB` · `data-testid=cuc-home`
- DES-MOB-CUC-DBVN-HERO · DES-MOB-CUC-DBVN-ROWS · DES-MOB-CUC-DBVN-CHIP
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn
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
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/STATUS.md
