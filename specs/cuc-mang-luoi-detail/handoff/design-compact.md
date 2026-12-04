# Handoff compact — design

schemaVersion: 1
feature: cuc-mang-luoi-detail
packKind: sheet
role: design
status: done
skillVersion: 2026.08.25.01
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T00:30:00.000Z
taskId: task_e3e789c1

## Decisions
- changeScope: new_page (native) · web NetDetailPage live RO
- formPattern: N/A (sheet detail RO · no submit)
- real_view_parity: v1 · peerStdUrl= — · **cấm** mfeStdUrl
- mfe / be: dual native · BFF `GET integration/road-routes/{id}` · Step 4b N/A · **cấm** ERP.* / write
- design_confirm: approve (autoApprove=ON)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title / navBack | Chi tiết tuyến / Mạng lưới | Text / BackButton | LinmTopBar · `#i-chevron-left` |
| code/name/routeKind/roadClass | Mã/Tên/Loại/Cấp | Text (RO) | LinmDetailField · 13/≥16 · empty→— |
| parent / notes | Tuyến cha / Ghi chú | Text (RO) | conditional show |
| emptyMiss / btnRetry / toast / loading | miss / Thử lại / err / Đang tải… | EmptyChrome / Button / Toast / Progress | 404/null/catch |

## Screens / zones (ids only)
- `#sc-cuc-mang-luoi-detail` · `DES-MOB-CUC-NET-DETAIL` · `PH-10` · `data-testid=cuc-mang-luoi-detail`
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/ios/index.html#sc-cuc-mang-luoi-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/android/index.html#sc-cuc-mang-luoi-detail`
- peerStdUrl= — · formPattern=N/A · real_view_parity=v1
- demo-parity Must closed · board `ios/` · `android/`

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- GET `integration/road-routes/{id}` only · OUT write/list/export
- T-*: (TL next) · next=/agent-sa-mobile · devSlash=/agent-dev-ios+/agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/review/demo-parity.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-mang-luoi-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-mang-luoi-detail-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/STATUS.md
