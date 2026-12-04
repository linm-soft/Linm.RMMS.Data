# Handoff compact — design

schemaVersion: 1
feature: camera-tuan
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:30:00.000Z
taskId: task_97fd34cb

## Decisions
- changeScope: new_page · sheet · BY-URL `/camera-tuan` · web CamPatrolPage SSOT
- design_confirm: approve (autoApprove ON)
- kit_missing_confirm: approve (CameraFinder AVCapture/CameraX · no new package)
- Pattern B · Device AC Camera+GPS Acc≤30 · offline queue · on-device AI
- peer cam-patrol keep · share API only · **cấm** overwrite / invent path / ERP.* / mfeStdUrl
- filter/export/toolbar/tabs: none · hash skip · **cấm** re-scan demo
- next: `/agent-sa-mobile` · e2eQa queued QA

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
- flags: ?ship=1 · ?guest=1 · ?empty=1 · ?deny=1 · ?offline=1 · ?fail=1
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET patrol/sessions?status=Đang tuần&audience=self
- GET patrol/sessions/{id}/check-ins
- POST ai-vision/detect · POST ai-vision/edge-sync
- GET ai-vision/detections/{id}
- POST incident/incidents · /files
- OUT: invent camera-tuan · cameras* · ERP.* · export · cam-view / camera-connect
- DES: DES-MOB-CT-PATROL · FINDER · CAPTURES · CONFIRM · SKIP · SHEET · GUEST · EMPTY-SESSION · BANNERS · GPS-DENY
- T-*: (SA/TL next)

## real-data
- §A/B: yes · Device AC Camera/GPS/Offline/AI · Pattern B · frame evidence required

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/html-to-native-map.md
- prototype-ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html
- prototype-android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/android/index.html
- prior-po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/handoff/po-compact.md
- prior-da: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/handoff/data_analy-compact.md
