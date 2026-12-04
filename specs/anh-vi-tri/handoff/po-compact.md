# Handoff compact — po

schemaVersion: 1
feature: anh-vi-tri
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:09:51.000Z
taskId: task_13d3c69f

## Decisions
- changeScope: new_page (native BY-URL sheet · web PhotoGeoPage SSOT · `/anh-vi-tri` · **cấm** typed CRUD / invent path)
- goal: capture still → gim 1 pin → meta → map HITL → FileService purpose=photo-geo-capture → host attachmentId+object coords
- entry: host PhotoRow openCapture('photo-geo') · phan-anh / chup-hien-truong / field-reflect
- peer: photo-geo-capture keep · **không** overwrite · OUT chup-hien-truong / camera-tuan / patrol-pin / phan-anh form
- filter/export/toolbar/tabs: none
- mfe: — native · BFF files/* · optional ai-vision/detect · patrol/sessions · host MediaIds · **cấm** mfeStdUrl / ERP.*
- open questions: GAP-PGC-BE-01 / DETECT-01 → SA · dual proto → Design
- autoApprove: ON · e2eQa: queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Chụp ảnh kèm tọa độ | SheetTitle | DES-MOB-PGC · #sheet-pgc |
| capturePreview/btnShutter | preview · Chụp | ImagePreview · Shutter | GPS ok · #i-camera |
| gimPin | (1 điểm) | ImageTapPin | #gim-pin · cấm multi |
| rowKey/Photog/Distance/Object | Key · Vị trí · Khoảng cách · Tọa độ vật thể | ListRow RO | meta-card |
| mapConfirm/btnConfirmMap | map · Xác nhận vị trí | MapPinSheet · Primary | HITL bắt buộc |
| btnUse/Cancel | Dùng ảnh / Hủy | Primary/Secondary | return payload / dismiss |
| gpsDeny/banners/toasts | deny · sai số · ok/fail | Modal/Banner/Toast | DES-MOB-GPS-DENY |

## Screens / zones (ids only)
- sheet-pgc · capture-preview · btn-shutter · gim-pin · meta-card · row-key · row-photog · row-distance · row-object · map-confirm · map-pin · btn-confirm-map · btn-use · btn-cancel · sheet-pgc-review · validation-banner
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## Device AC (ids)
- GPS photographer + EXIF · deny modal · cấm fake
- Camera still · gim 1 pin · IMU sidecar · cameraHeightM=1.5 SA
- Map HITL confirm SSOT object · confidence ≤30 m SA
- Offline compute OK · upload queue · cấm fake attachmentId
- JWT files/* · cấm resign URL · cấm client objectKey
- Dual iOS+Android

## API / tasks (ids only)
- POST files/init · PUT files/{id}/object · POST files/commit · GET files/{id}/object · purpose=photo-geo-capture
- POST ai-vision/detect (optional · object HITL Lat/Lng)
- GET patrol/sessions · POST incident/incidents (host MediaIds)
- OUT: invent anh-vi-tri/photo-geo · ERP.* · export · multi-pin
- T-*: Design dual · SA GAP-PGC-BE-01/DETECT-01 · Dev iOS+Android · QA Maestro
- peers: no enqueue · photo-geo-capture=peer keep

## DoD (slim)
1. openCapture → sheet owner anh-vi-tri
2. GPS deny / 1 gim / HITL / files commit / Use payload
3. photographer ≠ object · dual Design · QA queued

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/anh-vi-tri-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/anh-vi-tri-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/anh-vi-tri-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/handoff/data_analy-compact.md
