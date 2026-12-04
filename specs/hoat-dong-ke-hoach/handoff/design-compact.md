# Handoff compact — design

schemaVersion: 1
feature: hoat-dong-ke-hoach
packKind: hub
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T06:45:00.000Z
contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
priorHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
taskId: task_65f8e5f1

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native dual · BY-URL `/hoat-dong/ke-hoach` · api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- twin: cuc-ke-hoach = done · cite share PlanHubPage · cấm overwrite
- sibling: hoat-dong-ke-hoach-thong-tin = pending_confirm (cấm auto start)
- cấm invent kid BY-URL / NavLink / work-orders bind / toolbar-export
- kit: LinmTopBar · HubRow · Accordion · PlaceholderRow · icons cal/info/road

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal ≥16 |
| navBack | Quay lại | BackButton | → hoat-dong |
| rowPlanInfo | Thông tin chung | HubRow | → hoat-dong-ke-hoach-thong-tin · info |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP planZone1..4 · zone1 default open |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op · pending |
| pendingCopy | Chưa có màn hình. | Text | caption 13 |
| focus | query | — | open zone + scroll kid |

## Screens / zones (ids only)
- DES-MOB-HDKH `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` · `PH-HUB` · `data-testid=hoat-dong-ke-hoach`
- DES-MOB-HDKH-PLAN-INFO · DES-MOB-HDKH-ZONES · DES-MOB-HDKH-KIDS
- tabs: none · toolbar: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach
- peerStdUrl=—
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- enqueue sibling: hoat-dong-ke-hoach-thong-tin pending_confirm only

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/STATUS.md
