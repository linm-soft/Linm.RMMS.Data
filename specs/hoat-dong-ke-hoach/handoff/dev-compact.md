# Handoff compact — dev

schemaVersion: 1
feature: hoat-dong-ke-hoach
packKind: hub
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T07:15:00.000Z
taskId: task_65a43ab0
contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
priorHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9

## Decisions
- changeScope: new_page (native dual · URL-MAP `/hoat-dong/ke-hoach` · api —)
- formPattern: N/A (hub · no submit)
- mfe / be: native · **cấm ERP.*** · **cấm mfeStdUrl** · BFF none · Step 4b N/A
- route_a: `#sc-hoat-dong-ke-hoach` · LAY-PLAN · PH-HUB · data-testid=hoat-dong-ke-hoach · push từ hoat-dong rowPlan
- planInfo → toast sibling hoat-dong-ke-hoach-thong-tin (pending_confirm) · kids placeholder no-op · focus query
- parent rowPlan DELTA: toast → nav hub (iOS+Android)
- autoApprove: ON · e2eQa queued QA
- twin: cuc-ke-hoach done · cite share PlanHub · **cấm** overwrite CucKeHoach
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal |
| navBack | Quay lại | BackButton | → hoat-dong |
| rowPlanInfo | Thông tin chung | HubRow | toast sibling thong-tin |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP · zone1 open |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op |
| pendingCopy | Chưa có màn hình. | Text | caption 13 |
| focus | query | — | open zone + scroll kid |

## Screens / zones (ids only)
- DES-MOB-HDKH `#sc-hoat-dong-ke-hoach` · DES-MOB-HDKH-PLAN-INFO · ZONES · KIDS
- iOS: `Presentation/Features/HoatDongKeHoach/*`
- Android: `presentation/feature/hoatdongkehoach/*`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach
- peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- BFF: none · T-BE-API/MIG: n/a · Step 4b N/A · FormMode↔API: N/A
- APIs: —
- T-IOS/T-AND done · next: /agent-qa-mobile (e2eQa ON · **cấm** e2e ở Dev)
- debt: sibling thong-tin pending_confirm · 12 kids placeholder

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/task/hoat-dong-ke-hoach.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/STATUS.md
