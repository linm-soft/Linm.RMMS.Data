# Handoff compact — po

schemaVersion: 1
feature: tuan-duong-lich-su
packKind: list
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:40:17.000Z
taskId: task_998be2c5
autoApprove: ON
priorHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06

## Decisions
- changeScope: new_page (native BY-URL · HistoryPage SSOT · cấm typed CRUD)
- thisAction: list nhật ký check-ins road only · filterScope patrol-journal · print official road · row→tuan-duong-detail
- API: GET patrol/check-ins + patrolType=Tuần đường · cấm primary sessions · cấm invent ctrl · cấm ERP.* · cấm Excel
- DoD: live journal day→ca→points · ≤62d · empty/toast live · cấm mock · dual kit reuse
- open: none · GAP-MOB-TDLS-MAP-01 docs later · không block
- siblings: tuan-duong-detail=pending_confirm · peer patrol-history cite only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký tuần đường | LargeTitle | history.title.road |
| navPrint | In | IconButton | official road · disable empty |
| navFilter | Lọc | IconButton | sheet patrol-journal |
| search | Tìm… | SearchField | debounce 300 · max 80 |
| filter* | Bộ lọc | Sheet | status enum · ≤62d · Today/Apply |
| filterChip | Chip | Chip | when filterOn |
| journal | Nhật ký | Section+Row+Rail | groupJournal |
| caHead | Ca + badge | ListRow+Badge | → detail |
| empty/error | — | Empty/Toast | live · cấm fake |
| export Excel | — | — | none |

## Screens / zones (ids only)
- sc-patrol-history · history-search · history-filter-* · history-list-empty · history-filter-empty · row-history-* · sheet-history-filter
- reviewUrl= (Design next)
- peerStdUrl= — (cấm mfeStdUrl)

## API / tasks (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · search/status/from/to · sort=asc)
- print: official local road · map: none · progress: none · Excel: none
- siblings pending_confirm: tuan-duong-detail
- siblings cite: tuan-duong · peer patrol-history*

## Device AC (ids)
- AC-NAV · AC-API · AC-FLT · AC-JRN · AC-ROW · AC-PRT · AC-ERR · AC-KIT · AC-OFF

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-lich-su-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/STATUS.md
