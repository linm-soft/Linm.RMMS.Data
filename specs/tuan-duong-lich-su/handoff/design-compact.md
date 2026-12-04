# Handoff compact — design

schemaVersion: 1
feature: tuan-duong-lich-su
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:50:00.000Z
taskId: task_7df12a9f
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
analyHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
hashSkip: yes

## Decisions
- changeScope: new_page (list · HistoryPage SSOT · **cấm** typed CRUD)
- formPattern: N/A (journal list · filter sheet ≠ dirty form)
- kit_missing_confirm: N/A · reuse list kit dual
- mfe / be: native_dual · BFF GET patrol/check-ins + patrolType=Tuần đường · filterScope patrol-journal · print official road · **cấm** ERP.* · mfeStdUrl · Excel · sessions-as-primary
- peer: cite patrol-history* · **cấm** overwrite
- design_confirm: approve (autoApprove=ON)
- hash skip: **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- open questions: none · GAP-MOB-TDLS-MAP-01 docs later

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký tuần đường | LargeTitle | history.title.road |
| navPrint | In | IconButton | official road · disable empty |
| navFilter | Lọc | IconButton | sheet patrol-journal |
| search | Tìm… | SearchField | debounce 300 · max 80 |
| filter* | Bộ lọc | Sheet | status · ≤62d · Today/Apply |
| filterChip | Chip | Chip | when filterOn |
| journal | Nhật ký | Section+Row+Rail | day→ca→points |
| caHead | Ca + badge | ListRow+Badge | → tuan-duong-detail |
| empty/error | — | Empty/Toast | live · cấm fake |
| export Excel | — | — | none |

## Screens / zones (ids only)
- DES-MOB-TDLS-LIST `#sc-patrol-history` · history-search · history-filter-chip · row-history-* · sheet-history-filter · history-list-empty · history-filter-empty
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/ios/index.html#sc-patrol-history
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/android/index.html#sc-patrol-history
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo=N/A · route `/tuan-duong/lich-su`

## API / tasks (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · search/status/from/to · sort=asc)
- print: official local road · map: none · Excel: none
- Gaps: GAP-MOB-TDLS-* design PASS · MAP-01 docs later · Step 4b N/A
- siblings pending_confirm: tuan-duong-detail
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- e2e = QA only

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/STATUS.md
