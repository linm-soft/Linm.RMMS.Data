# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-tuan-tuan-kiem
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T09:20:00.000Z
taskId: task_f289f175
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## DoR
- task MD: PASS · task/cuc-tuan-tuan-kiem.md
- T-IOS-CTTK / T-AND-CTTK: PASS (assigned)
- T-BE / T-BFF / T-KIT / Step 4b: n/a
- route_confirm: route_a · không URL HTTP mới
- session gate: HARD
- UNCLEAR: none

## Decisions
- DoD: dual list `#sc-cuc-tuan-tuan-kiem` · DES-MOB-CTTK · PH-00..05 · GET sessions(`patrolType=Tuần kiểm`) + findings(`sessionId`) + reviewed-journal-lines · client haystack · pager pageSize=20 · empty/error+retry · needSession
- twin: `hoat-dong-tuan-tuan-kiem` = shared_action reuse · **cấm** fork
- detail: finding tap nav-only → `cuc-tuan-tuan-kiem-detail` · journal static · **không** embed / start trong pack
- BFF: `mobile-bff/api/v1` proxy · **cấm invent** feature path · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** findings-without-session
- repos: iOS/Android reuse · kit_skip=yes · scaffold không
- Serial Dev: `/agent-dev-ios` (T-IOS-CTTK) → `/agent-dev-android` (T-AND-CTTK)
- TL: **cấm** implement / e2e / build / Step 4b
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| navBack/title | BackButton/NavTitle | PH-00 |
| sessionPicker | Select | PH-01 · GET sessions · gate |
| searchInput/Btn | SearchField/TextButton | PH-02 · haystack · page=1 |
| listHost + rows | List/Text/Chip | code·hangMuc·kind·status·km·due · §B |
| journalHost + rows | List/Text/Chip | kind·narrative·review·at·km · static |
| need/empty/error/retry | EmptyState/SecondaryButton | PH-04 · no mock |
| pager* | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-CTTK `#sc-cuc-tuan-tuan-kiem` · PH-00..05
- reviewUrlIos/Android = design compact · peerStdUrl=—
- tabs: none · twin shared · detail sibling nav-only

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/sessions` + `patrol/findings?sessionId=` + `…/reviewed-journal-lines`
- OUT: invent path · CRUD · export · findings-without-session · embed GET `{id}` · ERP · mfeStdUrl
- T-IOS-CTTK → `/agent-dev-ios` · pending
- T-AND-CTTK → `/agent-dev-android` · pending
- T-BE/T-BFF/T-KIT: n/a · T-QA-CTTK queued `/agent-qa-mobile`

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/task/cuc-tuan-tuan-kiem.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/STATUS.md

## Handoff → Dev
- Next: /agent-dev-ios · T-IOS-CTTK · implement/ios.md
- Then: /agent-dev-android · T-AND-CTTK · implement/android.md
- Must: dual · session gate · GET §B · twin reuse · pager 20 · empty+retry · journal static · nav detail sibling only
- Must not: invent API · ERP · mfeStdUrl · findings-without-session · embed detail · CRUD/export · mock · Step 4b · e2e ở TL
