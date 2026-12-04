# Handoff compact — dev

schemaVersion: 1
feature: cuc-ke-hoach
packKind: hub
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T23:20:00.000Z
taskId: task_aba2930f
contentHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0
priorHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0

## Decisions
- changeScope: new_page (native dual · URL-MAP `/cuc/ke-hoach` · api —)
- formPattern: N/A (hub · no submit)
- mfe / be: native · **cấm ERP.*** · **cấm mfeStdUrl** · BFF none · Step 4b N/A
- route_a: `#sc-cuc-ke-hoach` · LAY-PLAN · PH-HUB · data-testid=cuc-ke-hoach · push từ cuc-dbvn rowPlan
- planInfo → cuc-ke-hoach-thong-tin · kids placeholder no-op · focus query open zone
- parent rowPlan DELTA: toast → nav hub (iOS+Android)
- autoApprove: ON · e2eQa queued QA
- twin: hoat-dong-ke-hoach pending_confirm (cấm auto start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| rowPlanInfo | Thông tin chung | HubRow | → cuc-ke-hoach-thong-tin |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP · zone1 open |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op |
| pendingCopy | Chưa có màn hình. | Text | caption 13 |
| focus | query | — | open zone + scroll kid |

## Screens / zones (ids only)
- DES-MOB-CUC-KE-HOACH `#sc-cuc-ke-hoach` · DES-MOB-CKH-PLAN-INFO · ZONES · KIDS
- iOS: `Presentation/Features/CucKeHoach/*`
- Android: `presentation/feature/cuckehoach/*`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/ios/index.html#sc-cuc-ke-hoach
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/android/index.html#sc-cuc-ke-hoach
- peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none · T-BE n/a
- T-IOS-CUC-KE-HOACH done · T-AND-CUC-KE-HOACH done
- Gates: xcodegen PASS · xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet PASS
- debt: twin pending_confirm · 12 kids placeholder by design
- next: `/agent-qa*` (e2eQa ON · **cấm** mfeStdUrl / yarn start:std)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/task/cuc-ke-hoach.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/STATUS.md
