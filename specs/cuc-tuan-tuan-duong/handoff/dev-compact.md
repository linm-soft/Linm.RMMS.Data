# Handoff compact — dev

schemaVersion: 1
feature: cuc-tuan-tuan-duong
packKind: list
role: dev
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:55:00.000Z
taskId: task_85a62abe
autoApprove: ON
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## DoR
- T-IOS-CTTD: PASS · implement/ios.md · xcodegen + iPhone 17 Pro BUILD SUCCEEDED
- T-AND-CTTD: PASS · implement/android.md · assembleDebug BUILD SUCCESSFUL
- BFF: PASS · `dotnet build` · proxy only · **cấm** invent path
- Step 4b: N/A (SA) · **cấm** e2e ở Dev
- UNCLEAR: none

## Decisions
- DoD: dual list `#sc-cuc-tuan-tuan-duong` · DES-MOB-CTTD · PH-01..05 · GET `patrol/sessions?patrolType=Tuần đường` · search · pager 20 · empty/error+retry
- twin: `hoat-dong-tuan-tuan-duong` shared deep-link surface · **cấm** fork
- detail: row tap toast stub → sibling `cuc-tuan-tuan-duong-detail` · **không** embed
- BFF: `mobile-bff/api/v1` proxy · **cấm** invent · **cấm** ERP.* · **cấm** mfeStdUrl
- entry: deep link `/cuc/tuan/tuan-duong` (+ twin) · hub tile deferred sibling
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| navBack/title | BackButton/NavTitle | PH-01 · cttd.* |
| searchInput/Btn | SearchField/TextButton | PH-02 · page=1 |
| listHost + rows | List/Text/Chip | code·route·status·date·user·km |
| empty/error/retry | EmptyState/SecondaryButton | PH-04 · no mock |
| pager* | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-CTTD `#sc-cuc-tuan-tuan-duong` · PH-01..05
- reviewUrlIos/Android = design compact · peerStdUrl=— · mfeStdUrl=—
- tabs: none · twin shared · detail stub toast

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/sessions` (patrolType=Tuần đường · search · page · pageSize 20)
- OUT: invent path · CRUD · export · embed GET `{id}` · ERP · mfeStdUrl
- T-IOS-CTTD / T-AND-CTTD: **done**
- T-BE/T-BFF/T-KIT: n/a · T-QA-CTTD queued `/agent-qa-mobile`

## Debt
- detail sibling chưa ship · toast stub
- cuc-tuan hub tile entry deferred (deep link OK)

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/STATUS.md

## Handoff → QA
- Next: `/agent-qa-mobile` · T-QA-CTTD · AC-01..10 · Maestro dual
- Must: live GET · search · pager 20 · empty+retry · twin deep link · **cấm** mfeStdUrl / start:std
- Must not: invent API · ERP · embed detail · CRUD
