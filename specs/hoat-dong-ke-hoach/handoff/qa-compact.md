# Handoff compact — qa

schemaVersion: 1
feature: hoat-dong-ke-hoach
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T07:02:15.000Z
taskId: task_0b9a2746
contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
priorHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9

## Decisions
- changeScope: new_page (native dual · BY-URL `/hoat-dong/ke-hoach` · api —)
- formPattern: N/A (hub · no submit)
- mfe / be: native · **cấm ERP.*** · **cấm mfeStdUrl** · BFF none · Step 4b N/A
- e2eQa: ON · method `yarn e2e-qa-mobile` · **1 run HARD** · verdict **FAIL**
- verdict: **FAIL** · GAP-QA-E2E-MOB-02 (adbSerial null tại Android gate) · A10-BFF **PASS**
- visual align: **blocked** · no CORE PNG · GAP-MOB-E2E-VIS-01 (cấm skip-as-pass)
- autoApprove: ON · ios_test_phase: phase1_iphone · A4-IPAD DEFER
- twin: cuc-ke-hoach · cite PlanHub · sibling thong-tin pending_confirm
- open questions: none (infra adb)
- next: queue **failed** · `qa_fail_rollback` · Pending capture khi queue xong (ổn định Pixel_2 adb)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | untested e2e |
| navBack | Quay lại | BackButton | untested |
| rowPlanInfo | Thông tin chung | HubRow | untested · toast sibling |
| zone1..4 | Khu QLĐB 1..4 | Accordion | untested |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | untested |
| pendingCopy | Chưa có màn hình. | Text | untested |

## Screens / zones (ids only)
- DES-MOB-HDKH `#sc-hoat-dong-ke-hoach` · LAY-PLAN · PH-HUB
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach
- peerStdUrl=— · mfeStdUrl=—
- PNG: specs/hoat-dong-ke-hoach/qa/screens/{caseId}.png · **missing**

## API / tasks (ids only)
- BFF: none · FormMode↔API: N/A
- T-QA **blocked** · A10 PASS · A11/A9/A3/P6/P6-2 **FAIL**
- bundle/package: com.drvn.rmms.store
- UNCLEAR: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/qa/store/hoat-dong-ke-hoach/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/qa/store/hoat-dong-ke-hoach/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/STATUS.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/handoff/dev-compact.md
