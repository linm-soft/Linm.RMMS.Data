# Handoff compact — design

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin-detail
packKind: sheet
role: design
status: done
skillVersion: 2026.08.25.01
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T20:30:00.000Z
taskId: task_c49cb81c
contentHash: sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034

## Decisions
- changeScope: new_page (native) · web PlanInfoDetailPage live RO
- formPattern: N/A (sheet detail RO · no submit)
- real_view_parity: v1 · peerStdUrl= — · **cấm** mfeStdUrl
- mfe / be: dual native · BFF `GET maintenance/work-orders/{id}` · Step 4b N/A · **cấm** ERP.* / write / PATCH progress
- design_confirm: approve (autoApprove=ON)
- hashSkip: yes · **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- twin: hoat-dong-ke-hoach-thong-tin-detail pending_confirm · **cấm** auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title / navBack | Chi tiết kế hoạch / Thông tin chung | Text / BackButton | LinmTopBar · `#i-chevron-left` |
| code/title/route/workType/status | Mã/Tiêu đề/Tuyến/Loại/Trạng thái | Text (RO) | LinmDetailField · 13/≥16 · empty→— |
| dueAt/progress/team/assignee/note | Hạn/Tiến độ/Đơn vị/Người nhận/Ghi chú | DateText/Text (RO) | progress `{n}%` display-only · note\|\|description |
| emptyMiss / btnRetry / toast / loading | miss / Thử lại / err / Đang tải… | EmptyChrome / Button / Toast / Progress | 404/null/catch |

## Screens / zones (ids only)
- `#sc-cuc-ke-hoach-thong-tin-detail` · `DES-MOB-PLAN-INFO-DETAIL` · `PH-10` · `data-testid=cuc-ke-hoach-thong-tin-detail`
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin-detail`
- peerStdUrl= — · formPattern=N/A · real_view_parity=v1
- demo-parity Must closed · board `ios/` · `android/`

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- GET `maintenance/work-orders/{id}` only · OUT write/list/export/PATCH progress
- T-*: (TL next) · next=/agent-sa-mobile · devSlash=/agent-dev-ios+/agent-dev-android
- roleOnly stop · GAP-PKT-ROLE-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/review/demo-parity.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/STATUS.md
