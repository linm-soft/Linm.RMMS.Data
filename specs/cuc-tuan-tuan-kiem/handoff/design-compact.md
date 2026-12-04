# Handoff compact — design

schemaVersion: 1
feature: cuc-tuan-tuan-kiem
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:25:00.000Z
taskId: task_8e3dd5cf
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (native list RO) · web PatrolInspectListPage live
- formPattern: N/A (session picker + search + findings + journal + pager · no write)
- grid_standard: mobile_list_readonly · Kind B N/A · cấm LinErpListFilterBar / export / FAB
- real_view_parity: v1 · peerStdUrl=—
- hashSkip: yes · contentHash control-hint-20261119 · GAP-DES-DEMO-RESCAN-01
- mfe / be: GET patrol/sessions?patrolType=Tuần kiểm · findings?sessionId= · reviewed-journal-lines · Mobile.Bff · cấm invent · cấm ERP.* · cấm mfeStdUrl · cấm findings-without-session
- twin: hoat-dong-tuan-tuan-kiem = shared_action reuse · cấm fork
- detail: finding tap nav-only → cuc-tuan-tuan-kiem-detail · journal static · không embed
- session gate HARD · open questions: none
- Step 4b: Skip

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack/title | hub / Tuần kiểm | BackButton/NavTitle | PH-00 |
| sessionPicker | Phiên tuần kiểm | Select | PH-01 · GET sessions |
| searchInput/Btn | Tìm mã… / Tìm | SearchField/TextButton | PH-02 · gated · page=1 |
| listHost + rows | code·hangMuc·kind·status·km·due | List/Text/Chip | PH-02 · findings §B |
| journalHost + rows | kind·narrative·review·at·km | List/Text/Chip | PH-03 · static |
| need/empty/error/retry | copies | EmptyState/SecondaryButton | PH-04 |
| pager* | Trang {page}/{total} | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-CTTK `#sc-cuc-tuan-tuan-kiem` · data-testid=cuc-tuan-tuan-kiem · PH-00..05
- DES-MOB-CTTK-SESSION · SEARCH · ROW · JOURNAL · NEED · EMPTY · ERROR · PAGER
- tabs: none · entry: cuc-tuan tile · twin shared
- board: ios/index.html · android/index.html
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem
- peerStdUrl=— · states: ?needSession=1 · ?empty=1 · ?fail=1 · ?loading=1

## API / tasks (ids only)
- FormMode↔API: RO GET sessions + findings(sessionId) + reviewed-journal-lines · pageSize findings 20
- BFF: mobile-bff/api/v1 · resource patrol/* · cấm invent cuc-tuan-tuan-kiem
- real-data §A/B: PASS · write=OUT list · session gate HARD
- next: /agent-sa-mobile · Dev /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/html-to-native-map.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-real-data.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/STATUS.md
