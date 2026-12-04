# Handoff compact — team_lead

schemaVersion: 1
feature: anh-vi-tri
packKind: sheet
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:20:00.000Z
taskId: task_c7d5bbd4
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: true
android_repo_confirm: true
be_repo_confirm: rmms
kit_missing_confirm: none
contentHash: sha256:anh-vi-tri-tl-sheet-20261120
priorSaHash: sha256:anh-vi-tri-sa-sheet-20261120
analyHash: sha256:anh-vi-tri-control-hint-20261120

## Decisions
- changeScope: new_page (native BY-URL sheet · `/anh-vi-tri` · DES-MOB-PGC · **≠** overwrite peer `photo-geo-capture`)
- formPattern: still → gim 1 pin → meta → map HITL → files purpose=photo-geo-capture → host attachmentId+object coords
- thisAction: PhotoGeo sheet `#sheet-pgc` only · photographer ≠ object · 1 action=1 feature
- mfe / be: native_dual · App→Mobile.Bff only · File/AiVision/Incident/Patrol · Step 4b N/A · T-BFF/T-BE n/a · **cấm** invent `anh-vi-tri*` / `photo-geo*` / ERP.* / mfeStdUrl
- entry: host PhotoRow openCapture('photo-geo') · phan-anh / chup-hien-truong / field-reflect · route_a
- open questions: none · dual proto PASS · GAP-PGC-BE-01/DETECT-01 CLOSED · GAP-MOB-AVT-DUAL-01 closed
- filter/export/toolbar/tabs: none
- peer: photo-geo-capture keep wire · share File/HITL only · OUT chup-hien-truong / camera-tuan / patrol-pin / phan-anh form
- next: /agent-dev-ios (T-IOS-AVT) → /agent-dev-android (T-AND-AVT) → /agent-qa-mobile · e2eQa queued QA only
- TL cấm: implement code · e2e · yarn build/start:std · Step 4b / migration

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Chụp ảnh kèm tọa độ | SheetTitle | DES-MOB-PGC · #sheet-pgc |
| capturePreview/btnShutter | preview · Chụp | ImagePreview · Shutter | #capture-preview · #btn-shutter |
| gimPin | (1 điểm) | ImageTapPin | #gim-pin · cấm multi |
| rowKey/Photog/Distance/Object | Key · Vị trí · Khoảng cách · Tọa độ | ListRow RO | #meta-card · photog≠object |
| mapConfirm/btnConfirmMap | map · Xác nhận | MapPinSheet · Primary | HITL |
| btnUse/Cancel | Dùng ảnh / Hủy | Primary/Secondary | id+object coords / dismiss |
| gpsDeny/banners | deny · sai số · fail | Modal/Banner | DES-MOB-GPS-DENY |

## Screens / zones (ids only)
- sheet-pgc · capture-preview · btn-shutter · gim-pin · meta-card · map-confirm · btn-use · btn-cancel · modal-gps · validation-banner
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html`
- peerStdUrl= — · mfeStdUrl=cấm · demo=N/A · route `/anh-vi-tri`

## API / tasks (ids only)
- POST files/init · PUT files/{id}/object · POST files/commit · GET files/{id}/object · purpose=photo-geo-capture
- optional POST ai-vision/detect · GET patrol/sessions · host POST incident/incidents MediaIds · HasGps
- OUT: invent anh-vi-tri · photo-geo · ERP.* · multi-pin · fake attachmentId · Step 4b
- **T-IOS-AVT** pending · **T-AND-AVT** pending · T-BE/T-KIT/T-BFF/T-BE-MIG n/a · T-QA-AVT pending
- SA map: T-AVT-01…06 → T-IOS/T-AND
- Device AC: GPS · still · gim1 · HITL ≤30m · offline queue · JWT files · dual

## real-data
- §A/B: yes · §D map: hitl · §E: capture/gim/HITL/files/detect/offline · BFF live · Step 4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/task/anh-vi-tri.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/design.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/html-to-native-map.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/STATUS.md
