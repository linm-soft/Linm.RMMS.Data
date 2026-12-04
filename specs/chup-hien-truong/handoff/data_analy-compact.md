# Handoff compact — data_analy

schemaVersion: 1
feature: chup-hien-truong
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:28:17.000Z
taskId: task_97dad7e8

## Decisions
- changeScope: new_page (native sheet · web VisCapturePage SSOT · BY-URL `/chup-hien-truong` · **cấm** typed CRUD / invent path)
- formPattern: PhotoRow · GPS Acc≤30 · POST detect · rows class/sev · Gắn sự cố / Bỏ qua · Pattern B banner
- mfe / be: Mobile.Bff proxy · AiVision detect+uploads · detections · incident create · patrol/sessions · DOMAIN AiVision/Incident/Patrol · **cấm ERP.***
- entry: van-de / incident-list banner `#i-camera` · AI hub chip
- open questions: none (CTX written from URL-MAP + vis-capture peer)
- filter: none · export: none · toolbar: none
- peer: vis-capture · web-rmms-vis-capture **không** overwrite · share API domain only · OUT camera-tuan / anh-vi-tri / phan-anh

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
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- POST ai-vision/uploads/init · PUT …/object · POST …/complete
- POST ai-vision/detect · GET ai-vision/detections/{id}
- GET patrol/sessions · POST incident/incidents
- OUT: invent chup-hien-truong · detect-assets · edge-sync · files photo-geo · ERP.* · export
- peers: no enqueue (chrome same-slug) · vis-capture=peer keep
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: GPS/detect/attach/skip/offline

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/chup-hien-truong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/chup-hien-truong-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/chup-hien-truong-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/chup-hien-truong-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/chup-hien-truong.md
