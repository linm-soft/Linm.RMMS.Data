# Handoff compact — data_analy

schemaVersion: 1
feature: camera-tuan
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:25:00.000Z
taskId: task_e84b2caf

## Decisions
- changeScope: new_page (native sheet · web CamPatrolPage SSOT · BY-URL `/camera-tuan` · **cấm** typed CRUD / invent path)
- formPattern: finder+file · model Sự cố/Biển báo · scan · capture list · confirm sheet / skip · Pattern B banner
- mfe / be: Mobile.Bff proxy · Patrol sessions(+check-ins) · ai-vision detect+edge-sync · detections · incident create · /files · DOMAIN Patrol/AiVision/Incident · **cấm ERP.***
- entry: tuan-duong / Field hub · guest → login · emptyNoSession → mở ca
- open questions: none (CTX written from web peer)
- filter: none · export: none · toolbar: none
- peer: cam-patrol screen **không** overwrite · share API domain only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Camera tuần đường | NavTitle | cam.title |
| modelIncident/Sign | Sự cố / Biển báo | Segmented | cpModel |
| btnRun | Bắt đầu / Dừng | IconButton | scan toggle |
| sourceCamera/File | Camera / file | Segmented | |
| finder+stamp | preview · Km · GPS | CameraFinder | Acc≤30 |
| captureList | Sự kiện đã nhận diện | List | |
| btnConfirm/Skip | Xác nhận / Bỏ qua | Primary/Secondary | incident / dismiss |
| formSheet | Tạo sự cố | Sheet | cam.sheet.* |
| validation/offline | banners | Banner | Pattern B |
| guest/emptySession | gates | Empty+CTA | |

## Screens / zones (ids only)
- sc-cam-patrol · mainCam · finder · cpModel · btnRun · cpMinScore · validationBanner · offlineBanner · emptyNoSession · cpGuestGate · capture list · formSheet
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET patrol/sessions?status=Đang tuần&audience=self
- GET patrol/sessions/{id}/check-ins
- POST ai-vision/detect · POST ai-vision/edge-sync
- GET ai-vision/detections/{id}
- POST incident/incidents · /files
- OUT: invent camera-tuan · cameras* CRUD · detect-assets · ERP.* · export
- peers: no enqueue (chrome same-slug) · cam-patrol=peer keep
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: auth/session/GPS/frame/detect/confirm/offline

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/camera-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/camera-tuan-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/camera-tuan-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/camera-tuan-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/camera-tuan.md
