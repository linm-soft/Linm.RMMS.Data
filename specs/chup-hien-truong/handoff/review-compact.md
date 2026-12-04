# Handoff compact — review

schemaVersion: 1
feature: chup-hien-truong
packKind: sheet
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:00:00.000Z
taskId: task_e309997c
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
contentHash: sha256:chup-hien-truong-review-sheet-20261120
priorQaHash: sha256:chup-hien-truong-qa-sheet-20261120
priorDevHash: sha256:chup-hien-truong-dev-sheet-20261120
analyHash: sha256:chup-hien-truong-control-hint-20261120

## Decisions
- changeScope: new_page (BY-URL `/chup-hien-truong` · `#sc-vis-capture` · peer vis-capture keep)
- formPattern: PhotoRow · Loc/Acc/Class/Sev · Primary Gắn · Secondary Bỏ qua · Pattern B · DES-MOB-GPS-DENY
- static dual: **PASS** (zones + wire + BY-URL · Dev build prior PASS · **cấm** re-build)
- visual / e2e: **BLOCKED** · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip · no CORE PNG
- review_confirm: **fix_gaps** (autoApprove ON) · **cấm** ship / confirmed
- open questions: none
- next: qa_fail_rollback → install correct iOS bundle + Pixel adb → `/agent-qa-mobile` → re-review
- mfe / be: native_dual · App→Mobile.Bff · Step 4b SKIP · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| F-CHT-01 | iOS simctl launch wrong bundle | P0 · fix |
| F-CHT-02 | Android adb empty | P0 · fix |
| F-CHT-03 | no CORE PNG / align | P0 · blocked |
| F-CHT-04 | zone a11y dual | PASS static |
| F-CHT-05 | Pattern B + gpsDeny | PASS static |

## Screens / zones (ids only)
- sc-vis-capture · sectionPhoto · photos · row-loc · row-acc · row-class · row-sev · btn-attach · btn-skip · validationBanner · gpsDeny
- PNG: **none** · align **blocked**
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html#sc-vis-capture
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html#sc-vis-capture

## API / tasks (ids only)
- FormMode↔API: AiVision/Incident/Patrol · BFF A10 PASS · Step 4b SKIP
- T-IOS-CHT / T-AND-CHT: Dev PASS (static)
- T-QA-CHT: prior FAIL · re-queue after env
- T-REVIEW: fix_gaps · **cấm** completed-as-PASS

## VERIFY
- static zone dual: PASS
- visual CORE: FAIL / blocked
- e2e @ review: **cấm** (roleOnly review)
- build @ review: **cấm**

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/qa/store/chup-hien-truong/CAPTURE.md
- prior qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/STATUS.md

<!-- compact schemaVersion=1 role=review feature=chup-hien-truong taskId=task_e309997c -->
