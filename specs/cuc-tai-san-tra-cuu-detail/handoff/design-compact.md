# Handoff compact — design

schemaVersion: 1
feature: cuc-tai-san-tra-cuu-detail
packKind: sheet
role: design
status: done
skillVersion: 2026.08.25.01
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T05:45:00.000Z
taskId: task_5bcc5388
contentHash: sha256:9bbb10c0+cts-detail-design-20261119
priorContentHash: sha256:9bbb10c0+529c0371+road-assets-id-detail
autoApprove: ON
e2eQa: ON
design_confirm: approve

## Decisions
- changeScope: new_page (sheet RO · hide-null · **cấm** typed CRUD)
- formPattern: N/A (detail RO · no submit)
- real_view_parity: v1 · peerStdUrl= — · **cấm** mfeStdUrl
- mfe / be: dual native · BFF GET `asset/road-assets/{id}` · pinMap → `/gis?focus={id}` · Step 4b N/A · **cấm** ERP.* / embed map
- design_confirm: approve (autoApprove=ON)
- hashSkip: yes · **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- twin: hoat-dong-tai-san-tra-cuu-detail · ban-do/gis pin pending_confirm · **cấm** auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết tài sản / Tra cứu tài sản | Text / BackButton | LinmTopBar · `#i-chevron-left` |
| code/name/type/route | Mã/Tên/Loại/Tuyến | DetailField RO | hide-null · name hide nếu = code |
| km/status/gps/updated | KM/Trạng thái/Định vị/Cập nhật | DetailField RO | derived + LOOKUP · gps chỉ lat+lng |
| pinMap | Xem trên bản đồ | PrimaryButton | disabled !coords · gis nav |
| empty/error/retry/loading | … | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-tai-san-tra-cuu-detail` · `DES-MOB-ASSET-SEARCH-DETAIL` · `PH-10` · `data-testid=cuc-tai-san-tra-cuu-detail`
- zones: NAV · FIELDS · PIN · EMPTY · LOADING · tabs: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu-detail`
- peerStdUrl= — · formPattern=N/A · real_view_parity=v1
- demo-parity Must closed · board `ios/` · `android/`

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- GET `asset/road-assets/{id}` only · OUT write/list/export/embed map
- T-*: (TL next) · next=/agent-sa-mobile · devSlash=/agent-dev-ios+/agent-dev-android
- roleOnly stop · GAP-PKT-ROLE-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/review/demo-parity.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tai-san-tra-cuu-detail-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/STATUS.md
