# Handoff compact — sa

schemaVersion: 1
feature: cuc-tuan-tuan-kiem-detail
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:00:00.000Z
taskId: task_b0d2b6f3
contentHash: sha256:cttkd-detail-sa-solution-20261119-030000
priorDesignHash: sha256:cttkd-detail-design-20261119-025500
priorAnalyHash: sha256:cttkd-detail-analy-20261119-024147
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## Decisions
- DoD: native dual sheet `#sc-cuc-tuan-tuan-kiem-detail` · GET `patrol/findings/{id}` · hide-null 11 fields · empty/error+retry · auth · back→list
- BFF: `mobile-bff/api/v1` proxy · **cấm invent** `api/v1/cuc-tuan-tuan-kiem-detail` · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** write/recheck/export/pinMap
- twin: `hoat-dong-tuan-tuan-kiem-detail` = shared_action reuse · pending_confirm · **cấm** fork / auto-start
- Offline: no write queue · fail/404/null→EmptyChrome+retry · **cấm** mock (GAP-MOB-REAL-02)
- GPS/Camera/Push: **n/a** · Store: N/A signup · GAP-SA-STORE-01 no localhost/LAN
- Gates: tz_na · xco_na · share_na · Step 4b **N/A** · no migration / new-endpoint
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle/navBack | Text/BackButton | Chi tiết phát hiện · list pop |
| code/findingKind/status/hangMuc | DetailField RO | hide-null |
| km/side/scope/source/sessionRoute | DetailField RO | km derived |
| dueAt/description | DateText/Text RO | ICT · hide-null |
| empty/error/retry/loading | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- DES-MOB-PATROL-INSPECT-DETAIL `#sc-cuc-tuan-tuan-kiem-detail` · PH-10 · NAV·FIELDS·EMPTY·LOADING
- reviewUrlIos/Android = design compact · peerStdUrl=— · tabs:none · map:none
- twin shared · parent list sibling

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/findings/{id}` · PathParam Guid · thiếu id→no GET
- OUT: POST/PUT/DELETE · invent path · list embed · recheck · ERP · mock
- T-IOS/AND-CTTKD-01 · T-SHARED-CTTKD-01 · T-BE-*: n/a · next TL dual Dev

## real-data
- §A/B cite analy · prefix mobile-bff/api/v1 · write=OUT · §E display-only dueAt/status · hide-null HARD

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-real-data.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/STATUS.md

## Handoff → team-lead
- Next: /agent-team-lead-mobile · task/cuc-tuan-tuan-kiem-detail.md
- Must: dual · GET GetById · hide-null · twin reuse · empty+retry · back list · auth
- Must not: invent API · ERP · mfeStdUrl · write/recheck · mock · embed list · Step 4b
