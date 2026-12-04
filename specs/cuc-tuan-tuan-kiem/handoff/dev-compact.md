# Handoff compact — dev

schemaVersion: 1
feature: cuc-tuan-tuan-kiem
packKind: list
role: dev
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:33:37.000Z
taskId: task_b5bd95de
autoApprove: ON
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## DoR
- T-IOS-CTTK / T-AND-CTTK: PASS
- dual list `#sc-cuc-tuan-tuan-kiem`: PASS
- session gate · GET §B · twin reuse · pager 20 · empty+retry · journal static: PASS
- detail nav-only stub: PASS · **cấm** embed GET `{id}`
- VERIFY: iOS xcodegen+LinmRmms/iPhone 17 Pro · Android assembleDebug · BFF dotnet build: PASS
- Step 4b: N/A · mfeStdUrl: — · invent API: none
- UNCLEAR: none

## Decisions
- DoD: native dual · PH-00..05 · GET sessions(`Tuần kiểm`) + findings(`sessionId`) + reviewed-journal-lines · client haystack · pageSize=20
- twin: `hoat-dong-tuan-tuan-kiem` = shared_action · **cấm** fork
- BFF: mobile-bff/api/v1 proxy only · **cấm** invent · **cấm** ERP.* · **cấm** findings-without-session
- entry: deep link `/cuc/tuan/tuan-kiem` (+ twin) · detail stub sibling
- e2e: **cấm** ở Dev · queued `/agent-qa*`

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| navBack/title | BackButton/NavTitle | PH-00 |
| sessionPicker | Select | PH-01 · GET sessions · gate |
| searchInput/Btn | SearchField/TextButton | PH-02 · haystack · page=1 |
| listHost + rows | List/Text/Chip | code·hangMuc·kind·status·km·due |
| journalHost + rows | List/Text/Chip | kind·narrative·review·at·km · static |
| need/empty/error/retry | EmptyState/SecondaryButton | PH-04 · no mock |
| pager* | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-CTTK `#sc-cuc-tuan-tuan-kiem` · detail `#sc-cuc-tuan-tuan-kiem-detail`
- twin shared · tabs none · peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/sessions` + `patrol/findings?sessionId=` + `…/reviewed-journal-lines`
- OUT: invent path · CRUD · export · findings-without-session · embed GET `{id}` · ERP · mfeStdUrl
- T-IOS-CTTK / T-AND-CTTK: done · T-QA-CTTK queued

## Debt
- detail stub (pack riêng) · TrangChu tile toast-only (hub HARD)

## UNCLEAR
- none

## Full paths
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/STATUS.md

## Handoff → QA
- Next: `/agent-qa-mobile` · T-QA-CTTK · e2eQa ON
- Must: dual Maestro · session gate · live GET · pager · empty/retry · deep link twin
- Must not: mfeStdUrl · yarn start:std · invent API
