# Handoff compact — team_lead

schemaVersion: 1
feature: camera-tuan
packKind: sheet
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:33:00.000Z
taskId: task_35c565c8
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:camera-tuan-tl-20261120
priorSaHash: sha256:camera-tuan-sa-20261120
bffContentHash: sha256:camera-tuan-bff-20261120

## Decisions
- changeScope: new_page · sheet · BY-URL `/camera-tuan` · web CamPatrolPage SSOT
- formPattern: finder+file · model Sự cố/Biển báo · confirm formSheet · Pattern B
- route_confirm: route_a (`/camera-tuan` → `#sc-cam-patrol`)
- thisAction: Camera tuần (finder+file · detect/edge · capture · confirm/skip)
- mfe / be: native_dual · Mobile.Bff catch-all · **cấm** mfeStdUrl · CameraTuanController · invent path · ERP.* · Step 4b SKIP · T-BE/T-BFF n/a
- Device: CameraFinder · GPS Acc≤30 · offline queue · on-device AI · ImageBase64 non-null · **cấm** fake GPS/class
- kit: reuse dual + CameraFinder approved · **không** T-KIT-*
- peer: cam-patrol keep · share API only · **cấm** overwrite
- open questions: none
- next: `/agent-dev-ios` + `/agent-dev-android` · then `/agent-qa-mobile` · GAP-PKT-ROLE-01 stop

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
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/android/index.html
- peerStdUrl=— · mfeStdUrl=cấm · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET patrol/sessions · GET check-ins · POST ai-vision/detect · POST edge-sync · GET detections/{id} · POST incident/incidents · /files
- T-CT-IOS-01..06 pending · T-CT-AND-01..06 pending · T-BE/T-BFF n/a · T-CT-QA-01 queued
- OUT: invent camera-tuan · cameras* · ERP.* · mfeStdUrl · overwrite cam-patrol · fake GPS/class · Step 4b
- Gaps: GAP-MOB-CT-01..06 → Dev (map SA T-CT-01..06)
- next: /agent-dev-ios → /agent-dev-android · QA queued · **cấm** chain turn này

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/task/camera-tuan.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/handoff/design-compact.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/STATUS.md
