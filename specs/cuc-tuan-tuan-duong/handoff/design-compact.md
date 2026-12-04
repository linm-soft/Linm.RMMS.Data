# Handoff compact — design

schemaVersion: 1
feature: cuc-tuan-tuan-duong
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T00:00:00.000Z
taskId: task_e5d7a856
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (native list RO) · web PatrolRoadListPage live
- formPattern: N/A (search + pager · no write)
- grid_standard: mobile_list_readonly · Kind B N/A · cấm LinErpListFilterBar / export / FAB
- real_view_parity: v1 · peerStdUrl=—
- hashSkip: yes · contentHash control-hint-20261118 · GAP-DES-DEMO-RESCAN-01
- mfe / be: GET patrol/sessions?patrolType=Tuần đường · Mobile.Bff · cấm invent · cấm ERP.* · cấm mfeStdUrl
- twin: hoat-dong-tuan-tuan-duong = shared_action reuse · cấm fork
- detail: row tap nav-only → cuc-tuan-tuan-duong-detail · không embed
- open questions: none
- Step 4b: Skip

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack/title | hub / Tuần đường | BackButton/NavTitle | PH-01 |
| searchInput/Btn | Tìm mã… / Tìm | SearchField/TextButton | PH-02 · page=1 |
| listHost + rows | code·route·status·date·user·km | List/Text/Chip | PH-03 · §B |
| empty/error/retry | empty/error copy | EmptyState/SecondaryButton | PH-04 |
| pager* | Trang {page}/{total} | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-CTTD `#sc-cuc-tuan-tuan-duong` · data-testid=cuc-tuan-tuan-duong · PH-01..05
- DES-MOB-CTTD-SEARCH · ROW · EMPTY · ERROR · PAGER
- tabs: none · entry: cuc-tuan tile · twin shared
- board: ios/index.html · android/index.html
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong
- peerStdUrl=— · states: ?empty=1 · ?fail=1 · ?loading=1

## API / tasks (ids only)
- FormMode↔API: read-only GET patrol/sessions (patrolType=Tuần đường · search · page · pageSize 20)
- BFF: mobile-bff/api/v1 · resource patrol/sessions
- real-data §A/B: PASS · write=OUT list
- next: /agent-sa-mobile · Dev /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/html-to-native-map.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-real-data.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/STATUS.md
