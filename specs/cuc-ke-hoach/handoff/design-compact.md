# Handoff compact — design

schemaVersion: 1
feature: cuc-ke-hoach
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:10:00.000Z
contentHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0
priorHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native dual · BY-URL `/cuc/ke-hoach` · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- twin: hoat-dong-ke-hoach = pending_confirm (cấm auto start)
- cấm invent kid BY-URL / NavLink / work-orders bind / toolbar-export
- kit: LinmTopBar · HubRow · Accordion · PlaceholderRow · icons cal/info/road

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal ≥16 |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| rowPlanInfo | Thông tin chung | HubRow | → cuc-ke-hoach-thong-tin · info |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP planZone1..4 · zone1 default open |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op · pending |
| pendingCopy | Chưa có màn hình. | Text | caption 13 |
| focus | query | — | open zone + scroll kid |

## Screens / zones (ids only)
- DES-MOB-CUC-KE-HOACH `#sc-cuc-ke-hoach` · `LAY-PLAN` · `PH-HUB` · `data-testid=cuc-ke-hoach`
- DES-MOB-CKH-PLAN-INFO · DES-MOB-CKH-ZONES · DES-MOB-CKH-KIDS
- tabs: none · toolbar: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/ios/index.html#sc-cuc-ke-hoach
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/android/index.html#sc-cuc-ke-hoach
- peerStdUrl=—
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- enqueue twin: hoat-dong-ke-hoach pending_confirm only

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/STATUS.md
