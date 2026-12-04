# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach
packKind: list
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:05:00.000Z
contentHash: sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3
taskId: task_2813dcd9
priorTaskId: task_887d50e1
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## DoR
- task MD: PASS · task/cuc-nghiem-thu-danh-sach.md
- T-IOS-CUC-NGHIEM-THU-DANH-SACH / T-AND-CUC-NGHIEM-THU-DANH-SACH: PASS (assigned)
- T-BE / T-BFF / T-KIT / Step 4b: n/a
- route_confirm: route_a · không URL HTTP mới
- UNCLEAR: none

## Decisions
- DoD: dual list `#sc-cuc-nghiem-thu-danh-sach` · DES-MOB-ACCEPT-LIST · PH-01..05 · GET `patrol/nghiem-thu` (?search&page&pageSize=20) · empty/error/retry · pager · row→detail · back hub
- twin: `hoat-dong-nghiem-thu-danh-sach` = shared_action · **cấm** fork
- detail: `cuc-nghiem-thu-danh-sach-detail` pending_confirm · nav-only · **cấm** embed
- BFF/API: catch-all live · **cấm invent** · **cấm** Kind B / FAB / CRUD / ERP.* / mfeStdUrl / demoItems
- repos: iOS/Android reuse · kit_skip=yes · scaffold không
- Serial Dev: `/agent-dev-ios` (T-IOS-…) → `/agent-dev-android` (T-AND-…)
- TL: **cấm** implement / e2e / build / Step 4b
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle/navBack | Text/BackButton | LOOKUP accept.title · → cuc-nghiem-thu |
| search/searchBtn | SearchField/Button | PH-02 · GET search · page=1 |
| list + rows | List/Text/Chip | code·route·status·result·km · ẩn empty |
| empty/error/retry | EmptyChrome/Button | PH-04 |
| pager | Pagination | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-ACCEPT-LIST `#sc-cuc-nghiem-thu-danh-sach` · PH-01..05 · SEARCH·CARD·PAGER
- reviewUrlIos/Android = design compact · peerStdUrl=—
- tabs: none · twin shared_action

## API / tasks (ids only)
- FormMode↔API: List RO → GET `patrol/nghiem-thu` · CRUD n/a
- OUT: invent · Kind B · FAB · `{id}` on list · ERP · mfeStdUrl · demoItems
- T-IOS-CUC-NGHIEM-THU-DANH-SACH → `/agent-dev-ios` · pending
- T-AND-CUC-NGHIEM-THU-DANH-SACH → `/agent-dev-android` · pending
- T-BE/T-BFF/T-KIT: n/a · T-QA-CUC-NGHIEM-THU-DANH-SACH queued `/agent-qa-mobile`

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/task/cuc-nghiem-thu-danh-sach.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/STATUS.md

## Handoff → Dev
- Next: /agent-dev-ios · T-IOS-CUC-NGHIEM-THU-DANH-SACH · implement/ios.md
- Then: /agent-dev-android · T-AND-CUC-NGHIEM-THU-DANH-SACH · implement/android.md
- Must: dual PH-01..05 · live GET · search/pager/empty/retry · row→detail · back hub
- Must not: invent API · Kind B · FAB · CRUD · ERP · mfeStdUrl · demoItems · twin fork · Step 4b · e2e ở TL

<!-- compact schemaVersion=1 role=team_lead feature=cuc-nghiem-thu-danh-sach taskId=task_2813dcd9 -->
