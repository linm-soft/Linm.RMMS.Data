# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-tuan-tuan-kiem-detail
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:53:30.000Z
taskId: task_2746c64c
contentHash: sha256:cttkd-detail-tl-task-20261119-025330
priorSaHash: sha256:cttkd-detail-sa-solution-20261119-030000
priorDesignHash: sha256:cttkd-detail-design-20261119-025500
autoApprove: ON
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile
route_confirm: route_a
kit_skip: yes

## Decisions
- DoD: dual native sheet `#sc-cuc-tuan-tuan-kiem-detail` · GET `patrol/findings/{id}` · hide-null 11 · empty/error+retry · auth · back→list
- Tasks: T-IOS-CTTKD-01 · T-AND-CTTKD-01 · T-SHARED-CTTKD-01 · T-BE/BFF/KIT=n/a · T-QA-CTTKD queued
- Serial Dev: `/agent-dev-ios` → `/agent-dev-android` · **cấm** gộp dual 1 task
- BFF: catch-all `mobile-bff/api/v1` · **cấm invent** feature path · **cấm** ERP.* · **cấm** mfeStdUrl
- twin: `hoat-dong-tuan-tuan-kiem-detail` shared_action · pending_confirm · **cấm** fork/auto-start
- Gates: route_a · ios/android reuse · kit_skip · Step 4b N/A · **cấm** TL e2e/build
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle/navBack | NavTitle/BackButton | Chi tiết phát hiện · list pop |
| code/findingKind/status/hangMuc | DetailField RO | hide-null |
| km/side/scope/source/sessionRoute | DetailField RO | km derived |
| dueAt/description | DateText/Text RO | ICT · hide-null |
| empty/error/retry/loading | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- DES-MOB-PATROL-INSPECT-DETAIL `#sc-cuc-tuan-tuan-kiem-detail` · PH-10 · NAV·FIELDS·EMPTY·LOADING
- route_a: list finding → detail+id · back list · twin share
- reviewUrlIos/Android = design compact · peerStdUrl=— · tabs:none · map:none

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/findings/{id}` · PathParam Guid
- T-IOS-CTTKD-01 · T-AND-CTTKD-01 · T-SHARED-CTTKD-01 · T-BE/BFF/KIT=n/a · T-QA-CTTKD
- OUT: invent path · write/recheck/export/pinMap · ERP · mock · embed list

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/task/cuc-tuan-tuan-kiem-detail.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/STATUS.md

## Handoff → dev
- Next: `/agent-dev-ios` (T-IOS-CTTKD-01) → `/agent-dev-android` (T-AND-CTTKD-01)
- Must: dual · GET GetById · hide-null · twin reuse · empty+retry · back list · auth
- Must not: invent API · ERP · mfeStdUrl · write/recheck · mock · Step 4b · e2e ở TL
