# Handoff compact — data_analy

schemaVersion: 1
feature: phan-anh
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T06:01:00.000Z
taskId: task_f567cb26

## Decisions
- changeScope: new_page (native BY-URL sheet · web FieldReflect+IncidentCreate `/phan-anh` · **cấm** typed CRUD / invent path)
- formPattern: pick TS (known/unknown) → kind · checklist · PhotoRow(anh-vi-tri) · chainage · session · GPS · severity · desc → POST incident/incidents
- mfe / be: Mobile.Bff · integration/asset-types · incident/checklist · patrol/sessions · gis/streets/search · incident/incidents · image-marks · files/uploads capture · DOMAIN Incident/Patrol/Integration/Gis · **cấm ERP.***
- entry: Field hub → `/phan-anh` · title «Phản ánh hiện trường» · **≠** `/van-de/moi`
- open questions: none (CTX written from BY-URL + web + peers)
- filter: none · export: none · toolbar: none
- peer: field-reflect · web-rmms-field-reflect · incident-create/van-de-moi **không** overwrite · OUT chup-hien-truong / camera-tuan / feedback

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Phản ánh hiện trường | SheetTitle | DES-MOB-FIELD-REFLECT · #FR-REFLECT · FR-00 |
| identify/assetGrid | Đã/Chưa xác định · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET incident/checklist |
| photos/addPhoto | Ảnh hiện trường | PhotoRow · Camera | → anh-vi-tri · MediaIds |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | DES-MOB-GPS-DENY |
| btnCreate | Tạo vấn đề | Primary | POST incidents · offline queue |

## Screens / zones (ids only)
- FR-REFLECT · FR-00 · pick · form · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types · GET incident/checklist · GET patrol/sessions · GET gis/streets/search
- POST incident/incidents · POST incident/image-marks
- files/* / ai-vision/uploads (capture peer)
- OUT: invent phan-anh · ERP.* · export · itemsOrDemo
- peers: no enqueue · field-reflect=peer keep · anh-vi-tri=shared_action
- T-*: (PO/TL next)
- GAP-MOB-PA-SESS-01 / CHK-01 / GIS-01 / MEDIA-01 → Dev/SA

## real-data
- §A/B: yes · §D map: none (capture peer) · §E: pick/form/create/offline/sessions

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/phan-anh.md
