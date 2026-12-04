# Handoff compact — dev

schemaVersion: 1
feature: cuc-dbvn
packKind: hub
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T21:15:00.000Z
taskId: task_a682b56b
contentHash: sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54

## Decisions
- changeScope: new_page (native dual · URL-MAP `/cuc/dbvn` · api —)
- formPattern: N/A (hub · no submit)
- mfe / be: native · **cấm ERP.*** · **cấm mfeStdUrl** · BFF none · Step 4b N/A
- route_a: `#sc-cuc-dbvn` · LAY-HUB · data-testid=cuc-home · push từ Cuc doorWork
- siblings: toast only (cuc-ke-hoach · cuc-tuan · cuc-nghiem-thu · cuc-thien-tai · cuc-atgt · cuc-bao-cao)
- viewChip → Me role-gate · cấm enqueue
- autoApprove: ON · e2eQa queued QA
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitleL1/L2 | Hoạt động quản lý, / bảo trì đường bộ | Text | LOOKUP |
| heroPhoto | home hero | Image | decorative gradient · ≠ GIS |
| rowPlan…rowReport | 6 HubRow | HubRow | toast sibling |
| viewChip | Cục đường bộ Việt Nam | Chip | canPickRole → Me |
| navBack | Quay lại | BackButton | → cuc |

## Screens / zones (ids only)
- DES-MOB-CUC-DBVN `#sc-cuc-dbvn` · HERO · ROWS · CHIP
- iOS: `Presentation/Features/CucDbvn/*`
- Android: `presentation/feature/cucdbvn/*`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn
- peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none
- T-IOS-CUC-DBVN done · T-AND-CUC-DBVN done · T-BE n/a
- Gates: xcodegen PASS · xcodebuild iPhone 17 Pro Max PASS · assembleDebug PASS · BFF dotnet PASS
- debt: hero asset missing (gradient OK) · 6 siblings pending_confirm
- next: `/agent-qa*` (e2eQa ON · **cấm** mfeStdUrl / yarn start:std)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/task/cuc-dbvn.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/STATUS.md
