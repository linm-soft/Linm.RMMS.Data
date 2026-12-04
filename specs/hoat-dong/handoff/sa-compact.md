# Handoff compact — sa

schemaVersion: 1
feature: hoat-dong
packKind: hub
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:46:00.000Z
taskId: task_873ab65f
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
contentHashPrior: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
realDataHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page (native hub · ActivityHome SSOT · BY-URL `/hoat-dong`)
- formPattern: N/A (hub · no form · no submit)
- architecture: iOS+Android static LOOKUP+hero+6 HubRow · BFF **none** · **cấm** invent hoat-dong ctrl · **cấm ERP.***
- migration: none · Step 4b: N/A · T-BE n/a
- TZ: tz_na · XCO: xco_na · SHARE: n/a
- offline: no queue · hub vẫn mở (static) · GPS/camera: n/a
- GAP-LAY-HUB-7: cấm row tài sản root · OUT enqueue hoat-dong-tai-san
- siblings pending_confirm: hoat-dong-ke-hoach · hoat-dong-tuan · hoat-dong-nghiem-thu · hoat-dong-thien-tai · hoat-dong-atgt · hoat-dong-bao-cao
- kit: BackButton · Text L1/L2 · ImageHero · HubRow×6 · guest Navigate dual
- solution_confirm: approve (autoApprove) → TL next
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
- DES-MOB-HD `#sc-hoat-dong` · `LAY-HUB` · `data-testid=activity-home`
- DES-MOB-HD-HERO · DES-MOB-HD-ROWS
- tabs: none · filter: none · toolbar: none · export: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · migration=none

## API / tasks (ids only)
- BFF: none · FormMode↔API: N/A
- OUT: invent hoat-dong* · ERP.* · app→:5101 · asset row root · Lưu/submit
- Gates: TZ=tz_na · XCO=xco_na · SHARE=n/a
- T-HD-IOS-HUB · T-HD-AND-HUB · T-HD-NAV · T-HD-AUTH · T-HD-QA (TL expands)
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android

## real-data
- §A/B: yes (static LOOKUP + hero + 6 rows · auth) · §D map: none · §E: offline open · no write

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/design.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| TL | Expand T-HD-* · dual native · cite 6 siblings pending_confirm |
| Dev | Implement iOS+Android · static hub · no BFF · no asset row |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · Step 4b/migration/e2e ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=hoat-dong taskId=task_873ab65f -->
