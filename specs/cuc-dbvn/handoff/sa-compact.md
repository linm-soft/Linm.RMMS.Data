# Handoff compact — sa

schemaVersion: 1
feature: cuc-dbvn
packKind: hub
role: sa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T21:02:00.000Z
contentHash: sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54
taskId: task_32913f61

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- solution_confirm: approve (autoApprove=ON · task_32913f61)
- mfe / be: native · URL-MAP `/cuc/dbvn` api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A
- entity/migration: none / none
- TZ/XCO/SHARE: tz_na / xco_na / share_na
- Offline: no queue · hub vẫn mở · GPS/camera/push n/a
- Store: N/A signup · cấm localhost/LAN · family 1 cấm iPad claim
- open questions: none
- siblings pending_confirm: cuc-ke-hoach · cuc-tuan · cuc-nghiem-thu · cuc-thien-tai · cuc-atgt · cuc-bao-cao
- cấm invent rootAsset · cấm invent api/v1/cuc/dbvn/*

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

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none
- BFF: none · T-BE-API/MIG: n/a · Step 4b N/A
- Gates: TZ=tz_na · XCO=xco_na · SHARE=share_na
- next: /agent-team-lead-mobile · devSlash: /agent-dev-ios + /agent-dev-android
- enqueue siblings: pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-dbvn-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/STATUS.md
