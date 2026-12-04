# Handoff compact — data_analy

schemaVersion: 1
feature: anh-vi-tri
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:07:23.000Z
taskId: task_ad656dda

## Decisions
- changeScope: new_page (native BY-URL sheet · web PhotoGeoPage SSOT · `/anh-vi-tri` · **cấm** typed CRUD / invent path)
- formPattern: capture still → gim 1 pin → meta rows → map HITL → FileService purpose=photo-geo-capture → return attachmentId+object coords
- mfe / be: Mobile.Bff · files/* · optional ai-vision/detect · patrol/sessions · host incident MediaIds · DOMAIN File/AiVision/Incident/Patrol · **cấm ERP.***
- entry: host PhotoRow openCapture('photo-geo') · phan-anh / chup-hien-truong / field-reflect · **không** hub tuần đường
- open questions: none (CTX written from BY-URL + PhotoGeoPage + peers)
- filter: none · export: none · toolbar: none
- peer: photo-geo-capture · web-rmms-photo-geo **không** overwrite · OUT chup-hien-truong / camera-tuan / patrol-pin / phan-anh form

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Chụp ảnh kèm tọa độ | SheetTitle | DES-MOB-PGC · #sheet-pgc |
| capturePreview/btnShutter | preview · Chụp | ImagePreview · Shutter | #capture-preview · #btn-shutter |
| gimPin | (1 điểm) | ImageTapPin | #gim-pin · cấm multi |
| rowKey/Photog/Distance/Object | Key · Vị trí · Khoảng cách · Tọa độ vật thể | ListRow RO | meta-card |
| mapConfirm/btnConfirmMap | map · Xác nhận vị trí | MapPinSheet · Primary | HITL |
| btnUse/Cancel | Dùng ảnh / Hủy | Primary/Secondary | after confirm |
| gpsDeny/banners/toasts | deny · sai số · ok/fail | Modal/Banner/Toast | DES-MOB-GPS-DENY |

## Screens / zones (ids only)
- sheet-pgc · capture-preview · btn-shutter · gim-pin · meta-card · row-key · row-photog · row-distance · row-object · map-confirm · map-pin · btn-confirm-map · btn-use · btn-cancel · sheet-pgc-review · validation-banner
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- POST files/init · PUT files/{id}/object · POST files/commit · GET files/{id}/object
- POST ai-vision/detect (optional · object HITL Lat/Lng)
- GET patrol/sessions · POST incident/incidents (host)
- OUT: invent anh-vi-tri · photo-geo · client objectKey · resign URL · ERP.* · export
- peers: no enqueue · photo-geo-capture=peer keep
- T-*: (PO/TL next)
- GAP-PGC-BE-01 / DETECT-01 → SA

## real-data
- §A/B: yes · §D map: hitl · §E: capture/gim/HITL/files/detect/offline

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/anh-vi-tri-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/anh-vi-tri-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/anh-vi-tri-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/anh-vi-tri-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/anh-vi-tri.md
