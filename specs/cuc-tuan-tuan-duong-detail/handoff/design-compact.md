# Handoff compact — design

schemaVersion: 1
feature: cuc-tuan-tuan-duong-detail
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:10:00.000Z
taskId: task_417dbc02
contentHash: sha256:a3daad73+cttd-detail-design-20261119
priorContentHash: sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149
autoApprove: ON
e2eQa: ON
design_confirm: approve

## Decisions
- changeScope: new_page (sheet RO · hide-null · **cấm** typed CRUD)
- formPattern: N/A (detail RO · no submit)
- real_view_parity: v1 · peerStdUrl= — · **cấm** mfeStdUrl
- mfe / be: dual native · BFF GET `patrol/sessions/{id}` · map:none · Step 4b N/A · **cấm** ERP.* / check-in write
- design_confirm: approve (autoApprove=ON)
- hashSkip: yes · **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- twin: hoat-dong-tuan-tuan-duong-detail pending_confirm · **cấm** auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle / navBack | Chi tiết tuần đường / Tuần đường | Text / BackButton | LinmTopBar · `#i-chevron-left` |
| code/type/route/km/status | Mã/Loại/Tuyến/KM/TT | DetailField RO | hide-null · label 13 · value ≥16 |
| plannedDate/startedAt | Ngày tuần / Bắt đầu | DateText RO | ICT · hide-null |
| user/zone | Người tuần / Khu | DetailField RO | fallback derived |
| checkIns/coverage/note | Điểm / Phủ sóng / Ghi chú | DetailField RO | count · `{n}%` · hide-null · no nested |
| empty/error/retry/loading | miss / loadError / Thử lại / Đang tải… | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- `#sc-cuc-tuan-tuan-duong-detail` · `DES-MOB-CTTDD` · `PH-10` · `data-testid=cuc-tuan-tuan-duong-detail`
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong-detail`
- peerStdUrl= — · formPattern=N/A · real_view_parity=v1
- board `ios/` · `android/`

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- GET `patrol/sessions/{id}` only · OUT write/list/export/check-in/map
- T-*: (TL next) · next=/agent-sa-mobile · devSlash=/agent-dev-ios+/agent-dev-android
- roleOnly stop · GAP-PKT-ROLE-01

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/html-to-native-map.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/STATUS.md
