# Handoff compact — data_analy

schemaVersion: 1
feature: van-de-moi
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T07:35:53.000Z
taskId: task_6774490f

## Decisions
- changeScope: new_page (sheet INC-N · pick+form+Create · INC-CAP · **cấm** typed CRUD / export invent)
- formPattern: IncidentCreate pick→form · owns chrome «Ghi sự cố»
- mfe / be: BY-URL `/van-de/moi` → IncidentCreatePage · POST `incident/incidents` · GET asset-types · checklist · sessions · gis/streets · files/uploads · Incident domain · **cấm ERP.***
- parent: van-de FAB/banner · trang-chu quick · back → van-de
- siblings: van-de · van-de-detail · van-de-checklist · van-de-trao-doi (nav only · **không** enqueue this turn)
- peer: incident-create · phan-anh · field-reflect · anh-vi-tri (shared_action) · chup-hien-truong OUT — **không** overwrite
- CTX: created docs/context/features/van-de-moi.md this run
- open questions: GAP-MOB-VDM-SESS-01 live-only · GAP-MOB-VDM-DUAL-01 Design proto · GAP-MOB-VDM-CHK-01 checklist GET only
- filter: none · export: none · toolbar: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pickTitle | Chọn loại tài sản | SheetTitle | screen=pick |
| formTitle | Ghi sự cố | LargeTitle | INC-N owns chrome |
| assetGrid | loại TS | AssetTypeGrid | GET asset-types |
| kindPills | Hư/Hỏng · Mất | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos / INC-CAP | Ảnh | PhotoRow / Sheet | max 10 · pins |
| sessionStamp | Ca / tuyến | ListRow RO | live sessions |
| gpsLock | Định vị | GpsBar | DES-MOB-GPS-DENY |
| severity | Mức độ | Select | medium default |
| btnCreate | Tạo vấn đề | PrimaryButton | POST CreateIncidentRequest |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- INC-N (pick+form) · INC-CAP · screen=pick · screen=form · gpsDeny · leaveConfirm
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types
- GET incident/checklist?assetTypeCode=
- GET incident/incidents/init-data (optional catalogs)
- GET patrol/sessions (live-only)
- GET gis/streets/search
- POST incident/incidents · POST incident/image-marks
- files/* · ai-vision/uploads* (capture) · optional ai-vision/detect
- OUT: invent api/v1/van-de* · Excel/export · list/detail/checklist CRUD
- enqueue: none
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none (GIS assist + INC-CAP peer) · §E: offline/create/session/media/pins

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/van-de-moi.md
- peer: docs/context/features/incident-create.md · van-de.md · web-rmms-cam-incident.md
