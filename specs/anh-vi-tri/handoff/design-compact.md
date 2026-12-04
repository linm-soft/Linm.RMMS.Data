# Handoff compact — design

schemaVersion: 1
feature: anh-vi-tri
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T04:12:16.000Z
taskId: task_4a28c2c9

## Decisions
- changeScope: new_page (native BY-URL sheet · web PhotoGeoPage SSOT · `/anh-vi-tri` · **≠** overwrite peer photo-geo-capture)
- formPattern: capture still → gim 1 pin → meta → map HITL → FileService purpose=photo-geo-capture → host attachmentId+object coords
- mfe / be: Mobile.Bff · files/* · optional ai-vision/detect · patrol/sessions · host MediaIds · **cấm ERP.*** · **cấm** invent anh-vi-tri/photo-geo API
- entry: host PhotoRow openCapture('photo-geo') · phan-anh / chup-hien-truong / field-reflect
- open questions: GAP-PGC-BE-01 / DETECT-01 → SA · dual proto PASS
- filter: none · export: none · toolbar: none · tabs: none
- peer: photo-geo-capture keep · OUT chup-hien-truong / camera-tuan / patrol-pin / phan-anh form
- autoApprove: ON · design_confirm approve · e2eQa: queued QA only
- hash skip: contentHash sha256:anh-vi-tri-control-hint-20261120 · **cấm** re-scan (GAP-DES-DEMO-RESCAN-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Chụp ảnh kèm tọa độ | SheetTitle | DES-MOB-PGC · #sheet-pgc |
| capturePreview/btnShutter | preview · Chụp | ImagePreview · Shutter | #capture-preview · #btn-shutter |
| gimPin | (1 điểm) | ImageTapPin | #gim-pin · cấm multi |
| rowKey/Photog/Distance/Object | Key · Vị trí · Khoảng cách · Tọa độ vật thể | ListRow RO | #meta-card |
| mapConfirm/btnConfirmMap | map · Xác nhận vị trí | MapPinSheet · Primary | HITL |
| btnUse/Cancel | Dùng ảnh / Hủy | Primary/Secondary | return / dismiss |
| gpsDeny/banners/toasts | deny · sai số · ok/fail | Modal/Banner/Toast | DES-MOB-GPS-DENY |

## Screens / zones (ids only)
- sheet-pgc · capture-preview · btn-shutter · gim-pin · meta-card · row-key · row-photog · row-distance · row-object · map-confirm · map-pin · btn-confirm-map · btn-use · btn-cancel · sheet-pgc-review · validation-banner · modal-gps
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html`
- query: ?deny=1 · ?conf=45 · ?compass=1 · ?step=map · ?fail=1
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- POST files/init · PUT files/{id}/object · POST files/commit · GET files/{id}/object · purpose=photo-geo-capture
- POST ai-vision/detect (optional · object HITL Lat/Lng)
- GET patrol/sessions · POST incident/incidents (host MediaIds)
- OUT: invent anh-vi-tri · photo-geo · ERP.* · multi-pin · fake attachmentId
- peers: no enqueue · photo-geo-capture=peer keep
- T-*: SA GAP-PGC-BE-01/DETECT-01 · Dev dual · QA Maestro

## Device AC (ids)
- GPS photographer + EXIF · deny modal · cấm fake
- Camera still · gim 1 pin · IMU sidecar · cameraHeightM=1.5 SA
- Map HITL confirm SSOT object · confidence ≤30 m SA
- Offline compute OK · upload queue · cấm fake attachmentId
- Dual iOS+Android proto PASS

## real-data
- §A/B: yes · §D map: hitl · §E: capture/gim/HITL/files/detect/offline

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/html-to-native-map.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/handoff/po-compact.md
- prior data_analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/handoff/data_analy-compact.md
