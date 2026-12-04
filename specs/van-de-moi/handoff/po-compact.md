# Handoff compact — po

schemaVersion: 1
feature: van-de-moi
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T07:50:00.000Z
taskId: task_4d4039b5

## Decisions
- changeScope: new_page (native BY-URL `/van-de/moi` · web IncidentCreatePage · **cấm** overwrite incident-create / phan-anh)
- goal: 1 action = Ghi sự cố · pick → form → INC-CAP → Tạo vấn đề · offline queue
- filter: none · export: none · toolbar: none · tabs: none
- device: GPS chốt+deny · Camera max10 · Offline queue Create · Sessions live-only · JWT BFF · Dual iOS/Android
- API: GET asset-types · checklist · sessions · gis/streets · init-data · POST incidents · image-marks · **cấm** invent van-de* / ERP.*
- open questions: GAP-MOB-VDM-SESS/DUAL/CHK/GIS/CAP/CREATE → Dev/SA/Design · none block PO DoR
- autoApprove: ON · e2eQa queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pickTitle/formTitle | Chọn loại TS · Ghi sự cố | SheetTitle · LargeTitle | INC-N owns chrome |
| identify/assetGrid | Đã/Chưa xác định · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/INC-CAP | Ảnh · Chụp+pin | PhotoRow · Sheet | max 10 · → anh-vi-tri |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | DES-MOB-GPS-DENY |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST incidents · offline |

## Screens / zones (ids only)
- INC-N · DES-MOB-INC-FORM · INC-CAP · screen=pick · screen=form · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- reviewUrl= (Design next dual)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types · GET incident/checklist · GET incident/incidents/init-data · GET patrol/sessions · GET gis/streets/search
- POST incident/incidents · POST incident/image-marks
- files/* / capture peer anh-vi-tri · optional ai-vision
- OUT: invent van-de* · ERP.* · export · itemsOrDemo · overwrite incident-create/phan-anh
- peers: anh-vi-tri=shared_action · incident-create/phan-anh=peer keep
- T-*: (TL next)
- GAP-MOB-VDM-SESS-01 / DUAL-01 / CHK-01 / GIS-01 / CAP-01 / CREATE-01

## Device AC
- GPS · Camera · Offline · Sessions live-only · JWT · Dual — PASS DoD §5–7 requirement

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/handoff/data_analy-compact.md
