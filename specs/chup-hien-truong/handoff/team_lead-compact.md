# Handoff compact — team_lead

schemaVersion: 1
feature: chup-hien-truong
packKind: sheet
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:45:00.000Z
taskId: task_5f1f68d1
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: true
android_repo_confirm: true
be_repo_confirm: rmms
kit_missing_confirm: none
contentHash: sha256:chup-hien-truong-tl-sheet-20261120
priorSaHash: sha256:chup-hien-truong-sa-sheet-20261120
analyHash: sha256:chup-hien-truong-control-hint-20261120

## Decisions
- changeScope: new_page (native sheet→screen · BY-URL `/chup-hien-truong` · web VisCapture SSOT · **≠** overwrite peer `vis-capture`)
- formPattern: PhotoRow · 4 rows Loc/Acc/Class/Sev · Primary Gắn · Secondary Bỏ qua · Pattern B · DES-MOB-GPS-DENY
- thisAction: Chụp hiện trường / VIS · GPS Acc≤30 · detect · Gắn/Bỏ qua · 1 action=1 feature
- mfe / be: native_dual · App→Mobile.Bff only · AiVision/Incident/Patrol · Step 4b SKIP · T-BFF n/a · T-BE-CHT-DETECT optional · **cấm** invent `chup-hien-truong*` / ERP.* / mfeStdUrl
- entry: van-de / incident-list banner `#i-camera` · AI hub chip shared_action · route_a
- open questions: none · dual proto PASS · GAP-MOB-CHT-DUAL-01 closed
- filter/export/toolbar/tabs: none
- peer: vis-capture keep wire · share API only · OUT camera-tuan / anh-vi-tri / phan-anh / cam-patrol
- next: /agent-dev-ios (T-IOS-CHT) → /agent-dev-android (T-AND-CHT) → /agent-qa-mobile · e2eQa queued QA only
- TL cấm: implement code · e2e · yarn build/start:std · Step 4b / migration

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
- OUT: invent chup-hien-truong · ERP.* · detect-assets · edge-sync · on-device · fake GPS/class
- **T-IOS-CHT** pending · **T-AND-CHT** pending · T-BE-CHT-DETECT optional · T-KIT/T-BFF/T-BE-MIG n/a · T-QA-CHT pending
- SA map: T-CHT-01…06 → T-IOS/T-AND
- Device AC: AC-NAV · AC-PHOTO · AC-GPS · AC-GATE · AC-DET · AC-ATT · AC-SKIP · AC-OFF · AC-KIT · AC-BFF

## real-data
- §A/B: yes · §D map: none · §E: GPS/detect/attach/skip/offline · BFF live · DTO bind · Step 4b SKIP

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/task/chup-hien-truong.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/design.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/html-to-native-map.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/STATUS.md
