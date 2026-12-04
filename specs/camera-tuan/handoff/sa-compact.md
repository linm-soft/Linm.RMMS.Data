# Handoff compact — sa

schemaVersion: 1
feature: camera-tuan
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:35:00.000Z
taskId: task_d7773d74

## Decisions
- changeScope: new_page · sheet · BY-URL `/camera-tuan` · web CamPatrolPage SSOT
- solution_confirm: approve (autoApprove ON)
- arch: iOS/Android → Mobile.Bff proxy (`mobile-bff/api/v1`) → Patrol/AiVision/Incident/Files · **cấm** CameraTuanController / invent path / ERP.* / mfeStdUrl
- Device: CameraFinder · GPS Acc≤30 · offline queue Pattern B · on-device AI + edge-sync · frame evidence required
- peer: cam-patrol keep · share API only · **không** overwrite
- Step 4b / migration: SKIP (DTO live · roleOnly=sa)
- filter/export/toolbar/tabs: none
- next: `/agent-team-lead-mobile` · e2eQa queued QA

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
- sc-cam-patrol · mainCam · finder · cpModel · btnRun · cpMinScore · validationBanner · offlineBanner · emptyNoSession · cpGuestGate · captureList · formSheet · modal-gps · leaveModal
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/android/index.html`
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET patrol/sessions?status=Đang tuần&audience=self
- GET patrol/sessions/{id}/check-ins
- POST ai-vision/detect · POST ai-vision/edge-sync
- GET ai-vision/detections/{id}
- POST incident/incidents · /files
- OUT: invent camera-tuan · cameras* · detect-assets · ERP.* · export · cam-view / camera-connect
- T-CT-01 shell+gates · T-CT-02 finder+GPS · T-CT-03 detect/edge+list · T-CT-04 confirm/sheet · T-CT-05 banners+queue · T-CT-06 ApiClient wire
- DES: DES-MOB-CT-PATROL · FINDER · CAPTURES · CONFIRM · SKIP · SHEET · GUEST · EMPTY-SESSION · BANNERS · GPS-DENY

## real-data
- §A/B: yes · Device AC Camera/GPS/Offline/AI · Pattern B · BFF live · DTO Detect/Edge/CreateIncident bind

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/camera-tuan-bff-endpoints.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/handoff/design-compact.md
- po-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/handoff/po-compact.md
- da-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/handoff/data_analy-compact.md
