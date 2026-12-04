# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-tuan-tuan-duong
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:45:00.000Z
taskId: task_567921af
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## DoR
- task MD: PASS · task/cuc-tuan-tuan-duong.md
- T-IOS-CTTD / T-AND-CTTD: PASS (assigned)
- T-BE / T-BFF / T-KIT / Step 4b: n/a
- route_confirm: route_a · không URL HTTP mới
- UNCLEAR: none

## Decisions
- DoD: dual list `#sc-cuc-tuan-tuan-duong` · DES-MOB-CTTD · PH-01..05 · GET `patrol/sessions?patrolType=Tuần đường` · search · pager pageSize=20 · empty/error+retry
- twin: `hoat-dong-tuan-tuan-duong` = shared_action reuse · **cấm** fork
- detail: row tap nav-only → `cuc-tuan-tuan-duong-detail` · **không** embed / start trong pack
- BFF: `mobile-bff/api/v1` proxy · **cấm invent** feature path · **cấm** ERP.* · **cấm** mfeStdUrl
- repos: iOS/Android reuse · kit_skip=yes · scaffold không
- Serial Dev: `/agent-dev-ios` (T-IOS-CTTD) → `/agent-dev-android` (T-AND-CTTD)
- TL: **cấm** implement / e2e / build / Step 4b
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| navBack/title | BackButton/NavTitle | PH-01 |
| searchInput/Btn | SearchField/TextButton | PH-02 · page=1 |
| listHost + rows | List/Text/Chip | code·route·status·date·user·km · §B |
| empty/error/retry | EmptyState/SecondaryButton | PH-04 · no mock |
| pager* | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-CTTD `#sc-cuc-tuan-tuan-duong` · PH-01..05
- reviewUrlIos/Android = design compact · peerStdUrl=—
- tabs: none · twin shared · detail sibling nav-only

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/sessions` (patrolType=Tuần đường · search · page · pageSize 20)
- OUT: invent path · CRUD · export · embed GET `{id}` · ERP · mfeStdUrl
- T-IOS-CTTD → `/agent-dev-ios` · pending
- T-AND-CTTD → `/agent-dev-android` · pending
- T-BE/T-BFF/T-KIT: n/a · T-QA-CTTD queued `/agent-qa-mobile`

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/task/cuc-tuan-tuan-duong.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/STATUS.md

## Handoff → Dev
- Next: /agent-dev-ios · T-IOS-CTTD · implement/ios.md
- Then: /agent-dev-android · T-AND-CTTD · implement/android.md
- Must: dual · GET §B · twin reuse · pager 20 · empty+retry · nav detail sibling only
- Must not: invent API · ERP · mfeStdUrl · embed detail · CRUD/export · mock · Step 4b · e2e ở TL
