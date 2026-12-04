# Handoff compact — sa

schemaVersion: 1
feature: hoat-dong-tuan
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T17:10:00.000Z
contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
priorHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
taskId: task_803bafd8

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- solution_confirm: approve (autoApprove=ON · task_803bafd8)
- mfe / be: native · URL-MAP `/hoat-dong/tuan` api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A
- entity/migration: none / none
- TZ/XCO/SHARE: tz_na / xco_na / share_na
- Offline: no queue · hub vẫn mở sau auth · GPS/camera/push n/a
- Store: N/A signup · cấm localhost/LAN · family 1 cấm iPad claim
- open questions: none
- twinCite: cuc-tuan (done · share PatrolActivityPage · không overwrite)
- sibling pending_confirm: hoat-dong-tuan-tuan-duong · hoat-dong-tuan-tuan-kiem (cấm auto start)
- cấm invent api/v1/hoat-dong/tuan/* · tile 3+ · typed CRUD · bind GET patrol/* · gộp list/detail

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | LOOKUP patrolTitle ≥16 |
| navBack | Quay lại | BackButton | → hoat-dong |
| tileRoad | Tuần đường | HubTile | → hoat-dong-tuan-tuan-duong · pic a |
| tileRoadSub | Ghi nhận… | Text | LOOKUP patrolRoadSub |
| tileInspect | Tuần kiểm | HubTile | → hoat-dong-tuan-tuan-kiem · pic b |
| tileInspectSub | Kiểm tra… | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- DES-MOB-HDTU `#sc-hoat-dong-tuan` · `LAY-PAT` · `PH-HUB`
- DES-MOB-HDTU-HUB · TILE-ROAD · TILE-INSPECT
- tabs: none · filter/toolbar/export: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html#sc-hoat-dong-tuan
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html#sc-hoat-dong-tuan
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none
- BFF: none · T-BE-API/MIG: n/a · Step 4b N/A
- Gates: TZ=tz_na · XCO=xco_na · SHARE=share_na
- sibling cite: GET /patrol/sessions · GET /patrol/findings (không bind hub)
- next: /agent-team-lead-mobile · devSlash: /agent-dev-ios + /agent-dev-android
- twin: cuc-tuan done · sibling pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tuan-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/STATUS.md
