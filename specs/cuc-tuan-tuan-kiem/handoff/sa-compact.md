# Handoff compact — sa

schemaVersion: 1
feature: cuc-tuan-tuan-kiem
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:17:00.000Z
taskId: task_d6559b25
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## Decisions
- DoD: native dual list `#sc-cuc-tuan-tuan-kiem` · session gate · GET sessions(`patrolType=Tuần kiểm`) + findings(`sessionId`) + reviewed-journal-lines · client haystack · pager pageSize=20 · empty/error+retry
- BFF: `mobile-bff/api/v1` proxy · **cấm invent** `api/v1/cuc-tuan-tuan-kiem` · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** findings-without-session
- twin: `hoat-dong-tuan-tuan-kiem` = shared_action reuse · **cấm** fork
- detail: finding tap nav-only → `cuc-tuan-tuan-kiem-detail` · journal static · **không** embed / start trong pack list
- Offline: no write queue · fail→EmptyState+retry · **cấm** mock rows (GAP-MOB-REAL-02)
- GPS/Camera/Push: **n/a** · Store: N/A signup · GAP-SA-STORE-01 no localhost/LAN
- Gates: tz_na · xco_na · share_na · Step 4b **N/A** · no migration / new-endpoint
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| navBack/title | BackButton/NavTitle | PH-00 |
| sessionPicker | Select | PH-01 · GET sessions · gate |
| searchInput/Btn | SearchField/TextButton | PH-02 · client haystack · page=1 |
| listHost + rows | List/Text/Chip | code·hangMuc·kind·status·km·due · §B |
| journalHost + rows | List/Text/Chip | kind·narrative·review·at·km · static |
| need/empty/error/retry | EmptyState/SecondaryButton | PH-04 · no mock |
| pager* | IconButton/Text | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-CTTK `#sc-cuc-tuan-tuan-kiem` · PH-00..05
- reviewUrlIos/Android = design compact · peerStdUrl=—
- tabs: none · twin shared · detail sibling

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/sessions` + `patrol/findings?sessionId=` + `…/reviewed-journal-lines`
- OUT: POST/PUT/DELETE · invent feature path · export · findings-without-session · GET `{id}` embed
- T-BE-*: n/a · next TL tasks dual Dev

## real-data
- §A/B cite analy · prefix mobile-bff/api/v1 · write=OUT list · session gate HARD · §E refresh GET only

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-real-data.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem/STATUS.md

## Handoff → team-lead
- Next: /agent-team-lead-mobile · task/cuc-tuan-tuan-kiem.md
- Must: dual · GET §B · session gate · twin reuse · pager 20 · empty+retry · nav detail sibling only · journal static
- Must not: invent API · ERP · mfeStdUrl · findings-without-session · embed detail · CRUD/export · mock · Step 4b
