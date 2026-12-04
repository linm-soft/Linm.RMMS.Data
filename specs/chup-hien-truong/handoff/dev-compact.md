# Handoff compact — dev

schemaVersion: 1
feature: chup-hien-truong
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:50:00.000Z
taskId: task_f3cb703b
autoApprove: ON
e2eQa: ON
contentHash: sha256:chup-hien-truong-dev-sheet-20261120
priorTlHash: sha256:chup-hien-truong-tl-sheet-20261120
priorSaHash: sha256:chup-hien-truong-sa-sheet-20261120
analyHash: sha256:chup-hien-truong-control-hint-20261120
bffContentHash: sha256:chup-hien-truong-bff-20261120

## Decisions
- changeScope: new_page (BY-URL owner `/chup-hien-truong` · reuse `#sc-vis-capture` · **≠** overwrite/delete peer `vis-capture`)
- formPattern: PhotoRow · Loc/Acc/Class/Sev · Primary Gắn · Secondary Bỏ qua · Pattern B · DES-MOB-GPS-DENY
- thisAction: Chụp hiện trường / VIS · GPS Acc≤30 · detect · Gắn/Bỏ qua
- mfe / be: native_dual · App→Mobile.Bff only · AiVision/Incident/Patrol · Step 4b SKIP · T-BFF n/a · **cấm** invent `chup-hien-truong*` / ERP.* / mfeStdUrl
- entry: incident-list banner `#i-camera` · deep link `/chup-hien-truong` (+ peer `/vis-capture`) · AI hub chip shared_action
- offline: attach fail → queue OfflineQueueKind.incident · Pattern B banner · patrol-offline reuse
- peer: vis-capture keep wire · share API only
- open questions: none
- next: /agent-qa-mobile · e2eQa queued QA only · **cấm** Dev e2e / start:std

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Nhận diện mặt đường | NavTitle | DES-MOB-VIS-CAPTURE |
| photos | Ảnh hiện trường | PhotoRow | openCapture vision |
| rowLoc/Acc | Vị trí / Sai số | ListRow RO | GPS gate ≤30 |
| rowClass/Sev | Phân loại / Mức | ListRow(+Badge) | detect DTO |
| btnAttach/Skip | Gắn sự cố / Bỏ qua | Primary/Secondary | incident / dismiss |
| validation/gpsDeny | banners · modal | Banner/Modal | Pattern B · DES-MOB-GPS-DENY |

## Screens / zones (ids only)
- sc-vis-capture · sectionPhoto · photos · rowLoc · rowAcc · rowClass · rowSev · btnAttach · btnSkip · validationBanner · gpsDeny
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html`
- peerStdUrl= — · mfeStdUrl=cấm · demo=N/A · route `/chup-hien-truong`

## API / tasks (ids only)
- POST ai-vision/uploads/init · PUT …/object · POST …/complete (optional)
- POST ai-vision/detect · GET ai-vision/detections/{id}
- GET patrol/sessions · POST incident/incidents
- OUT: invent chup-hien-truong · ERP.* · detect-assets · edge-sync · fake GPS/class · mfeStdUrl
- **T-IOS-CHT** done · **T-AND-CHT** done · T-BE-CHT-DETECT optional · T-BFF n/a · T-QA-CHT queued
- Build: iOS xcodegen+xcodebuild iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- debt: none P1 · media uploads optional P2
- next: /agent-qa-mobile · GAP-PKT-ROLE-01 stop

## real-data
- §A/B: yes · §D map: none · §E: GPS/detect/attach/skip/offline · BFF live · DTO bind · Step 4b SKIP

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/task/chup-hien-truong.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=chup-hien-truong taskId=task_f3cb703b -->
