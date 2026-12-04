# Handoff compact — team_lead

schemaVersion: 1
feature: tuan-duong-lich-su
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:00:00.000Z
taskId: task_1c631a26
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
priorDesignHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
priorSaHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
analyHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06

## Decisions
- changeScope: new_page (list · HistoryPage SSOT · **cấm** typed CRUD / Excel / ERP.*)
- formPattern: N/A (journal list · filter sheet ≠ dirty form · **không** POST)
- route_confirm: route_a (`/tuan-duong/lich-su` → `#sc-patrol-history`)
- thisAction: List only · GET check-ins + patrolType=Tuần đường · filterScope patrol-journal · print official road local · row→tuan-duong-detail
- mfe / be: native_dual · **cấm** mfeStdUrl · invent ctrl · sessions-as-primary · App→Bff only · Step 4b SKIP · T-BE n/a
- empty: live-only · **cấm** fake/demo rows
- offline: last-good + Toast · **cấm** invent queue API
- kit: reuse list dual · kit_missing_confirm N/A · **không** T-KIT-*
- peer: cite patrol-history · **cấm** overwrite
- siblings: tuan-duong-detail (pending_confirm · stub OK · cấm start)
- open: none · GAP-MOB-TDLS-MAP-01 docs later · không block

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký tuần đường | LargeTitle | history.title.road |
| navPrint | In | IconButton | official road local · disable empty |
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
- demo=N/A · route `/tuan-duong/lich-su`

## API / tasks (ids only)
- API-01 GET patrol/check-ins (+ patrolType=Tuần đường · search/status/from/to · sort=asc · page/pageSize)
- print: official local road · Excel: none · sessions primary: **cấm**
- T-TDLS-IOS-01..04 pending · T-TDLS-AND-01..04 pending · T-BE n/a · T-TDLS-QA-01 queued
- OUT: invent ctrl · ERP · mfeStdUrl · Excel · sessions primary · Step 4b
- Gaps: GAP-MOB-TDLS-* → Dev · MAP-01 docs later
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile · GAP-PKT-ROLE-01 stop

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/task/tuan-duong-lich-su.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/design.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| Dev | Dual native list journal · GET check-ins + type lock · filter/print · **cấm** e2e |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · invent API · sessions primary · Excel · Step 4b/migration/e2e ở TL · implement code · start role khác

<!-- compact schemaVersion=1 role=team_lead feature=tuan-duong-lich-su taskId=task_1c631a26 -->
