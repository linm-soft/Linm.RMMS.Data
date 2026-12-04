# Handoff compact — team_lead

schemaVersion: 1
feature: phan-anh
packKind: sheet
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T13:15:00.000Z
taskId: task_9c2be964
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: true
android_repo_confirm: true
be_repo_confirm: rmms
kit_missing_confirm: approve
contentHash: sha256:phan-anh-tl-sheet-20261120
priorSaHash: sha256:phan-anh-sa-sol-20261120
analyHash: sha256:phan-anh-control-hint-20261120

## Decisions
- changeScope: new_page (native BY-URL sheet · `/phan-anh` · DES-MOB-FIELD-REFLECT · **≠** overwrite field-reflect / van-de-moi)
- formPattern: pick→form→Create (`#FR-REFLECT`/`FR-00`) · PhotoRow→anh-vi-tri · sessions live-only · GPS deny · offline Create queue
- thisAction: Phản ánh hiện trường only · 1 action=1 feature
- mfe / be: native_dual · App→Mobile.Bff only · Incident/Patrol/Integration/Gis · File via peer · Step 4b N/A · T-BFF/T-BE n/a · **cấm** invent `phan-anh*` / ERP.* / mfeStdUrl
- entry: Field hub → `/phan-anh` · route_a · full screen · **cấm** bottom-sheet
- open questions: none · dual proto PASS · GAP-MOB-PA-SESS/CHK/GIS/MEDIA CLOSED · DUAL-01 closed
- filter/export/toolbar/tabs: none
- peer: field-reflect keep · anh-vi-tri=shared_action · OUT chup-hien-truong / camera-tuan / feedback / van-de-moi overwrite
- next: /agent-dev-ios (T-IOS-PA) → /agent-dev-android (T-AND-PA) → /agent-qa-mobile · e2eQa queued QA only
- TL cấm: implement code · e2e · yarn build/start:std · Step 4b / migration

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Phản ánh hiện trường | SheetTitle | DES-MOB-FIELD-REFLECT · #FR-REFLECT |
| identify/assetGrid | Đã/Chưa · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/addPhoto | Ảnh hiện trường | PhotoRow · Camera | → anh-vi-tri |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | GPS-DENY |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST · offline |

## Screens / zones (ids only)
- #FR-REFLECT · FR-00 · #sc-pick · #sc-form · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html`
- peerStdUrl= — · mfeStdUrl=cấm · demo=N/A · route `/phan-anh`

## API / tasks (ids only)
- GET integration/asset-types · incident/checklist · patrol/sessions · gis/streets/search
- POST incident/incidents · incident/image-marks · files/* via anh-vi-tri
- OUT: invent phan-anh · ERP.* · checklist CRUD · itemsOrDemo · Step 4b · mfeStdUrl
- **T-IOS-PA** pending · **T-AND-PA** pending · T-BE/T-KIT/T-BFF/T-BE-MIG n/a · T-QA-PA pending
- SA map: T-PA-IOS-01…03 · T-PA-AND-01…03 → T-IOS-PA / T-AND-PA
- Device AC: GPS · Camera max10 · Offline · Sessions live-only · JWT · Dual

## real-data
- §A/B: yes · §D map: none (capture peer) · §E: pick/form/create/offline/sessions · BFF live · Step 4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/task/phan-anh.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/design.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/html-to-native-map.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/STATUS.md
