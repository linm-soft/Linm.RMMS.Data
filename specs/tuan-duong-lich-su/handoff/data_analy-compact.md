# Handoff compact — data_analy

schemaVersion: 1
feature: tuan-duong-lich-su
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:36:12.000Z
taskId: task_48f831aa

## Decisions
- changeScope: new_page (native BY-URL · web HistoryPage SSOT · **cấm** typed CRUD new_page)
- formPattern: N/A (list journal · no submit · RO check-ins)
- mfe / be: native only · BFF `mobile-bff/api/v1` · `GET patrol/check-ins?patrolType=Tuần đường` · filterScope `patrol-journal` · print official road · BE Linm.RMMS.WebService Patrol · **cấm ERP.***
- URL-MAP GAP: row still says sessions — live = check-ins (GAP-MOB-TDLS-MAP-01)
- open questions: none · peer patrol-history cite only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký tuần đường | LargeTitle | history.title.road |
| navPrint | In | IconButton | officialPrint road · disable empty |
| navFilter | Lọc | IconButton | sheet · scope patrol-journal |
| search | Tìm… | SearchField | debounce 300 · max 80 |
| filterStatus/From/To | Bộ lọc | Sheet | status enum · ≤62d |
| filterChip | Chip | Chip | when filterOn |
| journalDays/cas/points | Nhật ký | Section+Row+Rail | groupJournal |
| caHead | Ca + badge | ListRow+Badge | → tuan-duong-detail |
| empty/error | — | Empty/Toast | live · cấm fake |
| export Excel | — | — | **none** · print ≠ Excel |

## Screens / zones (ids only)
- sc-patrol-history · history-search · history-filter-* · history-list-empty · history-filter-empty · row-history-* · sheet-history-filter
- reviewUrl= (Design sau)
- peerStdUrl= — (cấm mfeStdUrl)

## API / tasks (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · search/status/from/to · sort=asc · page/pageSize)
- real-data §A/B: PASS · map: none · progress: none · export Excel: none · print: official local
- siblings pending_confirm: tuan-duong-detail
- siblings cite: tuan-duong · peer patrol-history · patrol-history-detail

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tuan-duong-lich-su.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/STATUS.md
