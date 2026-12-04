# Handoff compact — dev

schemaVersion: 1
feature: tuan-duong-lich-su
packKind: list
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T11:01:00.000Z
taskId: task_4fe8e2de
autoApprove: ON
e2eQa: ON (queued · **cấm** Dev e2e)
contentHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
priorTlHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
priorSaHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06

## Decisions
- changeScope: new_page (list · HistoryPage SSOT · cite peer patrol-history · **cấm** overwrite peer pack)
- formPattern: N/A (journal list · filter sheet ≠ dirty form · **không** POST)
- mfe / be: native_dual · **cấm** mfeStdUrl · GET patrol/check-ins + patrolType=Tuần đường · App→Bff proxy · Step 4b SKIP · T-BE n/a
- ship: dual cite peer Presentation `PatrolHistory*` · zones DES-MOB-TDLS-LIST · debounce 300 · last-good Toast · print local
- detail: ca → patrol-history-detail stub (= tuan-duong-detail pending_confirm)
- empty: live-only · **cấm** fake · offline last-good
- VERIFY: iOS xcodegen+xcodebuild iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- debt: GAP-MOB-TDLS-MAP-01 docs later · sibling detail pack not started
- next: /agent-qa-mobile · **cấm** start:std

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký tuần đường | LargeTitle | patrol.history.title |
| navPrint | In | IconButton | local share · disable empty |
| navFilter | Lọc | IconButton | sheet-history-filter |
| search | Tìm… | SearchField | debounce 300 · max 80 |
| filter* | Bộ lọc | Sheet | status · ≤62d · Today/Apply |
| filterChip | Chip | Chip | history-filter-chip |
| journal | Nhật ký | Section+Row+Rail | day→ca→points |
| caHead | Ca + badge | ListRow+Badge | → detail stub |
| empty/error | — | Empty/Toast | live · last-good |
| export Excel | — | — | none |

## Screens / zones (ids only)
- DES-MOB-TDLS-LIST `#sc-patrol-history` · history-search · history-filter-chip · row-history-* · sheet-history-filter · history-list-empty · history-filter-empty
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/ios/index.html#sc-patrol-history
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/android/index.html#sc-patrol-history
- mfeStdUrl=cấm · peerStdUrl=— · route `/tuan-duong/lich-su`

## API / tasks (ids only)
- API-01 GET patrol/check-ins (+ patrolType=Tuần đường · search/status/from/to · page/pageSize)
- print: official local road · Excel: none · sessions primary: **cấm**
- T-TDLS-IOS-01..04 done · T-TDLS-AND-01..04 done · T-BE n/a · T-TDLS-QA-01 queued
- APIs used: mobile-bff/api/v1/patrol/check-ins
- debt: MAP-01 docs · detail sibling pending_confirm
- next: /agent-qa-mobile · GAP-PKT-ROLE-01 stop

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/task/tuan-duong-lich-su.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| QA | e2e-qa-mobile · Maestro · store PNG · scenarios |
| Review | after QA |

## Cấm
- ERP.* · invent API · sessions primary · Excel · mfeStdUrl · e2e ở Dev · start role khác

<!-- compact schemaVersion=1 role=dev feature=tuan-duong-lich-su taskId=task_4fe8e2de -->
