# Handoff compact — dev

schemaVersion: 1
feature: cuc-tuan
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:32:00.000Z
taskId: task_35356a78
contentHash: sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa
priorHash: sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa
autoApprove: ON
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## Decisions
- changeScope: new_page (native dual · URL-MAP `/cuc/tuan` · api —)
- formPattern: N/A (hub · no submit)
- mfe / be: native · **cấm ERP.*** · **cấm mfeStdUrl** · BFF none · Step 4b N/A
- route_a: `#sc-cuc-tuan` · LAY-PAT · PH-HUB · data-testid=cuc-tuan · push từ cuc-dbvn rowPatrol
- tileRoad → cuc-tuan-tuan-duong · tileInspect → cuc-tuan-tuan-kiem · LOOKUP bind only
- parent rowPatrol DELTA: toast → nav hub (iOS+Android)
- twin: hoat-dong-tuan pending_confirm (cấm auto start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP patrolTitle ≥16 |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| tileRoad | Tuần đường | HubTile | → cuc-tuan-tuan-duong · tile-road |
| tileRoadSub | Ghi nhận… | Text | LOOKUP patrolRoadSub |
| tileInspect | Tuần kiểm | HubTile | → cuc-tuan-tuan-kiem · tile-inspect |
| tileInspectSub | Kiểm tra… | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- DES-MOB-CUC-TUAN `#sc-cuc-tuan` · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT
- iOS: `Presentation/Features/CucTuan/*`
- Android: `presentation/feature/cuctuan/*`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/ios/index.html#sc-cuc-tuan
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/android/index.html#sc-cuc-tuan
- peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none · T-BE/T-BFF n/a · Step 4b N/A
- T-IOS-CTHUB done · T-AND-CTHUB done
- Gates: xcodegen PASS · xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet PASS
- debt: twin pending_confirm
- next: `/agent-qa*` (e2eQa ON · **cấm** mfeStdUrl / yarn start:std / e2e ở Dev)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/task/cuc-tuan.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/STATUS.md
