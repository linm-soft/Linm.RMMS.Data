# Handoff compact — sa

schemaVersion: 1
feature: anh-vi-tri
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:20:00.000Z
taskId: task_4d299def
slash: /agent-sa-mobile
mode: solution
changeScope: new_page
solution_confirm: approve
autoApprove: ON

## Decisions
- Sheet `DES-MOB-PGC` BY-URL `/anh-vi-tri` · files `purpose=photo-geo-capture` · on-device object geo + HITL · **cấm** invent `api/v1/anh-vi-tri*` / `photo-geo*`
- Object lat/lng ≠ photographer EXIF · return host `attachmentId`+object coords sidecar
- **GAP-PGC-BE-01 CLOSED P1:** không cột Incident object · sidecar + MediaIds/HasGps only · Step 4b **N/A**
- **GAP-PGC-DETECT-01 CLOSED:** detect Lat/Lng = object HITL · conf>30m → no detect
- cameraHeightM=1.5 · conf threshold 30 m · GPS deny `DES-MOB-GPS-DENY` · offline queue · **cấm** fake attachmentId/coords
- peer `photo-geo-capture` keep · **không** overwrite · hosts phan-anh / chup-hien-truong / field-reflect
- BFF: File NuGet + proxy · **cấm** AnhViTriController · ERP.* · mfeStdUrl
- solution_confirm: **approve** · next: **team-lead** (`/agent-team-lead-mobile`) · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| DES-MOB-PGC | Chụp ảnh kèm tọa độ | LinmSheet | #sheet-pgc |
| capturePreview | preview | ImagePreviewFullBleed | EXIF+IMU |
| gimPin | gim 1 điểm | ImageTapPin | cấm multi |
| rowPhotogGps | Vị trí đã chốt | ListRow | photographer |
| rowDistance | Khoảng cách ước lượng | ListRow | on-device |
| rowObjectCoord | Tọa độ vật thể | ListRow | after HITL |
| rowKey | Key | ListRow | attachmentId |
| mapConfirm | map | MapPinSheet | reuse ban-do |
| btnConfirmMap / btnUse | CTA | PrimaryButton | id+object coords |
| DES-MOB-GPS-DENY | Định vị bị tắt | Modal | no geo |

## Screens / zones (ids only)
- #sheet-pgc · #capture-preview · #btn-shutter · #gim-pin · #meta-card · #map-confirm · #btn-use · #btn-cancel · #modal-gps · #validation-banner
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html`
- peerStdUrl= — (native · cấm mfeStdUrl)

## API / tasks (ids only)
- POST files/init · PUT files/{id}/object · POST files/commit · GET files/{id}/object · purpose=photo-geo-capture
- optional POST ai-vision/detect (object Lat/Lng) · GET patrol/sessions
- host POST incident/incidents MediaIds · HasGps
- on-device geo + HITL — no anh-vi-tri/photo-geo API · Step 4b N/A
- T-*: team-lead task breakdown · Dev dual · QA Maestro

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/anh-vi-tri-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/STATUS.md
