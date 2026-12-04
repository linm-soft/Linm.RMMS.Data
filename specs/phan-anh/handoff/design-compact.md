# Handoff compact — design

schemaVersion: 1
feature: phan-anh
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T06:20:00.000Z
taskId: task_4b620702
slash: /agent-design-mobile
changeScope: new_page
formPattern: pick→form→Create (`#FR-REFLECT` · DES-MOB-FIELD-REFLECT)
real_view_parity: v1
peerStdUrl: N/A

## Decisions
- packKind=`sheet` → full screen `#FR-REFLECT`/`FR-00` · **cấm** bottom-sheet
- Title «Phản ánh hiện trường» · entry Field hub `/phan-anh` · **≠** overwrite field-reflect / van-de-moi
- PhotoRow → anh-vi-tri · sessions live-only · GPS deny DES-MOB-GPS-DENY · offline Create queue
- Proto query: `?screen=form` · `?empty=1` · `?fail=1` · `?deny=1`
- kit_missing: AssetTypeGrid · TunnelCheck · PhotoRow · GpsBar **approve**
- design_confirm: **approve** (autoApprove ON)
- hash skip: contentHash sha256:phan-anh-control-hint-20261120 · **no rescan** (`GAP-DES-DEMO-RESCAN-01`)
- GAP-MOB-PA-DUAL-01 **closed** · SESS/CHK/GIS/MEDIA → SA/Dev
- next: **sa** (`/agent-sa-mobile`) · e2e queued QA
- UNCLEAR: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Phản ánh hiện trường | SheetTitle | DES-MOB-FIELD-REFLECT |
| identify/assetGrid | Đã/Chưa · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/addPhoto | Ảnh hiện trường | PhotoRow · Camera | → anh-vi-tri |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | GPS-DENY |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST incidents |

## Screens / zones (ids only)
- `#FR-REFLECT` · `FR-00` · `#sc-pick` · `#sc-form` · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html`
- peerStdUrl: N/A · real_view_parity: v1 · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types · incident/checklist · patrol/sessions · gis/streets/search
- POST incident/incidents · incident/image-marks · files/* via anh-vi-tri
- OUT: invent phan-anh · ERP.* · itemsOrDemo · mfeStdUrl
- T-*: (TL next)
- GAP-MOB-PA-SESS-01 / CHK-01 / GIS-01 / MEDIA-01 → SA/Dev · DUAL-01 closed

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-real-data.md
- po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/po/requirement.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/STATUS.md
