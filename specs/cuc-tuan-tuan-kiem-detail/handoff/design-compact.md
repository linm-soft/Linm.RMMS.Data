# Handoff compact — design

schemaVersion: 1
feature: cuc-tuan-tuan-kiem-detail
packKind: sheet
role: design
status: done
skillVersion: 2026.08.25.01
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:55:00.000Z
taskId: task_8b7188a3
contentHash: sha256:cttkd-detail-design-20261119-025500
priorContentHash: sha256:cttkd-detail-analy-20261119-024147
autoApprove: ON
e2eQa: ON
design_confirm: approve

## Decisions
- changeScope: new_page (sheet RO · hide-null · **cấm** typed CRUD)
- formPattern: N/A (detail RO · no submit)
- real_view_parity: v1 · peerStdUrl= — · **cấm** mfeStdUrl
- mfe / be: dual native · BFF GET `patrol/findings/{id}` · map:none · Step 4b N/A · **cấm** ERP.* / pinMap / recheck
- design_confirm: approve (autoApprove=ON)
- hashSkip: yes · **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- twin: hoat-dong-tuan-tuan-kiem-detail share page · pending_confirm · **cấm** auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết phát hiện / Tuần kiểm | Text / BackButton | LinmTopBar · `#i-chevron-left` |
| code/findingKind/status/hangMuc | Mã/Loại/Trạng thái/Hạng mục | DetailField RO | hide-null |
| km/side/scope/source/sessionRoute | KM/Phía/Phạm vi/Nguồn/Tuyến | DetailField RO | km derived |
| dueAt/description | Hạn xử lý/Mô tả | DateText/Text RO | ICT · hide-null |
| empty/error/retry/loading | … | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-tuan-tuan-kiem-detail` · `DES-MOB-PATROL-INSPECT-DETAIL` · `PH-10` · `data-testid=cuc-tuan-tuan-kiem-detail`
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none · map: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem-detail`
- peerStdUrl= — · formPattern=N/A · real_view_parity=v1
- demo-parity Must closed · board `ios/` · `android/`

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- GET `patrol/findings/{id}` only · OUT write/list/export/pinMap/recheck
- T-*: (TL next) · next=/agent-sa-mobile · devSlash=/agent-dev-ios+/agent-dev-android
- roleOnly stop · GAP-PKT-ROLE-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/review/demo-parity.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/STATUS.md
