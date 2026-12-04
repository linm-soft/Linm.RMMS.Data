# Handoff compact — sa

schemaVersion: 1
feature: cuc-tuan-tuan-duong
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:40:00.000Z
taskId: task_0b0ff9a4
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## Decisions
- DoD: native dual list `#sc-cuc-tuan-tuan-duong` · GET `patrol/sessions?patrolType=Tuần đường` · search · pager pageSize=20 · empty/error+retry
- BFF: `mobile-bff/api/v1` proxy · **cấm invent** `api/v1/cuc-tuan-tuan-duong` · **cấm** ERP.* · **cấm** mfeStdUrl
- twin: `hoat-dong-tuan-tuan-duong` = shared_action reuse · **cấm** fork
- detail: row tap nav-only → `cuc-tuan-tuan-duong-detail` · **không** embed / start trong pack list
- Offline: no write queue · fail→EmptyState+retry · **cấm** mock rows (GAP-MOB-REAL-02)
- GPS/Camera/Push: **n/a** · Store: N/A signup · GAP-SA-STORE-01 no localhost/LAN
- Gates: tz_na · xco_na · share_na · Step 4b **N/A** · no migration / new-endpoint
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
- tabs: none · twin shared · detail sibling

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/sessions` (patrolType=Tuần đường · search · page · pageSize 20)
- OUT: POST/PUT/DELETE · invent feature path · export · GET `{id}` embed
- T-BE-*: n/a · next TL tasks dual Dev

## real-data
- §A/B cite analy · prefix mobile-bff/api/v1 · write=OUT list · §E refresh GET only

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-real-data.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/STATUS.md

## Handoff → team-lead
- Next: /agent-team-lead-mobile · task/cuc-tuan-tuan-duong.md
- Must: dual · GET §B · twin reuse · pager 20 · empty+retry · nav detail sibling only
- Must not: invent API · ERP · mfeStdUrl · embed detail · CRUD/export · mock · Step 4b
