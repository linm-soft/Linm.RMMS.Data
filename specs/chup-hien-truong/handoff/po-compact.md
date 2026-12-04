# Handoff compact — po

schemaVersion: 1
feature: chup-hien-truong
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:45:00.000Z
taskId: task_b2f1d668

## Decisions
- changeScope: new_page (native sheet→screen · BY-URL `/chup-hien-truong` · web VisCapturePage SSOT · **≠** overwrite peer `vis-capture`)
- thisAction: Chụp hiện trường / VIS · PhotoRow · GPS Acc≤30 · detect · Gắn/Bỏ qua · 1 action=1 feature
- formPattern: PhotoRow · 4 rows Loc/Acc/Class/Sev · Primary Gắn · Secondary Bỏ qua · Pattern B · DES-MOB-GPS-DENY
- mfe / be: Mobile.Bff · AiVision uploads+detect+detections · patrol/sessions · incident create · **cấm ERP.*** · **cấm** invent `chup-hien-truong*`
- entry: van-de / incident-list banner `#i-camera` · AI hub chip shared_action
- open questions: none · dual proto = Design GAP-MOB-CHT-DUAL-01
- filter: none · export: none · toolbar: none · tabs: none
- peer: vis-capture keep wire · OUT camera-tuan / anh-vi-tri / phan-anh / cam-patrol
- autoApprove: ON · e2eQa: queued QA only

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
- sc-vis-capture · sectionPhoto · photos · rowLoc · rowAcc · rowClass · rowSev · btnAttach · btnSkip · validationBanner
- reviewUrl= (Design next · GAP-MOB-CHT-DUAL-01)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- POST ai-vision/uploads/init · PUT …/object · POST …/complete
- POST ai-vision/detect · GET ai-vision/detections/{id}
- GET patrol/sessions · POST incident/incidents
- OUT: invent chup-hien-truong · ERP.* · on-device vision · fake GPS/class
- peers: no enqueue (chrome same-slug) · vis-capture=peer keep
- T-*: Design dual · SA wire · Dev dual · QA Maestro

## Device AC (ids)
- AC-NAV · AC-PHOTO · AC-GPS · AC-GATE · AC-DET · AC-ATT · AC-SKIP · AC-OFF · AC-KIT · AC-BFF

## real-data
- §A/B: yes · §D map: none · §E: GPS/detect/attach/skip/offline

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/chup-hien-truong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/chup-hien-truong-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/data_analy-compact.md
