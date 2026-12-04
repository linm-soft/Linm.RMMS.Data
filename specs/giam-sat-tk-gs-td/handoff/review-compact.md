# Handoff compact — review

schemaVersion: 1
feature: giam-sat-tk-gs-td
packKind: list
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T09:20:00.000Z
taskId: task_73a4839c
contentHash: sha256:giam-sat-tk-gs-td-review-fix-gaps-20261120
priorQaHash: sha256:giam-sat-tk-gs-td-qa-fail-20261120
priorDevHash: sha256:giam-sat-tk-gs-td-dev-20261120
realDataHash: sha256:giam-sat-tk-gs-td-real-data-20261120
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (native journal · SuperviseRoadJournal · BY-URL `/giam-sat/tk-gs-td` · **cấm** map / invent / ERP.*)
- formPattern: RO bulk GET check-ins · patrolType=Tuần đường · pageSize 500 · chat↔card · group · summary · sign sheet · **không** POST check-in mới
- pipeline: data→po→design→sa→tl→dev **aligned** · GAP-MOB-GSTJ-SIGN-01 **closed** (BE+UI)
- review_confirm: **fix_gaps** · Must = QA e2e launch/capture/visual · **không** Must product-gap mới
- prior QA: **fail** · A10 PASS · A11+ FAIL · store_capture=skip
- open questions: none blocking product · residual Must → Pending capture / re-QA
- next: re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** review e2e
- mfe / be: native · BFF patrol · Step 4b DONE · **cấm** mfeStdUrl · **cấm ERP.***
- DoR review: **PASS** (findings+compact+STATUS) · ship **blocked** by QA Must

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | supervise.title.road |
| navFilter | Lọc | Text+icon | SUP-JRN-02 from/to |
| viewChat/viewCard | Dòng thời gian/Danh sách | Segment | ≠ map |
| groupPerson | Group theo nhân sự | Checkbox | client |
| summary* | Tổng | SummaryCell | + group |
| rowChat/rowCard | Điểm tuần | Thread/Card | §B |
| reviewBtn/signSheet | Nhận xét/ký | Button+Sheet | receiver-sign DONE |
| empty/error/retry/cap | — | Empty/Error/Text | live |
| export/map | — | — | none |
| patrolType | Tuần đường | Hidden lock | pageSize 500 |

## Screens / zones (ids only)
- SUP-JRN-01…09 · DES-MOB-JRN · FILTER · SIGN · `#sc-giam-sat-tk-gs-td`
- PNG: **none** (QA skip) · visual N/A
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/android/index.html#sc-giam-sat-tk-gs-td

## API / tasks (ids only)
- GET patrol/check-ins?patrolType=Tuần đường&pageSize=500&sort=asc
- POST patrol/check-ins/receiver-sign · POST …/clear (**DONE**)
- Must: GAP-QA-E2E-MOB-01 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01
- Should: GSTJ-DTL · GSTJ-PAD · GSTJ-KIT
- T-GSTJ-* Dev **done** · T-GSTJ-QA **fail**

## VERIFY
- Spec/Dev alignment: PASS
- QA e2e: FAIL (prior · **cấm** re-run ở review)
- Build: prior Dev PASS · **cấm** yarn build ở review
- review_confirm: fix_gaps · autoApprove ON

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/review/findings.md
- qa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/STATUS.md

<!-- compact schemaVersion=1 role=review feature=giam-sat-tk-gs-td taskId=task_73a4839c -->
