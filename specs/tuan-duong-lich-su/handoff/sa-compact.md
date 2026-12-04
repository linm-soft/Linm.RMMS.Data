# Handoff compact — sa

schemaVersion: 1
feature: tuan-duong-lich-su
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:48:41.000Z
taskId: task_fd2574b6
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
analyHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06

## Decisions
- changeScope: new_page (list · HistoryPage SSOT · **cấm** typed CRUD)
- formPattern: N/A (journal list · filter sheet ≠ dirty form)
- mfe / be: native_dual · BFF proxy catch-all · **GET patrol/check-ins** + **patrolType=Tuần đường** · filterScope patrol-journal · print official road **local** · **cấm** ERP.* · mfeStdUrl · Excel · sessions-as-primary · invent controller
- offline: last-good cache + Toast · **cấm** fake/demo rows · GPS N/A on list
- Step 4b: N/A · no new endpoint · **cấm** migration/e2e ở SA
- solution_confirm: approve (autoApprove=ON)
- peer: cite patrol-history* · **cấm** overwrite · ≠ sessions primary
- open: none · GAP-MOB-TDLS-MAP-01 docs later · không block

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký tuần đường | LargeTitle | history.title.road |
| navPrint | In | IconButton | official road local · disable empty |
| navFilter | Lọc | IconButton | sheet patrol-journal |
| search | Tìm… | SearchField | debounce 300 · max 80 · server q |
| filter* | Bộ lọc | Sheet | status · ≤62d · Today/Apply |
| filterChip | Chip | Chip | when filterOn |
| journal | Nhật ký | Section+Row+Rail | day→ca→points groupJournal |
| caHead | Ca + badge | ListRow+Badge | → tuan-duong-detail |
| empty/error | — | Empty/Toast | live · cấm fake |
| export Excel | — | — | none |

## Screens / zones (ids only)
- DES-MOB-TDLS-LIST `#sc-patrol-history` · history-search · history-filter-chip · row-history-* · sheet-history-filter · history-list-empty · history-filter-empty
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/ios/index.html#sc-patrol-history
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/android/index.html#sc-patrol-history
- peerStdUrl=— · mfeStdUrl=cấm

## API / tasks (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · search/status/from/to · sort=asc · page/pageSize)
- DTO: PatrolCheckInSearchResult / Item · **cấm** invent fields
- print: official local road · map: none · Excel: none · sessions primary: **cấm**
- Gaps: GAP-MOB-TDLS-MAP-01 docs later · Step 4b N/A
- siblings pending_confirm: tuan-duong-detail
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android
- e2e = QA only

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/STATUS.md
