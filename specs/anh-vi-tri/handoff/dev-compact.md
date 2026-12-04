# Handoff compact — dev

schemaVersion: 1
feature: anh-vi-tri
packKind: sheet
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:45:00.000Z
taskId: task_efd6cb67
autoApprove: ON
e2eQa: ON
contentHash: sha256:anh-vi-tri-dev-sheet-20261120
priorTlHash: sha256:anh-vi-tri-tl-sheet-20261120
analyHash: sha256:anh-vi-tri-control-hint-20261120

## Decisions
- changeScope: new_page (native BY-URL sheet · `/anh-vi-tri` · DES-MOB-PGC · **≠** overwrite peer `photo-geo-capture`)
- formPattern: still → gim 1 pin → meta → map HITL → files purpose=photo-geo-capture → host attachmentId+object coords
- thisAction: PhotoGeo sheet `#sheet-pgc` only · photographer ≠ object
- mfe / be: native_dual · App→Mobile.Bff only · Step 4b **N/A** · T-BFF/T-BE n/a · **cấm** invent anh-vi-tri* / photo-geo* / ERP.* / mfeStdUrl
- entry: host PhotoRow openCapture('photo-geo') · + BY-URL `/anh-vi-tri` present sheet · route_a
- peer: photo-geo-capture keep wire · reuse PhotoGeoCapture module dual
- build: iOS xcodegen+xcodebuild iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- debt: offline file upload queue = fail toast · cấm fake attachmentId · compute on-device OK
- next: /agent-qa-mobile · e2eQa queued QA only · **cấm** e2e ở Dev
- filter/export/toolbar/tabs: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Chụp ảnh kèm tọa độ | SheetTitle | #sheet-pgc · BY-URL anh-vi-tri |
| capturePreview/btnShutter | preview · Chụp | ImagePreview · Shutter | reuse peer |
| gimPin | (1 điểm) | ImageTapPin | cấm multi |
| rowKey/Photog/Distance/Object | meta RO | ListRow | #meta-card |
| mapConfirm/btnConfirmMap | map · Xác nhận | MapPinSheet · Primary | HITL |
| btnUse/Cancel | Dùng ảnh / Hủy | Primary/Secondary | id+object / dismiss |
| gpsDeny | Định vị bị tắt | Modal | DES-MOB-GPS-DENY |

## Screens / zones (ids only)
- sheet-pgc · capture-preview · btn-shutter · gim-pin · meta-card · map-confirm · btn-use · btn-cancel · modal-gps · validation-banner · anh-vi-tri (slug)
- mfeStdUrl=cấm · peerStdUrl=— · demo=N/A · route `/anh-vi-tri`

## API / tasks (ids only)
- POST files/init · PUT files/{id}/object · POST files/commit · GET files/{id}/object · purpose=photo-geo-capture
- optional POST ai-vision/detect · host MediaIds · HasGps
- OUT: invent anh-vi-tri · photo-geo · ERP.* · multi-pin · fake attachmentId · Step 4b
- **T-IOS-AVT** done · **T-AND-AVT** done · T-BE/T-BFF n/a · T-QA-AVT pending

## real-data
- §A/B: yes · §D map: hitl · §E: capture/gim/HITL/files/detect/offline-compute · BFF live · Step 4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/STATUS.md
