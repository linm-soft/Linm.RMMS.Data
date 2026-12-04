# Handoff compact — po

schemaVersion: 1
feature: camera-tuan
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:30:00.000Z
taskId: task_a7e8bdbb

## Decisions
- changeScope: new_page · sheet · BY-URL `/camera-tuan` · web CamPatrolPage SSOT
- 1 action=1 feature: Camera tuần (finder+file · detect/edge · capture · confirm/skip)
- formPattern: finder+file · model Sự cố/Biển báo · confirm formSheet · Pattern B
- entry: tuan-duong / Field hub · guest→login · emptyNoSession→mở ca
- peer: cam-patrol keep · **không** overwrite · share API only
- filter/export/toolbar/tabs: none
- Device AC: Camera+GPS Acc≤30 · offline queue · on-device AI · **cấm** fake GPS/class
- open questions: none
- next: `/agent-design-mobile` · autoApprove ON · e2eQa queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Camera tuần đường | NavTitle | cam.title |
| modelIncident/Sign | Sự cố / Biển báo | Segmented | cpModel |
| btnRun | Bắt đầu / Dừng | IconButton | scan |
| sourceCamera/File | Camera / file | Segmented | |
| finder+stamp | preview · Km · GPS | CameraFinder | Acc≤30 |
| captureList | Sự kiện đã nhận diện | List | |
| btnConfirm/Skip | Xác nhận / Bỏ qua | Primary/Secondary | |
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
- OUT: invent camera-tuan · cameras* · ERP.* · export · cam-view / camera-connect
- enqueue sibling: none · cam-patrol=peer keep
- US: US-01 entry/session · US-02 finder/GPS · US-03 detect · US-04 confirm/skip · US-05 offline

## real-data
- §A/B: yes · Device AC: Camera/GPS/Offline/AI · Pattern B

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/camera-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/camera-tuan-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/camera-tuan-action-tree.md
- prior-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/handoff/data_analy-compact.md
