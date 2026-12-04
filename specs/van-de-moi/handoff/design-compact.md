# Handoff compact — design

schemaVersion: 1
feature: van-de-moi
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T07:55:00.000Z
taskId: task_4eee0edd
slash: /agent-design-mobile
changeScope: new_page
formPattern: pick→form→INC-CAP→Create (`#INC-N` · DES-MOB-INC-FORM)
real_view_parity: v1
peerStdUrl: N/A

## Decisions
- packKind=`sheet` → full screen `#INC-N`/`DES-MOB-INC-FORM` · **cấm** bottom-sheet
- Title pick «Chọn loại tài sản» · form «Ghi sự cố» · back → van-de · tab incident active
- **≠** overwrite incident-create / phan-anh
- PhotoRow → INC-CAP / anh-vi-tri · sessions live-only · GPS deny DES-MOB-GPS-DENY · offline Create queue
- Proto query: `?screen=form` · `?empty=1` · `?fail=1` · `?deny=1`
- kit_missing: AssetTypeGrid · TunnelCheck · PhotoRow · GpsBar · INC-CAP **approve**
- design_confirm: **approve** (autoApprove ON)
- hash skip: contentHash sha256:van-de-moi-control-hint-20261120 · **no rescan** (`GAP-DES-DEMO-RESCAN-01`)
- GAP-MOB-VDM-DUAL-01 **closed** · SESS/CHK/GIS/CAP/CREATE → SA/Dev
- next: **sa** (`/agent-sa-mobile`) · e2e queued QA
- UNCLEAR: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pickTitle/formTitle | Chọn loại TS · Ghi sự cố | SheetTitle · LargeTitle | INC-N owns chrome |
| identify/assetGrid | Đã/Chưa · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/INC-CAP | Ảnh · Chụp+pin | PhotoRow · Sheet | → anh-vi-tri · max 10 |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | GPS-DENY · medium default |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST incidents |

## Screens / zones (ids only)
- `#INC-N` · `DES-MOB-INC-FORM` · `#sc-pick` · `#sc-form` · `#INC-CAP` · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html`
- peerStdUrl: N/A · real_view_parity: v1 · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types · incident/checklist · patrol/sessions · gis/streets/search · incident/incidents/init-data
- POST incident/incidents · incident/image-marks · files/* via anh-vi-tri
- OUT: invent van-de* · ERP.* · itemsOrDemo · mfeStdUrl
- T-*: (TL next)
- GAP-MOB-VDM-SESS-01 / CHK-01 / GIS-01 / CAP-01 / CREATE-01 → SA/Dev · DUAL-01 closed

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-real-data.md
- po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/po/requirement.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/STATUS.md
