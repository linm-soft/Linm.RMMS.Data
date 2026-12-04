# Handoff compact — design

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach-detail
packKind: sheet
role: design
status: done
skillVersion: 2026.08.25.01
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:40:00.000Z
taskId: task_2b1589a3
contentHash: sha256:cntdd-detail-design-20261119-044000
priorContentHash: sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea
autoApprove: ON
e2eQa: ON
design_confirm: approve

## Decisions
- changeScope: new_page (sheet RO · hide-null · **cấm** typed CRUD)
- formPattern: N/A (detail RO · no submit)
- real_view_parity: v1 · peerStdUrl= — · **cấm** mfeStdUrl
- mfe / be: dual native · BFF GET `patrol/nghiem-thu/{id}` · map:none · Step 4b N/A · **cấm** ERP.* / scores / media
- design_confirm: approve (autoApprove=ON)
- hashSkip: yes · **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- twin: hoat-dong-nghiem-thu-danh-sach-detail share page · pending_confirm · **cấm** auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết nghiệm thu / Nghiệm thu | Text / BackButton | LinmTopBar · `#i-chevron-left` |
| code/template/route/km | Mã/Mẫu/Tuyến/KM | DetailField RO | hide-null · km derived |
| status/result/resultNote | Trạng thái/Kết quả/Ghi chú KQ | DetailField RO | hide-null |
| inspectedAt/workStarted/workEnded | Ngày/Bắt đầu/Kết thúc | DateText RO | ICT |
| assignee/zone/fieldInfo/note | Người/Khu/Hiện trường/Ghi chú | DetailField RO | coalesce |
| empty/error/retry/loading | … | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-nghiem-thu-danh-sach-detail` · `DES-MOB-ACCEPT-DETAIL` · `PH-10` · `data-testid=cuc-nghiem-thu-danh-sach-detail`
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none · map: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach-detail`
- peerStdUrl= — · formPattern=N/A · real_view_parity=v1
- demo-parity Must closed · board `ios/` · `android/`

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- GET `patrol/nghiem-thu/{id}` only · OUT write/list/export/scores/media
- T-*: (TL next) · next=/agent-sa-mobile · devSlash=/agent-dev-ios+/agent-dev-android
- roleOnly stop · GAP-PKT-ROLE-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/review/demo-parity.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-danh-sach-detail-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/STATUS.md
