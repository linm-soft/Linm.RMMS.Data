# Handoff compact — po

schemaVersion: 1
feature: phan-anh
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T06:10:00.000Z
taskId: task_9933d542

## Decisions
- changeScope: new_page (native BY-URL `/phan-anh` · web FieldReflect+IncidentCreate · **cấm** overwrite field-reflect / van-de-moi)
- goal: 1 action = Phản ánh hiện trường · pick → form → Tạo vấn đề · PhotoRow → anh-vi-tri
- filter: none · export: none · toolbar: none · tabs: none
- device: GPS chốt+deny · Camera max10 · Offline queue Create · Sessions live-only · JWT BFF · Dual iOS/Android
- API: GET asset-types · checklist · sessions · gis/streets/search · POST incidents · image-marks · **cấm** invent phan-anh / ERP.*
- open questions: GAP-MOB-PA-SESS/CHK/GIS/MEDIA/DUAL → Dev/SA/Design · none block PO DoR
- autoApprove: ON · e2eQa queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Phản ánh hiện trường | SheetTitle | DES-MOB-FIELD-REFLECT · #FR-REFLECT |
| identify/assetGrid | Đã/Chưa xác định · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/addPhoto | Ảnh hiện trường | PhotoRow · Camera | → anh-vi-tri · MediaIds |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | DES-MOB-GPS-DENY |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST incidents · offline |

## Screens / zones (ids only)
- FR-REFLECT · FR-00 · pick · form · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- reviewUrl= (Design next dual)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types · GET incident/checklist · GET patrol/sessions · GET gis/streets/search
- POST incident/incidents · POST incident/image-marks
- files/* / capture peer anh-vi-tri
- OUT: invent phan-anh · ERP.* · export · itemsOrDemo · overwrite field-reflect
- peers: anh-vi-tri=shared_action · field-reflect=peer keep
- T-*: (TL next)
- GAP-MOB-PA-SESS-01 / CHK-01 / GIS-01 / MEDIA-01 / DUAL-01

## Device AC
- GPS · Camera · Offline · Sessions live-only · JWT · Dual — PASS DoD §5–7 requirement

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/handoff/data_analy-compact.md
