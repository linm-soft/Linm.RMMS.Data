# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach-detail
packKind: sheet
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:50:00.000Z
contentHash: sha256:cntdd-detail-tl-task-20261119-045000
taskId: task_7130b973
priorTaskId: task_d0578a1b
priorSaHash: sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea
priorDesignHash: sha256:cntdd-detail-design-20261119-044000
autoApprove: ON
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile
route_confirm: route_a
kit_skip: yes

## DoR
- task MD: PASS · task/cuc-nghiem-thu-danh-sach-detail.md
- T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL / T-AND-… / T-SHARED-…: PASS
- T-BE / T-BFF / T-KIT / Step 4b: n/a
- route_confirm: route_a · không URL HTTP mới
- UNCLEAR: none

## Decisions
- DoD: dual native sheet `#sc-cuc-nghiem-thu-danh-sach-detail` · DES-MOB-ACCEPT-DETAIL · PH-10 · GET `patrol/nghiem-thu/{id}` · hide-null 14 · empty/error+retry · auth · back→list
- Tasks: T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL · T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL · T-SHARED-… · T-BE/BFF/KIT=n/a · T-QA queued
- Serial Dev: `/agent-dev-ios` → `/agent-dev-android` · **cấm** gộp dual 1 task
- BFF: catch-all `mobile-bff/api/v1` · **cấm invent** feature path · **cấm** ERP.* · **cấm** mfeStdUrl
- twin: `hoat-dong-nghiem-thu-danh-sach-detail` shared_action · pending_confirm · **cấm** fork/auto-start
- parent: `cuc-nghiem-thu-danh-sach` list row → detail · back pop
- Gates: route_a · ios/android reuse · kit_skip · Step 4b N/A · **cấm** TL e2e/build
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle/navBack | NavTitle/BackButton | Chi tiết nghiệm thu · list pop |
| code/template/route/km | DetailField RO | hide-null · km chainage |
| status/result/resultNote | DetailField RO | hide-null |
| inspectedAt/workStarted/workEnded | DateText RO | ICT |
| assignee/zone/fieldInfo/note | DetailField RO | coalesce |
| empty/error/retry/loading | EmptyChrome/Toast/Button/Progress | PH-10 |

## Screens / zones (ids only)
- DES-MOB-ACCEPT-DETAIL `#sc-cuc-nghiem-thu-danh-sach-detail` · PH-10 · NAV·FIELDS·EMPTY·LOADING
- route_a: list row → detail+id · back list · twin share
- reviewUrlIos/Android = design compact · peerStdUrl=— · tabs:none · map:none

## API / tasks (ids only)
- FormMode↔API: RO GET `patrol/nghiem-thu/{id}` · PathParam id · write=none
- T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL · T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL · T-SHARED-… · T-BE/BFF/KIT=n/a · T-QA-CUC-NGHIEM-THU-DANH-SACH-DETAIL
- OUT: invent path · write/export/scores/media · ERP · mock · embed list

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/task/cuc-nghiem-thu-danh-sach-detail.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/STATUS.md

## Handoff → Dev
- Next: `/agent-dev-ios` (T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL) → `/agent-dev-android` (T-AND-…)
- Must: dual · GET by id · hide-null 14 · twin reuse · empty+retry · back list · auth
- Must not: invent API · ERP · mfeStdUrl · write/scores/media · mock · Step 4b · e2e ở TL

<!-- compact schemaVersion=1 role=team_lead feature=cuc-nghiem-thu-danh-sach-detail taskId=task_7130b973 -->
