# Handoff compact — sa

schemaVersion: 1
feature: chup-hien-truong
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T09:40:00.000Z
taskId: task_ae73f69c
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
contentHash: sha256:chup-hien-truong-sa-sheet-20261120
bffContentHash: sha256:chup-hien-truong-bff-20261120
priorDesignHash: sha256:chup-hien-truong-control-hint-20261120
analyHash: sha256:chup-hien-truong-control-hint-20261120

## Decisions
- changeScope: new_page (native sheet→screen · BY-URL `/chup-hien-truong` · web VisCapturePage SSOT · **≠** overwrite peer `vis-capture`)
- formPattern: PhotoRow · 4 rows Loc/Acc/Class/Sev · Primary Gắn · Secondary Bỏ qua · Pattern B · DES-MOB-GPS-DENY
- domain: AiVision detect(+uploads) · Incident create · Patrol sessions · BFF catch-all · Step 4b SKIP · **cấm** invent ChupHienTruongController / `chup-hien-truong*` path / ERP.*
- thisAction: Chụp hiện trường / VIS · GPS Acc≤30 · detect · Gắn/Bỏ qua · 1 action=1 feature
- mfe / be: native_dual · App→Mobile.Bff only · **cấm** mfeStdUrl · App→RMMS trực tiếp
- offline: POST fail → local queue → patrol-offline · Pattern B · **cấm** invent offline API
- GPS: device CL/Fused · gate ≤30 · deny→DES-MOB-GPS-DENY · **cấm** fake
- peer: vis-capture keep wire · share API only · OUT camera-tuan / anh-vi-tri / phan-anh / cam-patrol / detect-assets / edge-sync
- open questions: none · dual proto PASS · GAP-MOB-CHT-DUAL-01 closed
- filter/export/toolbar/tabs: none
- next: /agent-tl-mobile · then /agent-dev-ios + /agent-dev-android · e2eQa queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | Nhận diện mặt đường | NavTitle | DES-MOB-VIS-CAPTURE |
| photos | Ảnh hiện trường | PhotoRow | openCapture vision |
| rowLoc/Acc | Vị trí / Sai số | ListRow RO | GPS gate ≤30 |
| rowClass/Sev | Phân loại / Mức | ListRow(+Badge) | detect DTO |
| btnAttach/Skip | Gắn sự cố / Bỏ qua | Primary/Secondary | incident / dismiss |
| validation/gpsDeny | banners · modal | Banner/Modal | Pattern B · DES-MOB-GPS-DENY |

## Screens / zones (ids only)
- sc-vis-capture · sectionPhoto · photos · rowLoc · rowAcc · rowClass · rowSev · btnAttach · btnSkip · validationBanner · gpsDeny
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html`
- peerStdUrl= — · mfeStdUrl=cấm · demo=N/A · route `/chup-hien-truong`

## API / tasks (ids only)
- POST ai-vision/uploads/init · PUT …/object · POST …/complete (optional)
- POST ai-vision/detect · GET ai-vision/detections/{id}
- GET patrol/sessions · POST incident/incidents
- OUT: invent chup-hien-truong · ERP.* · detect-assets · edge-sync · files photo-geo · on-device · fake GPS/class
- T-CHT-01 shell+entry · T-CHT-02 Photo+GPS · T-CHT-03 detect bind · T-CHT-04 attach/skip · T-CHT-05 offline banners · T-CHT-06 ApiClient wire
- T-BE optional Detect harden · pending TL · **không** SA Step 4b
- Device AC: AC-NAV · AC-PHOTO · AC-GPS · AC-GATE · AC-DET · AC-ATT · AC-SKIP · AC-OFF · AC-KIT · AC-BFF

## real-data
- §A/B: yes · §D map: none · §E: GPS/detect/attach/skip/offline · BFF live · DTO Detect/CreateIncident bind

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/chup-hien-truong-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/chup-hien-truong-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/design-compact.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/po-compact.md
- prior data_analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/STATUS.md
