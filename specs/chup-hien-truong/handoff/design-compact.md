# Handoff compact — design

schemaVersion: 1
feature: chup-hien-truong
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:50:00.000Z
taskId: task_46222f60

## Decisions
- changeScope: new_page (native sheet→screen · BY-URL `/chup-hien-truong` · web VisCapture SSOT · **≠** overwrite peer `vis-capture`)
- formPattern: PhotoRow · 4 rows Loc/Acc/Class/Sev · Primary Gắn · Secondary Bỏ qua · Pattern B banner · DES-MOB-GPS-DENY
- mfe / be: Mobile.Bff · AiVision uploads+detect · patrol/sessions · incident create · **cấm ERP.*** · **cấm** invent `chup-hien-truong*`
- entry: van-de / incident-list banner `#i-camera` · AI hub chip shared_action
- open questions: none · dual proto PASS · GAP-MOB-CHT-DUAL-01 closed
- filter: none · export: none · toolbar: none · tabs: none
- peer: vis-capture keep wire · OUT camera-tuan / anh-vi-tri / phan-anh / cam-patrol
- autoApprove: ON · design_confirm · e2eQa: queued QA only
- hash skip: contentHash sha256:chup-hien-truong-control-hint-20261120 · **cấm** re-scan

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
- query: ?deny=1 · ?acc=35
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- POST ai-vision/uploads/init · PUT …/object · POST …/complete
- POST ai-vision/detect · GET ai-vision/detections/{id}
- GET patrol/sessions · POST incident/incidents
- OUT: invent chup-hien-truong · ERP.* · on-device vision · fake GPS/class
- peers: no enqueue · vis-capture=peer keep
- T-*: SA wire · Dev dual · QA Maestro

## Device AC (ids)
- AC-NAV · AC-PHOTO · AC-GPS · AC-GATE · AC-DET · AC-ATT · AC-SKIP · AC-OFF · AC-KIT · AC-BFF

## real-data
- §A/B: yes · §D map: none · §E: GPS/detect/attach/skip/offline

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/html-to-native-map.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/po-compact.md
- prior data_analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/data_analy-compact.md
