# Handoff compact — team_lead

schemaVersion: 1
feature: van-de-moi
packKind: sheet
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T14:50:00.000Z
taskId: task_09aa5295
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: true
android_repo_confirm: true
be_repo_confirm: rmms
kit_missing_confirm: approve
contentHash: sha256:van-de-moi-tl-sheet-20261120
priorSaHash: sha256:van-de-moi-sa-sol-20261120
analyHash: sha256:van-de-moi-control-hint-20261120

## Decisions
- changeScope: new_page (native BY-URL sheet · `/van-de/moi` · DES-MOB-INC-FORM · **≠** overwrite incident-create / phan-anh)
- formPattern: pick→form→INC-CAP→Create (`#INC-N`) · PhotoRow→anh-vi-tri · sessions live-only · GPS deny · offline Create queue
- thisAction: Ghi sự cố only · 1 action=1 feature
- mfe / be: native_dual · App→Mobile.Bff only · Incident/Patrol/Integration/Gis · File via peer · Step 4b N/A · T-BFF/T-BE n/a · **cấm** invent `van-de*` / ERP.* / mfeStdUrl
- entry: van-de FAB/banner · trang-chu quick → `/van-de/moi` · back → van-de · route_a · full screen · **cấm** bottom-sheet
- open questions: none · dual proto PASS · GAP-MOB-VDM-SESS/CHK/GIS/CAP/CREATE CLOSED · DUAL-01 closed
- filter/export/toolbar/tabs: none
- peer: incident-create keep · phan-anh keep · anh-vi-tri=shared_action · OUT chup-hien-truong / camera-tuan / feedback
- next: /agent-dev-ios (T-IOS-VDM) → /agent-dev-android (T-AND-VDM) → /agent-qa-mobile · e2eQa queued QA only
- TL cấm: implement code · e2e · yarn build/start:std · Step 4b / migration

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pickTitle/formTitle | Chọn loại TS · Ghi sự cố | SheetTitle · LargeTitle | INC-N owns chrome |
| identify/assetGrid | Đã/Chưa · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/INC-CAP | Ảnh · Chụp+pin | PhotoRow · Sheet | → anh-vi-tri · max 10 |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | GPS-DENY · medium |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST · offline |

## Screens / zones (ids only)
- #INC-N · DES-MOB-INC-FORM · #sc-pick · #sc-form · #INC-CAP · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- reviewUrl iOS=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html`
- reviewUrl Android=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html`
- peerStdUrl= — · mfeStdUrl=cấm · demo=N/A · route `/van-de/moi`

## API / tasks (ids only)
- GET integration/asset-types · incident/checklist · incident/incidents/init-data · patrol/sessions · gis/streets/search
- POST incident/incidents · incident/image-marks · files/* via anh-vi-tri
- OUT: invent van-de* · ERP.* · checklist CRUD · itemsOrDemo · Step 4b · mfeStdUrl
- **T-IOS-VDM** pending · **T-AND-VDM** pending · T-BE/T-KIT/T-BFF/T-BE-MIG n/a · T-QA-VDM pending
- SA map: T-VDM-IOS-01…03 · T-VDM-AND-01…03 → T-IOS-VDM / T-AND-VDM
- Device AC: GPS · Camera max10 · Offline · Sessions live-only · JWT · Dual

## real-data
- §A/B: yes · §D map: none (GIS assist + INC-CAP peer) · §E: pick/form/create/offline/sessions · BFF live · Step 4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/task/van-de-moi.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/design.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/html-to-native-map.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/STATUS.md
