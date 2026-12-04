# Handoff compact — sa

schemaVersion: 1
feature: cuc-tai-san
packKind: hub
role: sa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:42:48.000Z
contentHash: sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5
taskId: task_4ff8cb7c

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- solution_confirm: approve (autoApprove=ON · task_4ff8cb7c)
- mfe / be: native · URL-MAP `/cuc/tai-san` api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A
- entity/migration: none / none
- TZ/XCO/SHARE: tz_na / xco_na / share_na
- Offline: no queue · hub vẫn mở · GPS/camera/push n/a
- Store: N/A signup · cấm localhost/LAN · family 1 cấm iPad claim
- CTA P1: assetSearch → cuc-tai-san-tra-cuu (done)
- 6 tiles: placeholder · tap no-op · cấm invent tile routes
- twin: hoat-dong-tai-san pending_confirm
- open questions: none
- cấm invent api/v1/cuc/tai-san/* · gộp list/detail

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| navBack | Quay lại | BackButton | → cuc-dbvn / twin |
| tileRoad..Other | 6 loại TS | HubTile | placeholder · no nav |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA | → tra-cuu |
| focus | ?focus= | Scroll | chrome only |

## Screens / zones (ids only)
- DES-MOB-CUC-TAI-SAN `#sc-cuc-tai-san` · `LAY-ASSET` · `PH-HUB` · `data-testid=cuc-tai-san`
- DES-MOB-CUC-TAI-SAN-HUB · DES-MOB-CUC-TAI-SAN-CTA
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/ios/index.html#sc-cuc-tai-san
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/android/index.html#sc-cuc-tai-san
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none
- BFF: none · T-BE-API/MIG: n/a · Step 4b N/A
- Gates: TZ=tz_na · XCO=xco_na · SHARE=share_na
- next: /agent-team-lead-mobile · devSlash: /agent-dev-ios + /agent-dev-android
- sibling: cuc-tai-san-tra-cuu=done · hoat-dong-tai-san=pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/STATUS.md
