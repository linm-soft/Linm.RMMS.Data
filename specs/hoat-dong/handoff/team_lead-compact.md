# Handoff compact — team_lead

schemaVersion: 1
feature: hoat-dong
packKind: hub
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:50:00.000Z
taskId: task_a4ef9962
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
priorDesignHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
priorSaHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
realDataHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d

## Decisions
- changeScope: new_page (native hub · ActivityHome SSOT · **cấm** form/submit / asset row root)
- formPattern: N/A (hub · static LOOKUP + hero + 6 HubRow · **không** POST)
- route_confirm: route_a (`/hoat-dong` → `#sc-hoat-dong` / DES-MOB-HD · guest→/cuc/dbvn · back→trang-chu)
- thisAction: Hub only · dual native static · cite 6 siblings pending_confirm · **cấm** ERP.* / invent API / BFF
- mfe / be: native · **cấm** mfeStdUrl · BFF **none** · Step 4b N/A · T-BE n/a
- kit: implement_kit · BackButton · Text L1/L2 · ImageHero · HubRow×6 · guest Navigate · Toast dual
- GAP-LAY-HUB-7: cấm row tài sản root · OUT hoat-dong-tai-san
- siblings pending_confirm: hoat-dong-ke-hoach · hoat-dong-tuan · hoat-dong-nghiem-thu · hoat-dong-thien-tai · hoat-dong-atgt · hoat-dong-bao-cao
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitleL1/L2 | Hoạt động quản lý, / bảo trì đường bộ | Text | LOOKUP ≥16 |
| heroPhoto | home hero | ImageHero | decorative · map:none |
| rowPlan | Kế hoạch bảo trì | HubRow | → hoat-dong-ke-hoach · cal |
| rowPatrol | Tuần đường / Tuần kiểm | HubRow | → hoat-dong-tuan · tools |
| rowAccept | Nghiệm thu, thanh toán | HubRow | → hoat-dong-nghiem-thu · tasks |
| rowStorm | Phòng chống thiên tai | HubRow | → hoat-dong-thien-tai · cloud |
| rowSafety | An toàn giao thông | HubRow | → hoat-dong-atgt · shield |
| rowReport | Báo cáo, thống kê | HubRow | → hoat-dong-bao-cao · chart |
| navBack | Quay lại | BackButton | → trang-chu |
| guestGate | (auth) | Navigate | next=/cuc/dbvn |

## Screens / zones (ids only)
- DES-MOB-HD · DES-MOB-HD-HERO · DES-MOB-HD-ROWS · `#sc-hoat-dong` · LAY-HUB · data-testid=activity-home
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · filter=none · export=none · migration=none

## API / tasks (ids only)
- BFF: none · FormMode↔API: N/A · OUT: invent hoat-dong* · ERP.* · asset row · Lưu/submit
- T-HD-IOS-HUB · T-HD-AND-HUB · T-HD-NAV · T-HD-AUTH pending · T-BE n/a · T-HD-QA queued
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile
- Gaps: NAV/SCR/AUTH/HERO/ROWS/OFFLINE/DUAL → Dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/task/hoat-dong.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| Dev | Dual native static hub · HubRow×6 cite siblings · no BFF · no asset row |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · Step 4b/migration/e2e ở TL · implement code · start role khác · auto start siblings

<!-- compact schemaVersion=1 role=team_lead feature=hoat-dong taskId=task_a4ef9962 -->
